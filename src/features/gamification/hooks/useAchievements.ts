import { useState, useEffect, useCallback } from 'react';
import type { Badge, BadgeId, UserAchievements } from '../types';
import { BADGES } from '../data/badges';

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
    }
};

export const useAchievements = () => {
    const [achievements, setAchievements] = useState<UserAchievements>(INITIAL_STATE);
    const [newlyUnlocked, setNewlyUnlocked] = useState<Badge | null>(null);

    // Load from LocalStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(DB_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setAchievements(prev => ({ ...prev, ...parsed }));
            } catch (e) {
                console.error("Failed to parse achievements", e);
            }
        }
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
                    // Show alert or toast logic can be handled by effect monitoring 'newlyUnlocked'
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
