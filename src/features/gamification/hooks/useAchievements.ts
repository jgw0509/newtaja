import { useState, useEffect, useCallback } from 'react';
import type { Badge, BadgeId, UserAchievements } from '../types';
import { BADGES } from '../data/badges';
import { api } from '../../../services/api';

const DB_KEY = 'tajahs_achievements';

const INITIAL_STATE: UserAchievements = {
    unlockedBadges: [],
    stats: {
        totalLinesTyped: 0,
        currentQuizStreak: 0,
        maxQuizStreak: 0,
        loginStreak: 1,
        lastLoginDate: new Date().toISOString(),
        bestWpm: 0,
        totalFeedings: 0,
    }
};

export const useAchievements = () => {
    const [achievements, setAchievements] = useState<UserAchievements>(INITIAL_STATE);
    const [newlyUnlocked, setNewlyUnlocked] = useState<Badge | null>(null);

    // Load stats and badges on mount
    useEffect(() => {
        const loadAchievements = async () => {
            const user = localStorage.getItem('tajahs_user');
            if (!user) {
                // Guest mode: load from localStorage
                const saved = localStorage.getItem(DB_KEY);
                if (saved) {
                    try {
                        const parsed = JSON.parse(saved);
                        setAchievements(prev => ({ ...prev, ...parsed }));
                    } catch (e) {
                        console.error("Failed to parse achievements", e);
                    }
                }
                return;
            }

            // Authenticated mode: prioritize API
            try {
                const response = await api.getAchievements();
                const serverBadges = response.data; // Array of {badge_id, unlocked_at}

                if (serverBadges) {
                    const badgeIds = serverBadges.map((b: any) => b.badge_id);
                    setAchievements(prev => ({
                        ...prev,
                        unlockedBadges: badgeIds
                    }));
                }

                // Load Stats from API
                const statsResponse = await api.getStats();
                if (statsResponse.data) {
                    setAchievements(prev => ({
                        ...prev,
                        stats: {
                            ...prev.stats,
                            ...statsResponse.data,
                            // Ensure numeric fields are numbers
                            totalLinesTyped: Number(statsResponse.data.totalLinesTyped || 0),
                            maxQuizStreak: Number(statsResponse.data.maxQuizStreak || 0),
                            bestWpm: Number(statsResponse.data.bestWpm || 0),
                            totalFeedings: Number(statsResponse.data.totalFeedings || 0),
                        }
                    }));
                }
            } catch (error) {
                console.error('Failed to load achievements from API:', error);
                // On error, start with clean state for authenticated user
                setAchievements(INITIAL_STATE);
            }
        };

        loadAchievements();
    }, []);

    // Save to LocalStorage on change
    useEffect(() => {
        localStorage.setItem(DB_KEY, JSON.stringify(achievements));
    }, [achievements]);

    // Check badges based on current stats and context
    const checkBadges = useCallback((type: Badge['conditionType'], value: number) => {
        setAchievements(prev => {
            const nextStats = { ...prev.stats };

            // Update Stats based on event type
            // Note: Use 'updateStats' function for explicit stat updates to avoid complexity here

            // Check for new unlocks
            const newUnlocks: BadgeId[] = [];

            BADGES.forEach(badge => {
                if (prev.unlockedBadges.includes(badge.id)) return;
                if (badge.conditionType !== type) return;

                if (value >= badge.threshold) {
                    newUnlocks.push(badge.id);
                    setNewlyUnlocked(badge);

                    // Sync to API if authenticated
                    const user = localStorage.getItem('tajahs_user');
                    if (user) {
                        api.unlockAchievement(badge.id).catch(err =>
                            console.error(`Failed to unlock achievement ${badge.id}:`, err)
                        );
                    }
                }
            });

            if (newUnlocks.length > 0) {
                return {
                    ...prev,
                    unlockedBadges: [...prev.unlockedBadges, ...newUnlocks],
                    stats: nextStats
                };
            }

            return prev;
        });
    }, []);

    const updateStats = useCallback((updates: Partial<UserAchievements['stats']>) => {
        setAchievements(prev => {
            const nextStats = { ...prev.stats, ...updates };

            // Special handling for Quiz Streak
            if (updates.currentQuizStreak !== undefined) {
                if (updates.currentQuizStreak > nextStats.maxQuizStreak) {
                    nextStats.maxQuizStreak = updates.currentQuizStreak;
                }
            }

            // Sync to API if authenticated
            const user = localStorage.getItem('tajahs_user');
            if (user) {
                api.updateStats(nextStats).catch(err =>
                    console.error('Failed to sync stats to server:', err)
                );
            }

            return { ...prev, stats: nextStats };
        });
    }, []);

    // Helper: Check specific badge conditions
    useEffect(() => {
        // Auto-check stats-based badges whenever stats change
        const { stats } = achievements;

        // Typing King (Simulated for now, needs real line count)
        // Quiz Master
        if (stats.currentQuizStreak >= 5) checkBadges('quiz_streak', stats.currentQuizStreak);

        // Night Coder
        const hour = new Date().getHours();
        if (hour >= 22 || hour < 4) {
            checkBadges('time_range', hour >= 22 ? hour : hour + 24);
        }

        // Login Streak
        if (stats.loginStreak >= 3) checkBadges('login_streak', stats.loginStreak);

        // Speed Demon
        if (stats.bestWpm >= 300) checkBadges('wpm', stats.bestWpm);

        // First Greeting
        if (stats.totalFeedings >= 1) checkBadges('total_feedings', stats.totalFeedings);
    }, [achievements.stats, checkBadges]);

    const clearNewBadge = () => setNewlyUnlocked(null);

    return {
        achievements,
        updateStats,
        checkBadges,
        newlyUnlocked,
        clearNewBadge
    };
};
