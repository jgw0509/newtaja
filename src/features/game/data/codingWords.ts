// 코딩 용어 단어 목록 (난이도별)

export interface CodingWord {
    word: string;
    difficulty: 'easy' | 'medium' | 'hard';
}

// 난이도 레벨 (1-5)
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

// Easy words (2-4 characters)
export const EASY_WORDS: string[] = [
    // Python basics
    'if', 'for', 'def', 'try', 'and', 'or', 'not', 'in', 'is',
    'as', 'do', 'go', 'id', 'io', 'os', 'py',
    // JavaScript basics  
    'let', 'var', 'new', 'get', 'set', 'map', 'key', 'run',
    // Common keywords
    'int', 'str', 'add', 'sum', 'max', 'min', 'len', 'pop',
];

// Medium words (5-7 characters)
export const MEDIUM_WORDS: string[] = [
    // Python basics
    'print', 'while', 'class', 'else', 'elif', 'pass', 'break',
    'return', 'import', 'from', 'with', 'True', 'False', 'None',
    'const', 'this', 'null', 'void', 'list', 'dict', 'tuple',
    // Programming terms
    'array', 'queue', 'stack', 'yield', 'async', 'await', 'super',
    'loop', 'index', 'value', 'input', 'file', 'read', 'write',
];

// Hard words (8-10 characters)
export const HARD_WORDS: string[] = [
    // Programming terms
    'function', 'variable', 'boolean', 'string', 'integer',
    'object', 'method', 'module', 'package', 'library', 'syntax',
    'compile', 'runtime', 'debug', 'error', 'except', 'finally',
    'export', 'default', 'extend', 'static', 'public', 'private',
    'output', 'lambda', 'filter', 'reduce', 'sorted',
];

// Expert words (11+ characters)
export const EXPERT_WORDS: string[] = [
    // Advanced concepts
    'algorithm', 'recursion', 'iteration', 'inheritance', 'polymorphism',
    'encapsulation', 'abstraction', 'interface', 'constructor', 'destructor',
    'exception', 'decorator', 'generator', 'coroutine', 'middleware',
    // Data structures
    'dictionary', 'linkedlist', 'hashtable', 'collection', 'immutable',
    // Paradigms
    'functional', 'imperative', 'declarative', 'asynchronous', 'synchronous',
];

// Master words (challenging)
export const MASTER_WORDS: string[] = [
    'serialization', 'deserialization', 'authentication', 'authorization',
    'multithreading', 'parallelism', 'concurrency', 'virtualization',
    'containerization', 'microservices', 'infrastructure', 'optimization',
    'implementation', 'configuration', 'initialization', 'instantiation',
];

// 현재 난이도 레벨 계산 (1분마다 1레벨 증가)
export function getDifficultyLevel(gameTimeSeconds: number): DifficultyLevel {
    const minutes = Math.floor(gameTimeSeconds / 60);
    return Math.min(Math.max(minutes + 1, 1), 5) as DifficultyLevel;
}

// Get random word by difficulty
export function getRandomWord(difficulty: 'easy' | 'medium' | 'hard'): string {
    const words = difficulty === 'easy' ? EASY_WORDS
        : difficulty === 'medium' ? MEDIUM_WORDS
            : HARD_WORDS;
    return words[Math.floor(Math.random() * words.length)];
}

