// 게임 상태 타입 정의

export interface Position {
    x: number;
    y: number;
}

export interface Enemy {
    id: string;
    word: string;
    position: Position;
    speed: number;
    difficulty: 'easy' | 'medium' | 'hard';
}

export interface GameState {
    enemies: Enemy[];
    lives: number;
    score: number;
    combo: number;
    maxCombo: number;
    isPlaying: boolean;
    isPaused: boolean;
    gameTime: number; // seconds elapsed
    typedInput: string;
}

export type SkillType =
    // Common / Existing
    | 'slow' | 'shield' | 'bomb' | 'doublePoints' | 'timeStop'
    // Attack (Jujak)
    | 'fireball' | 'explosion' | 'meteor' | 'phoenixBreath' | 'inferno'
    // Defense (Baekho - New mappings)
    | 'roar' | 'ironWill' | 'absoluteZero';

export interface Skill {
    id: SkillType;
    name: string;
    description: string;
    emoji: string;
    cooldown: number; // seconds
    duration: number; // seconds (0 for instant effects)
    isActive: boolean;
    remainingCooldown: number;
}

export interface ActiveEffect {
    type: SkillType;
    remainingDuration: number;
}

export interface GameStats {
    finalScore: number;
    maxCombo: number;
    enemiesDefeated: number;
    survivalTime: number;
    skillsUsed: number;
}
