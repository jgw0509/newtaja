import { useState, useEffect } from 'react';
import { api } from '../../../services/api';

const STREAK_KEY = 'tajahs_streak';

export interface StreakState {
    currentStreak: number;
    lastLoginDate: string; // YYYY-MM-DD
    maxStreak: number;
}

const INITIAL_STREAK: StreakState = {
    currentStreak: 0,
    lastLoginDate: '',
    maxStreak: 0,
};

// Helper: Get today's date string in YYYY-MM-DD (Local Time)
const getTodayString = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const useStreak = () => {
    const [streak, setStreak] = useState<StreakState>(INITIAL_STREAK);
    const [justReachedReward, setJustReachedReward] = useState(false);

    useEffect(() => {
        const checkAuth = () => {
            const user = localStorage.getItem('tajahs_user');
            return !!user;
        };

        const loadStreak = async () => {
            const today = getTodayString();
            let newState = { ...INITIAL_STREAK };
            const authenticated = checkAuth();

            if (authenticated) {
                try {
                    const response = await api.getStreak();
                    const serverStreak = response.data;
                    if (serverStreak) {
                        newState = {
                            currentStreak: serverStreak.currentStreak,
                            lastLoginDate: serverStreak.lastVisit ? new Date(serverStreak.lastVisit).toISOString().split('T')[0] : '',
                            maxStreak: serverStreak.currentStreak // API might not return maxStreak yet
                        };
                    }
                } catch (e) {
                    console.error("Failed to load streak from API", e);
                }
            } else {
                const saved = localStorage.getItem(STREAK_KEY);
                if (saved) {
                    try {
                        newState = JSON.parse(saved);
                    } catch (e) {
                        console.error("Streak parse error", e);
                    }
                }
            }

            // Logic
            if (newState.lastLoginDate === today) {
                setStreak(newState);
            } else {
                const y = new Date();
                y.setDate(y.getDate() - 1);
                const properYesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;

                if (newState.lastLoginDate === properYesterday) {
                    newState.currentStreak += 1;
                } else {
                    newState.currentStreak = 1;
                }

                newState.lastLoginDate = today;
                newState.maxStreak = Math.max(newState.maxStreak, newState.currentStreak);

                if (newState.currentStreak > 0 && newState.currentStreak % 7 === 0) {
                    setJustReachedReward(true);
                }

                setStreak(newState);

                // Save
                if (authenticated) {
                    try {
                        await api.updateStreak();
                    } catch (e) {
                        console.error("Failed to update streak to API", e);
                    }
                } else {
                    localStorage.setItem(STREAK_KEY, JSON.stringify(newState));
                }
            }
        };

        loadStreak();
    }, []);

    return { streak, justReachedReward, setJustReachedReward };
};