// 난이도 레벨에 따른 단어 가져오기
export function getWordForLevel(level: DifficultyLevel): string {
    const rand = Math.random() * 100;

    switch (level) {
        case 1: // 0-1분: 쉬운 단어만
            return EASY_WORDS[Math.floor(Math.random() * EASY_WORDS.length)];

        case 2: // 1-2분: 쉬운 70%, 중간 30%
            if (rand < 70) return EASY_WORDS[Math.floor(Math.random() * EASY_WORDS.length)];
            return MEDIUM_WORDS[Math.floor(Math.random() * MEDIUM_WORDS.length)];

        case 3: // 2-3분: 쉬운 30%, 중간 50%, 어려운 20%
            if (rand < 30) return EASY_WORDS[Math.floor(Math.random() * EASY_WORDS.length)];
            if (rand < 80) return MEDIUM_WORDS[Math.floor(Math.random() * MEDIUM_WORDS.length)];
            return HARD_WORDS[Math.floor(Math.random() * HARD_WORDS.length)];

        case 4: // 3-4분: 중간 30%, 어려운 50%, 전문가 20%
            if (rand < 30) return MEDIUM_WORDS[Math.floor(Math.random() * MEDIUM_WORDS.length)];
            if (rand < 80) return HARD_WORDS[Math.floor(Math.random() * HARD_WORDS.length)];
            return EXPERT_WORDS[Math.floor(Math.random() * EXPERT_WORDS.length)];

        case 5: // 4분+: 어려운 20%, 전문가 50%, 마스터 30%
            if (rand < 20) return HARD_WORDS[Math.floor(Math.random() * HARD_WORDS.length)];
            if (rand < 70) return EXPERT_WORDS[Math.floor(Math.random() * EXPERT_WORDS.length)];
            return MASTER_WORDS[Math.floor(Math.random() * MASTER_WORDS.length)];

        default:
            return EASY_WORDS[Math.floor(Math.random() * EASY_WORDS.length)];
    }
}

// Get word difficulty based on game time (progressive difficulty)
export function getDifficultyForTime(gameTimeSeconds: number): 'easy' | 'medium' | 'hard' {
    const level = getDifficultyLevel(gameTimeSeconds);
    const rand = Math.random() * 100;

    switch (level) {
        case 1: return 'easy';
        case 2: return rand < 70 ? 'easy' : 'medium';
        case 3: return rand < 30 ? 'easy' : rand < 80 ? 'medium' : 'hard';
        case 4: return rand < 30 ? 'medium' : 'hard';
        case 5: return 'hard';
        default: return 'easy';
    }
}

// 난이도 레벨별 스폰 간격 (높은 레벨일수록 빠름)
export function getSpawnIntervalForLevel(level: DifficultyLevel): number {
    const intervals: Record<DifficultyLevel, number> = {
        1: 3000, // 3초
        2: 2700, // 2.7초
        3: 2400, // 2.4초
        4: 2100, // 2.1초
        5: 1800, // 1.8초
    };
    return intervals[level];
}

// Get spawn interval based on game time (faster spawns over time)
export function getSpawnInterval(gameTimeSeconds: number): number {
    const level = getDifficultyLevel(gameTimeSeconds);
    return getSpawnIntervalForLevel(level);
}

// 난이도 레벨별 적 속도
export function getEnemySpeedForLevel(level: DifficultyLevel, wordDifficulty: 'easy' | 'medium' | 'hard'): number {
    // 기본 속도 (단어 난이도에 따라)
    const baseSpeed = wordDifficulty === 'easy' ? 0.4
        : wordDifficulty === 'medium' ? 0.5
            : 0.6;

    // 레벨별 속도 배수
    const levelMultiplier: Record<DifficultyLevel, number> = {
        1: 1.0,
        2: 1.2,
        3: 1.4,
        4: 1.6,
        5: 1.8,
    };

    return baseSpeed * levelMultiplier[level];
}

// Get enemy speed based on game time
export function getEnemySpeed(gameTimeSeconds: number, difficulty: 'easy' | 'medium' | 'hard'): number {
    const level = getDifficultyLevel(gameTimeSeconds);
    return getEnemySpeedForLevel(level, difficulty);
}

// 난이도 레벨 정보
export const DIFFICULTY_LEVEL_INFO: Record<DifficultyLevel, { name: string; color: string; description: string }> = {
    1: { name: '입문', color: 'text-green-400', description: '쉬운 단어로 워밍업!' },
    2: { name: '초급', color: 'text-blue-400', description: '조금씩 빨라집니다' },
    3: { name: '중급', color: 'text-yellow-400', description: '긴 단어가 등장합니다' },
    4: { name: '고급', color: 'text-orange-400', description: '전문 용어가 등장합니다' },
    5: { name: '마스터', color: 'text-red-400', description: '최고 난이도!' },
};

