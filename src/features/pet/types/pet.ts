// 펫 타입
export type PetType = 'python' | 'html';

// 진화 단계
export type EvolutionStage = 'egg' | 'baby' | 'child' | 'teen' | 'adult' | 'master';

// 펫 상태
export interface PetState {
    name: string;
    stage: EvolutionStage;
    level: number;
    exp: number;
    expToNextLevel: number;
    totalFeedings: number;
    quizzesPassed: number;
}

// 먹이 종류
export type FoodType = 'golden' | 'normal' | 'small' | 'rainbow' | 'none';

export interface Food {
    type: FoodType;
    exp: number;
    emoji: string;
    label: string;
}

// 진화 요구 조건
export interface EvolutionRequirement {
    targetStage: EvolutionStage;
    requiredLevel: number;
    requiredQuizzes: number;
}

// 펫 시스템 훅 반환 타입
export interface PetSystemActions {
    pet: PetState;
    feedPet: () => { food: Food; leveledUp: boolean; expGained: number };
    canEvolve: () => boolean;
    evolve: () => void;
    getFood: () => Food;
    resetPet: () => void;
    addQuizPass: () => void;
}
