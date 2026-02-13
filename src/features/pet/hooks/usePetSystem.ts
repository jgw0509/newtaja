import { useState, useEffect, useCallback } from 'react';
import type { PetState, Food, PetSystemActions, PetType } from '../types/pet';
import {
    createInitialPetState,
    calculateExpForLevel,
    getRandomFood,
    getNextStage,
    EVOLUTION_REQUIREMENTS,
    PET_STORAGE_KEY,
} from '../data/petEvolutions';
import { api } from '../../../services/api';
import { useAchievements } from '../../gamification/hooks/useAchievements';

// Check if user is authenticated
const isAuthenticated = () => {
    const user = localStorage.getItem('tajahs_user');
    return !!user;
};

// 전체 펫 상태 (언어별 분리)
type AllPetsState = Record<PetType, PetState>;

// localStorage 또는 API에서 펫 상태 로드
async function loadPetsFromStorageAsync(): Promise<AllPetsState> {
    const initialPython = createInitialPetState('코딩펫');
    const initialHtml = createInitialPetState('백호', 0);

    // If authenticated, try to load from API
    if (isAuthenticated()) {
        try {
            const response = await api.getPets();
            const pets = response.data;

            // If API has data, use it. If not, return initial states (clean slate for new user)
            // NEVER fallback to localStorage if authenticated to prevent data leakage from previous user/guest
            return {
                python: pets?.python || initialPython,
                html: pets?.html || initialHtml
            };
        } catch (error) {
            console.error('Failed to load from API:', error);
            // On API error while authenticated, return clean state rather than stale local data
            return { python: initialPython, html: initialHtml };
        }
    }

    // Fallback to localStorage (Only if NOT authenticated)
    try {
        const saved = localStorage.getItem(PET_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);

            if ('python' in parsed && 'html' in parsed) {
                return parsed as AllPetsState;
            }

            const oldPython = parsed as PetState;
            return { python: oldPython, html: initialHtml };
        }
    } catch (error) {
        console.error('Failed to load pet data:', error);
    }

    return { python: initialPython, html: initialHtml };
}

// Synchronous fallback for initial state
function loadPetsFromStorage(): AllPetsState {
    const initialPython = createInitialPetState('코딩펫');
    const initialHtml = createInitialPetState('백호', 0);

    try {
        const saved = localStorage.getItem(PET_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if ('python' in parsed && 'html' in parsed) {
                return parsed as AllPetsState;
            }
        }
    } catch (error) {
        console.error('Failed to load from localStorage:', error);
    }

    return { python: initialPython, html: initialHtml };
}

// localStorage와 API에 펫 상태 저장
async function savePetsToStorage(pets: AllPetsState): Promise<void> {
    try {
        localStorage.setItem(PET_STORAGE_KEY, JSON.stringify(pets));

        // Sync to API if authenticated
        if (isAuthenticated()) {
            try {
                await api.updatePet('python', {
                    level: pets.python.level,
                    stage: pets.python.stage,
                    exp: pets.python.exp,
                    quizzesPassed: pets.python.quizzesPassed,
                    totalFeedings: pets.python.totalFeedings
                });

                await api.updatePet('html', {
                    level: pets.html.level,
                    stage: pets.html.stage,
                    exp: pets.html.exp,
                    quizzesPassed: pets.html.quizzesPassed,
                    totalFeedings: pets.html.totalFeedings
                });
            } catch (error) {
                console.log('Failed to sync to API:', error);
            }
        }
    } catch (e) {
        console.error('Failed to save pet state:', e);
    }
}

export function usePetSystem(type: PetType = 'python'): PetSystemActions {
    const [allPets, setAllPets] = useState<AllPetsState>(loadPetsFromStorage);
    const [isLoading, setIsLoading] = useState(true);
    const { achievements, updateStats } = useAchievements();

    // Load from API on mount if authenticated
    useEffect(() => {
        if (!isAuthenticated()) {
            setAllPets({
                python: createInitialPetState('코딩펫'),
                html: createInitialPetState('백호', 0)
            });
            setIsLoading(false);
            return;
        }

        loadPetsFromStorageAsync().then(pets => {
            setAllPets(pets);
            setIsLoading(false);
        });
    }, []);

    // 상태 변경 시 localStorage와 API에 저장
    useEffect(() => {
        if (!isLoading) {
            savePetsToStorage(allPets);
        }
    }, [allPets, isLoading]);

    // 현재 선택된 펫 상태
    const currentPet = allPets[type];

    // 확률 기반 먹이 결정
    const getFood = useCallback((): Food => {
        return getRandomFood();
    }, []);

    // 먹이 주기 (단계 완료 시 호출)
    const feedPet = useCallback((): { food: Food; leveledUp: boolean; expGained: number } => {
        const food = getRandomFood();
        let leveledUp = false;
        const expGained = food.exp;

        setAllPets(prev => {
            const current = prev[type];
            let newExp = current.exp + food.exp;
            let newLevel = current.level;
            let newExpToNextLevel = current.expToNextLevel;

            // 레벨업 체크
            while (newExp >= newExpToNextLevel) {
                newExp -= newExpToNextLevel;
                newLevel += 1;
                newExpToNextLevel = calculateExpForLevel(newLevel);
                leveledUp = true;
            }

            return {
                ...prev,
                [type]: {
                    ...current,
                    exp: newExp,
                    level: newLevel,
                    expToNextLevel: newExpToNextLevel,
                    totalFeedings: current.totalFeedings + 1,
                }
            };
        });

        // Update achievements
        updateStats({ totalFeedings: achievements.stats.totalFeedings + 1 });

        return { food, leveledUp, expGained };
    }, [type]);

    // 퀴즈 통과 기록
    const addQuizPass = useCallback(() => {
        setAllPets(prev => ({
            ...prev,
            [type]: {
                ...prev[type],
                quizzesPassed: prev[type].quizzesPassed + 1,
            }
        }));
    }, [type]);

    // 진화 가능 여부 확인
    const canEvolve = useCallback((): boolean => {
        const requirement = EVOLUTION_REQUIREMENTS[currentPet.stage];
        if (!requirement) return false;

        return currentPet.level >= requirement.requiredLevel && currentPet.quizzesPassed >= requirement.requiredQuizzes;
    }, [currentPet.stage, currentPet.level, currentPet.quizzesPassed]);

    // 진화 실행
    const evolve = useCallback(() => {
        const nextStage = getNextStage(currentPet.stage);
        if (!nextStage) return;

        setAllPets(prev => ({
            ...prev,
            [type]: {
                ...prev[type],
                stage: nextStage,
            }
        }));
    }, [currentPet.stage, type]);

    // 펫 리셋 (현재 타입만)
    const resetPet = useCallback(() => {
        const newPet = createInitialPetState(
            type === 'python' ? '코딩펫' : '백호',
            type === 'html' ? 0 : 1
        );
        setAllPets(prev => ({
            ...prev,
            [type]: newPet
        }));
    }, [type]);

    return {
        pet: currentPet,
        feedPet,
        canEvolve,
        evolve,
        getFood,
        resetPet,
        addQuizPass,
    };
}
