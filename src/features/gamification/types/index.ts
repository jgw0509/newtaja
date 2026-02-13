export type BadgeId = 'typing_king' | 'quiz_master' | 'night_coder' | 'daily_habit' | 'speed_demon' | 'first_greeting';

export interface Badge {
    id: BadgeId;
    title: string;
    description: string;
    icon: string; // Emoji
    conditionType: 'typing_lines' | 'quiz_streak' | 'time_range' | 'login_streak' | 'wpm' | 'total_feedings';
    threshold: number; // e.g., 10 lines, 5 quizzes, 22 (10PM), 7 days
    secret?: boolean; // If true, description is hidden until unlocked
}

export interface UserAchievements {
    unlockedBadges: BadgeId[];
    stats: {
        totalLinesTyped: number;
        currentQuizStreak: number;
        maxQuizStreak: number;
        loginStreak: number;
        lastLoginDate: string; // ISO Date string
        bestWpm: number;
        totalFeedings: number;
    };
}
