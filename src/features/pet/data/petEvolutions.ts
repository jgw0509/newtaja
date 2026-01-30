import type { EvolutionStage, EvolutionRequirement, Food, PetState } from '../types/pet';

// 진화 단계별 데이터
export const EVOLUTION_STAGES: Record<EvolutionStage, {
    name: string;
    emoji: string;
    description: string;
}> = {
    egg: { name: '알', emoji: '🥚', description: '아직 깨어나지 않은 신비로운 알' },
    baby: { name: '아기펫', emoji: '🐣', description: '막 태어난 귀여운 아기' },
    child: { name: '어린펫', emoji: '🐥', description: '호기심 많은 어린 펫' },
    teen: { name: '청소년펫', emoji: '🐓', description: '성장 중인 활기찬 펫' },
    adult: { name: '성인펫', emoji: '🦅', description: '당당하게 성장한 펫' },
    master: { name: '마스터펫', emoji: '🐉', description: '전설의 마스터 펫!' },
};

// 진화 요구 조건
export const EVOLUTION_REQUIREMENTS: Record<EvolutionStage, EvolutionRequirement | null> = {
    egg: { targetStage: 'baby', requiredLevel: 5, requiredQuizzes: 3 },
    baby: { targetStage: 'child', requiredLevel: 15, requiredQuizzes: 8 },
    child: { targetStage: 'teen', requiredLevel: 30, requiredQuizzes: 15 },
    teen: { targetStage: 'adult', requiredLevel: 50, requiredQuizzes: 25 },
    adult: { targetStage: 'master', requiredLevel: 100, requiredQuizzes: 50 },
    master: null, // 최종 단계
};

// 다음 진화 단계 가져오기
export function getNextStage(currentStage: EvolutionStage): EvolutionStage | null {
    const req = EVOLUTION_REQUIREMENTS[currentStage];
    return req ? req.targetStage : null;
}

// 레벨별 필요 EXP 계산 (레벨이 올라갈수록 더 많이 필요)
export function calculateExpForLevel(level: number): number {
    return Math.floor(50 + level * 10 + Math.pow(level, 1.5));
}

// 확률 기반 먹이 결정 (50% 일반, 25% 작은, 25% 황금)
export function getRandomFood(): Food {
    const rand = Math.random() * 100;
    if (rand < 25) {
        return { type: 'golden', exp: 30, emoji: '🌟', label: '황금 먹이' };
    }
    if (rand < 50) {
        return { type: 'small', exp: 10, emoji: '🍪', label: '작은 먹이' };
    }
    return { type: 'normal', exp: 20, emoji: '🍎', label: '일반 먹이' };
}

// 무지개 먹이 (10% 확률로 등장)
export function getRainbowFood(): Food | null {
    const rand = Math.random() * 100;
    if (rand < 10) {
        return { type: 'rainbow', exp: 50, emoji: '🌈', label: '무지개 먹이' };
    }
    return null;
}

// 진화 힌트 메시지 (EXP 80% 이상일 때)
export const EVOLUTION_HINTS = [
    '곧 진화해요!',
    '얼마 안남았어요!',
    '조금만 더 힘내세요!',
    '진화가 눈앞이에요!',
    '거의 다 왔어요!',
];

export function getRandomEvolutionHint(): string {
    return EVOLUTION_HINTS[Math.floor(Math.random() * EVOLUTION_HINTS.length)];
}

// 초기 펫 상태
export function createInitialPetState(name: string = '코딩펫'): PetState {
    return {
        name,
        stage: 'egg',
        level: 1,
        exp: 0,
        expToNextLevel: calculateExpForLevel(1),
        totalFeedings: 0,
        quizzesPassed: 0,
    };
}

// localStorage 키
export const PET_STORAGE_KEY = 'tajahs_pet_state';

