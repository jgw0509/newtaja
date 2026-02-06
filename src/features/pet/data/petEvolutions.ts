import type { EvolutionStage, EvolutionRequirement, Food, PetState, PetType } from '../types/pet';

// 진화 단계별 데이터 (Python - 드래곤 -> 주작으로 변경됨)
export const EVOLUTION_STAGES_PYTHON: Record<EvolutionStage, {
    name: string;
    description: string;
}> = {
    egg: { name: '알', description: '남쪽의 열기가 느껴지는 붉은 알.' },
    baby: { name: '아기 주작', description: '작은 불꽃을 내뿜는 아기 주작.' },
    child: { name: '어린 주작', description: '날개에 불꽃이 깃들기 시작한 어린 주작.' },
    teen: { name: '화염 주작', description: '전신이 화염으로 휩싸인 주작.' },
    adult: { name: '주작', description: '남쪽 하늘을 지배하는 불멸의 주작.' },
    master: { name: '신수 주작', description: '전설의 신수 주작.' },
};

// 진화 단계별 데이터 (HTML - 백호)
export const EVOLUTION_STAGES_HTML: Record<EvolutionStage, {
    name: string;
    description: string;
}> = {
    egg: { name: '알', description: '서쪽의 기운이 서린 신비한 알.' },
    baby: { name: '아기 백호', description: '갓 태어난 아기 백호.' },
    child: { name: '어린 백호', description: '성장하는 어린 백호.' },
    teen: { name: '날랜 백호', description: '질풍같은 청소년 백호.' },
    adult: { name: '백호', description: '위대한 수호신 백호.' },
    master: { name: '신수 백호', description: '전설의 신수 백호.' },
};

export const EVOLUTION_STAGES = EVOLUTION_STAGES_PYTHON; // 하위 호환성 유지용

export function getEvolutionData(type: PetType, stage: EvolutionStage) {
    if (type === 'html') return EVOLUTION_STAGES_HTML[stage];
    return EVOLUTION_STAGES_PYTHON[stage];
}

// 진화 요구 조건
export const EVOLUTION_REQUIREMENTS: Record<EvolutionStage, EvolutionRequirement | null> = {
    egg: { targetStage: 'baby', requiredLevel: 3, requiredQuizzes: 3 },
    baby: { targetStage: 'child', requiredLevel: 7, requiredQuizzes: 8 },
    child: { targetStage: 'teen', requiredLevel: 12, requiredQuizzes: 15 },
    teen: { targetStage: 'adult', requiredLevel: 18, requiredQuizzes: 25 },
    adult: { targetStage: 'master', requiredLevel: 25, requiredQuizzes: 40 },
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
export function createInitialPetState(name: string = '코딩펫', initialLevel: number = 1): PetState {
    return {
        name,
        stage: 'egg',
        level: initialLevel,
        exp: 0,
        expToNextLevel: calculateExpForLevel(initialLevel),
        totalFeedings: 0,
        quizzesPassed: 0,
    };
}

// localStorage 키
export const PET_STORAGE_KEY = 'tajahs_pet_state_v2'; // 키 변경하여 구버전 충돌 방지
