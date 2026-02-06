// 펫 단계별 스킬 정의

import type { EvolutionStage, PetType } from '../../pet/types/pet';
import type { Skill, SkillType } from '../types/game';

// 스킬 정의
export const SKILL_DEFINITIONS: Record<SkillType, Omit<Skill, 'isActive' | 'remainingCooldown'>> = {
    // === 기존 & 공용 스킬 ===
    slow: {
        id: 'slow',
        name: '슬로우',
        description: '3초간 모든 적의 속도 50% 감소',
        emoji: '🐌',
        cooldown: 15,
        duration: 3,
    },
    shield: {
        id: 'shield',
        name: '쉴드',
        description: '5초간 무적 상태',
        emoji: '🛡️',
        cooldown: 20,
        duration: 5,
    },
    bomb: {
        id: 'bomb',
        name: '폭탄',
        description: '화면의 모든 적을 제거',
        emoji: '💣',
        cooldown: 25,
        duration: 0, // instant
    },
    doublePoints: {
        id: 'doublePoints',
        name: '더블 포인트',
        description: '10초간 점수 2배',
        emoji: '✨',
        cooldown: 30,
        duration: 10,
    },
    timeStop: {
        id: 'timeStop',
        name: '타임 스톱',
        description: '5초간 적 정지 + 타이핑 시간 확보',
        emoji: '⏱️',
        cooldown: 30,
        duration: 5,
    },

    // === 공격형 (주작) 스킬 ===
    fireball: {
        id: 'fireball',
        name: '화염구',
        description: '무작위 적 1명 제거',
        emoji: '🔥',
        cooldown: 5,
        duration: 0,
    },
    explosion: {
        id: 'explosion',
        name: '폭발',
        description: '하단 범위 적 제거',
        emoji: '💥',
        cooldown: 10,
        duration: 0,
    },
    meteor: {
        id: 'meteor',
        name: '메테오',
        description: '무작위 적 3~5명 제거',
        emoji: '☄️',
        cooldown: 15,
        duration: 0,
    },
    phoenixBreath: {
        id: 'phoenixBreath',
        name: '불사조의 숨결',
        description: '직선상 모든 적 제거',
        emoji: '🌬️🔥',
        cooldown: 20,
        duration: 0,
    },
    inferno: {
        id: 'inferno',
        name: '인페르노',
        description: '화면 전체 적 제거 (강력)',
        emoji: '🌋',
        cooldown: 45,
        duration: 0,
    },

    // === 방어형 (백호) 추가 스킬 ===
    roar: {
        id: 'roar',
        name: '포효',
        description: '적들이 2초간 멈춤',
        emoji: '🐯',
        cooldown: 15,
        duration: 2,
    },
    ironWill: {
        id: 'ironWill',
        name: '철의 의지',
        description: '생명력 1 회복',
        emoji: '❤️',
        cooldown: 60,
        duration: 0,
    },
    absoluteZero: {
        id: 'absoluteZero',
        name: '절대 영도',
        description: '화면 전체 얼리기 (7초 정지)',
        emoji: '❄️',
        cooldown: 50,
        duration: 7,
    }
};

// 펫 타입별/단계별 스킬 매핑

// Python (기존 - 드래곤)
export const STAGE_SKILLS_PYTHON: Record<EvolutionStage, SkillType | null> = {
    egg: null,
    baby: 'slow',
    child: 'shield',
    teen: 'bomb',
    adult: 'doublePoints',
    master: 'timeStop',
};

// HTML (백호 - 방어형)
export const STAGE_SKILLS_DEFENSE: Record<EvolutionStage, SkillType | null> = {
    egg: null,
    baby: 'slow',
    child: 'shield',
    teen: 'roar',
    adult: 'ironWill',
    master: 'absoluteZero',
};

// Jujak (주작 - 공격형)
export const STAGE_SKILLS_ATTACK: Record<EvolutionStage, SkillType | null> = {
    egg: null,
    baby: 'fireball',
    child: 'explosion',
    teen: 'meteor',
    adult: 'phoenixBreath',
    master: 'inferno',
};

// 현재 펫 단계에서 사용 가능한 스킬 가져오기
export function getSkillForStage(stage: EvolutionStage, petType: PetType = 'python'): Skill | null {
    let mapping = STAGE_SKILLS_ATTACK;
    if (petType === 'html') mapping = STAGE_SKILLS_DEFENSE;

    const skillType = mapping[stage];
    if (!skillType) return null;

    const skillDef = SKILL_DEFINITIONS[skillType];
    return {
        ...skillDef,
        isActive: false,
        remainingCooldown: 0,
    };
}

// 모든 하위 스킬 포함하여 가져오기
export function getAllAvailableSkills(stage: EvolutionStage, petType: PetType = 'python'): Skill[] {
    const stageOrder: EvolutionStage[] = ['egg', 'baby', 'child', 'teen', 'adult', 'master'];
    const currentIndex = stageOrder.indexOf(stage);

    let mapping = STAGE_SKILLS_ATTACK;
    if (petType === 'html') mapping = STAGE_SKILLS_DEFENSE;

    const skills: Skill[] = [];
    for (let i = 0; i <= currentIndex; i++) {
        const stageKey = stageOrder[i];
        const skillType = mapping[stageKey];
        if (skillType) {
            const skillDef = SKILL_DEFINITIONS[skillType];
            if (skillDef) {
                skills.push({
                    ...skillDef,
                    isActive: false,
                    remainingCooldown: 0,
                });
            }
        }
    }

    return skills;
}
