import { useState, useEffect } from 'react';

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
        const saved = localStorage.getItem(STREAK_KEY);
        const today = getTodayString();

        let newState = INITIAL_STREAK;

        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                newState = parsed;
            } catch (e) {
                console.error("Streak parse error", e);
            }
        }

        // Logic
        if (newState.lastLoginDate === today) {
            // Already logged in today, do nothing
            setStreak(newState);
        } else {
            // New day
            const lastDate = new Date(newState.lastLoginDate);
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayString = yesterday.toISOString().split('T')[0]; // Simple check

            // Need to carefully compare dates. 
            // Simplified: If lastLoginDate is exactly yesterday's string representation?

            // Re-calculate yesterday string carefully matching getTodayString format
            const y = new Date();
            y.setDate(y.getDate() - 1);
            const yYear = y.getFullYear();
            const yMonth = String(y.getMonth() + 1).padStart(2, '0');
            const yDay = String(y.getDate()).padStart(2, '0');
            const properYesterday = `${yYear}-${yMonth}-${yDay}`;

            if (newState.lastLoginDate === properYesterday) {
                // Continued streak
                newState.currentStreak += 1;
            } else {
                // Broken streak (unless it's the very first login)
                if (newState.lastLoginDate === '') {
                    newState.currentStreak = 1;
                } else {
                    newState.currentStreak = 1; // Reset
                }
            }

            newState.lastLoginDate = today;
            newState.maxStreak = Math.max(newState.maxStreak, newState.currentStreak);

            // Check for 7-day reward
            if (newState.currentStreak > 0 && newState.currentStreak % 7 === 0) {
                setJustReachedReward(true);
            }

            setStreak(newState);
            localStorage.setItem(STREAK_KEY, JSON.stringify(newState));
        }
    }, []);

    return { streak, justReachedReward, setJustReachedReward };
};
