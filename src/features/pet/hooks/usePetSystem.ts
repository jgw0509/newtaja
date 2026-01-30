import { useState, useEffect, useCallback } from 'react';
import type { PetState, Food, PetSystemActions } from '../types/pet';
import {
    createInitialPetState,
    calculateExpForLevel,
    getRandomFood,
    getNextStage,
    EVOLUTION_REQUIREMENTS,
    PET_STORAGE_KEY,
} from '../data/petEvolutions';

// localStorage에서 펫 상태 로드 (테스트용: 만렙 설정)
function loadPetFromStorage(): PetState {
    try {
        const saved = localStorage.getItem(PET_STORAGE_KEY);
        if (saved) {
            const pet = JSON.parse(saved);
            // 테스트용: 만렙으로 설정
            return {
                ...pet,
                level: 100,
                stage: 'master',
            };
        }
    } catch (e) {
        console.error('Failed to load pet state:', e);
    }
    // 초기 상태도 만렙으로
    const initial = createInitialPetState();
    return {
        ...initial,
        level: 100,
        stage: 'master',
    };
}

// localStorage에 펫 상태 저장
function savePetToStorage(pet: PetState): void {
    try {
        localStorage.setItem(PET_STORAGE_KEY, JSON.stringify(pet));
    } catch (e) {
        console.error('Failed to save pet state:', e);
    }
}

export function usePetSystem(): PetSystemActions {
    const [pet, setPet] = useState<PetState>(loadPetFromStorage);

    // 상태 변경 시 localStorage에 저장
    useEffect(() => {
        savePetToStorage(pet);
    }, [pet]);

    // 확률 기반 먹이 결정
    const getFood = useCallback((): Food => {
        return getRandomFood();
    }, []);

    // 먹이 주기 (단계 완료 시 호출)
    const feedPet = useCallback((): { food: Food; leveledUp: boolean; expGained: number } => {
        const food = getRandomFood();
        let leveledUp = false;
        const expGained = food.exp;

        setPet(prev => {
            let newExp = prev.exp + food.exp;
            let newLevel = prev.level;
            let newExpToNextLevel = prev.expToNextLevel;

            // 레벨업 체크
            while (newExp >= newExpToNextLevel) {
                newExp -= newExpToNextLevel;
                newLevel += 1;
                newExpToNextLevel = calculateExpForLevel(newLevel);
                leveledUp = true;
            }

            return {
                ...prev,
                exp: newExp,
                level: newLevel,
                expToNextLevel: newExpToNextLevel,
                totalFeedings: prev.totalFeedings + 1,
            };
        });

        return { food, leveledUp, expGained };
    }, []);

    // 퀴즈 통과 기록
    const addQuizPass = useCallback(() => {
        setPet(prev => ({
            ...prev,
            quizzesPassed: prev.quizzesPassed + 1,
        }));
    }, []);

    // 진화 가능 여부 확인
    const canEvolve = useCallback((): boolean => {
        const requirement = EVOLUTION_REQUIREMENTS[pet.stage];
        if (!requirement) return false;

        return pet.level >= requirement.requiredLevel && pet.quizzesPassed >= requirement.requiredQuizzes;
    }, [pet.stage, pet.level, pet.quizzesPassed]);

    // 진화 실행
    const evolve = useCallback(() => {
        const nextStage = getNextStage(pet.stage);
        if (!nextStage) return;

        setPet(prev => ({
            ...prev,
            stage: nextStage,
        }));
    }, [pet.stage]);

    // 펫 리셋
    const resetPet = useCallback(() => {
        const newPet = createInitialPetState();
        setPet(newPet);
    }, []);

    return {
        pet,
        feedPet,
        canEvolve,
        evolve,
        getFood,
        resetPet,
        addQuizPass,
    };
}
