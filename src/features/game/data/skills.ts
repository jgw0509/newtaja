// 펫 단계별 스킬 정의

import type { EvolutionStage } from '../../pet/types/pet';
import type { Skill, SkillType } from '../types/game';

// 스킬 정의
export const SKILL_DEFINITIONS: Record<SkillType, Omit<Skill, 'isActive' | 'remainingCooldown'>> = {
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
};

// 펫 단계별 스킬 매핑
export const STAGE_SKILLS: Record<EvolutionStage, SkillType | null> = {
    egg: null,
    baby: 'slow',
    child: 'shield',
    teen: 'bomb',
    adult: 'doublePoints',
    master: 'timeStop',
};

// 현재 펫 단계에서 사용 가능한 스킬 가져오기
export function getSkillForStage(stage: EvolutionStage): Skill | null {
    const skillType = STAGE_SKILLS[stage];
    if (!skillType) return null;

    const skillDef = SKILL_DEFINITIONS[skillType];
    return {
        ...skillDef,
        isActive: false,
        remainingCooldown: 0,
    };
}

// 모든 하위 스킬 포함하여 가져오기 (진화하면 이전 스킬도 사용 가능)
export function getAllAvailableSkills(stage: EvolutionStage): Skill[] {
    const stageOrder: EvolutionStage[] = ['egg', 'baby', 'child', 'teen', 'adult', 'master'];
    const currentIndex = stageOrder.indexOf(stage);

    const skills: Skill[] = [];
    for (let i = 0; i <= currentIndex; i++) {
        const skill = getSkillForStage(stageOrder[i]);
        if (skill) {
            skills.push(skill);
        }
    }

    return skills;
}
