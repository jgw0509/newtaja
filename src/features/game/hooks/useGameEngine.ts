// 게임 엔진 훅 - 핵심 게임 로직

import { useState, useCallback, useEffect, useRef } from 'react';
import type { GameState, Enemy, Skill, ActiveEffect, GameStats, SkillType } from '../types/game';
import type { EvolutionStage } from '../../pet/types/pet';
import { getRandomWord, getDifficultyForTime, getSpawnInterval, getEnemySpeed } from '../data/codingWords';
import { getAllAvailableSkills } from '../data/skills';

// 고유 ID 생성
let enemyIdCounter = 0;
function generateEnemyId(): string {
    return `enemy_${++enemyIdCounter}_${Date.now()}`;
}

// 초기 게임 상태
const createInitialState = (): GameState => ({
    enemies: [],
    lives: 3,
    score: 0,
    combo: 0,
    maxCombo: 0,
    isPlaying: false,
    isPaused: false,
    gameTime: 0,
    typedInput: '',
});

interface UseGameEngineProps {
    petStage: EvolutionStage;
    onGameOver?: (stats: GameStats) => void;
}

export function useGameEngine({ petStage, onGameOver }: UseGameEngineProps) {
    const [state, setState] = useState<GameState>(createInitialState);
    const [skills, setSkills] = useState<Skill[]>([]);
    const [activeEffects, setActiveEffects] = useState<ActiveEffect[]>([]);
    const [enemiesDefeated, setEnemiesDefeated] = useState(0);
    const [skillsUsed, setSkillsUsed] = useState(0);

    // Refs for avoiding stale closures
    const stateRef = useRef(state);
    const activeEffectsRef = useRef(activeEffects);
    const gameAreaRef = useRef<{ width: number; height: number }>({ width: 800, height: 600 });
    const gameLoopRef = useRef<number | null>(null);
    const spawnIntervalRef = useRef<number | null>(null);
    const lastUpdateRef = useRef<number>(0);

    // Keep refs in sync
    useEffect(() => {
        stateRef.current = state;
    }, [state]);

    useEffect(() => {
        activeEffectsRef.current = activeEffects;
    }, [activeEffects]);

    // 펫 단계에 따른 스킬 초기화
    useEffect(() => {
        const availableSkills = getAllAvailableSkills(petStage);
        setSkills(availableSkills);
    }, [petStage]);

    // 적 스폰 함수 (ref 사용으로 stale closure 방지)
    const spawnEnemy = useCallback(() => {
        const currentState = stateRef.current;
        const effects = activeEffectsRef.current;

        if (!currentState.isPlaying || currentState.isPaused) return;

        const difficulty = getDifficultyForTime(currentState.gameTime);
        const word = getRandomWord(difficulty);
        const speed = getEnemySpeed(currentState.gameTime, difficulty);

        // 타임 스톱 효과 확인
        const isTimeStop = effects.some(e => e.type === 'timeStop');

        const enemy: Enemy = {
            id: generateEnemyId(),
            word,
            difficulty,
            speed: isTimeStop ? 0 : speed,
            position: {
                x: Math.random() * (gameAreaRef.current.width - 150) + 75,
                y: -50,
            },
        };

        setState(prev => ({
            ...prev,
            enemies: [...prev.enemies, enemy],
        }));
    }, []);

    // 적 이동 및 화면 밖 처리
    const updateEnemies = useCallback((deltaTime: number) => {
        const effects = activeEffectsRef.current;

        setState(prev => {
            const slowEffect = effects.some(e => e.type === 'slow');
            const timeStopEffect = effects.some(e => e.type === 'timeStop');
            const shieldEffect = effects.some(e => e.type === 'shield');

            const speedMultiplier = timeStopEffect ? 0 : (slowEffect ? 0.5 : 1);

            let newLives = prev.lives;
            const updatedEnemies: Enemy[] = [];

            for (const enemy of prev.enemies) {
                const newY = enemy.position.y + enemy.speed * speedMultiplier * deltaTime * 60;

                // 화면 밖으로 나간 적
                if (newY > gameAreaRef.current.height) {
                    if (!shieldEffect) {
                        newLives--;
                    }
                    continue;
                }

                updatedEnemies.push({
                    ...enemy,
                    position: { ...enemy.position, y: newY },
                });
            }

            return {
                ...prev,
                enemies: updatedEnemies,
                lives: newLives,
                combo: newLives < prev.lives ? 0 : prev.combo,
            };
        });
    }, []);

    // 타이핑 입력 처리
    const handleTyping = useCallback((input: string) => {
        const effects = activeEffectsRef.current;

        setState(prev => {
            if (!prev.isPlaying || prev.isPaused) return prev;

            // 매칭되는 적 찾기
            const matchedIndex = prev.enemies.findIndex(
                enemy => enemy.word.toLowerCase() === input.toLowerCase()
            );

            if (matchedIndex === -1) {
                return { ...prev, typedInput: input };
            }

            // 적 제거 및 점수 계산
            const matchedEnemy = prev.enemies[matchedIndex];
            const baseScore = matchedEnemy.difficulty === 'easy' ? 10
                : matchedEnemy.difficulty === 'medium' ? 20
                    : 30;

            const newCombo = prev.combo + 1;
            const comboMultiplier = Math.min(1 + (prev.combo * 0.1), 3);
            const doublePoints = effects.some(e => e.type === 'doublePoints');
            const finalScore = Math.floor(baseScore * comboMultiplier * (doublePoints ? 2 : 1));

            setEnemiesDefeated(d => d + 1);

            return {
                ...prev,
                enemies: prev.enemies.filter((_, i) => i !== matchedIndex),
                score: prev.score + finalScore,
                combo: newCombo,
                maxCombo: Math.max(prev.maxCombo, newCombo),
                typedInput: '',
            };
        });
    }, []);

    // 스킬 사용
    const useSkill = useCallback((skillId: SkillType) => {
        const skill = skills.find(s => s.id === skillId);
        if (!skill || skill.remainingCooldown > 0) return;

        setSkillsUsed(s => s + 1);

        // 쿨다운 시작
        setSkills(prev => prev.map(s =>
            s.id === skillId
                ? { ...s, remainingCooldown: s.cooldown, isActive: true }
                : s
        ));

        // 효과 적용
        if (skill.duration > 0) {
            setActiveEffects(prev => [...prev, { type: skillId, remainingDuration: skill.duration }]);
        }

        // 즉시 효과 (폭탄)
        if (skillId === 'bomb') {
            setState(prev => {
                const bombedEnemies = prev.enemies.length;
                setEnemiesDefeated(d => d + bombedEnemies);
                return {
                    ...prev,
                    enemies: [],
                    score: prev.score + bombedEnemies * 5,
                };
            });
        }
    }, [skills]);

    // 게임 루프
    useEffect(() => {
        if (!state.isPlaying || state.isPaused) {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
                gameLoopRef.current = null;
            }
            return;
        }

        const gameLoop = (timestamp: number) => {
            if (!lastUpdateRef.current) {
                lastUpdateRef.current = timestamp;
            }

            const deltaTime = (timestamp - lastUpdateRef.current) / 1000;
            lastUpdateRef.current = timestamp;

            // 게임 시간 업데이트
            setState(prev => ({ ...prev, gameTime: prev.gameTime + deltaTime }));

            // 적 업데이트
            updateEnemies(deltaTime);

            // 쿨다운 업데이트
            setSkills(prev => prev.map(s => ({
                ...s,
                remainingCooldown: Math.max(0, s.remainingCooldown - deltaTime),
                isActive: s.remainingCooldown > s.cooldown - s.duration,
            })));

            // 활성 효과 업데이트
            setActiveEffects(prev =>
                prev
                    .map(e => ({ ...e, remainingDuration: e.remainingDuration - deltaTime }))
                    .filter(e => e.remainingDuration > 0)
            );

            gameLoopRef.current = requestAnimationFrame(gameLoop);
        };

        lastUpdateRef.current = 0;
        gameLoopRef.current = requestAnimationFrame(gameLoop);

        return () => {
            if (gameLoopRef.current) {
                cancelAnimationFrame(gameLoopRef.current);
            }
        };
    }, [state.isPlaying, state.isPaused, updateEnemies]);

    // 적 스폰 타이머 (setInterval 사용으로 간단화)
    useEffect(() => {
        if (!state.isPlaying || state.isPaused) {
            if (spawnIntervalRef.current) {
                clearInterval(spawnIntervalRef.current);
                spawnIntervalRef.current = null;
            }
            return;
        }

        // 초기 스폰
        const initialDelay = setTimeout(() => {
            spawnEnemy();
        }, 500);

        // 정기 스폰 (1.5초 간격, 시간이 지나면 더 빨라짐)
        spawnIntervalRef.current = window.setInterval(() => {
            const currentState = stateRef.current;
            if (currentState.isPlaying && !currentState.isPaused) {
                spawnEnemy();
            }
        }, 1500);

        return () => {
            clearTimeout(initialDelay);
            if (spawnIntervalRef.current) {
                clearInterval(spawnIntervalRef.current);
            }
        };
    }, [state.isPlaying, state.isPaused, spawnEnemy]);

    // 추가 스폰 (시간에 따라 더 많이)
    useEffect(() => {
        if (!state.isPlaying || state.isPaused) return;

        // 30초 이후부터 추가 스폰
        if (state.gameTime > 30) {
            const extraSpawnChance = Math.min((state.gameTime - 30) / 60, 0.5); // 최대 50% 확률
            if (Math.random() < extraSpawnChance * 0.02) { // 프레임당 확률 조정
                spawnEnemy();
            }
        }
    }, [state.gameTime, state.isPlaying, state.isPaused, spawnEnemy]);

    // 게임 오버 체크
    useEffect(() => {
        if (state.isPlaying && state.lives <= 0) {
            setState(prev => ({ ...prev, isPlaying: false }));

            if (onGameOver) {
                onGameOver({
                    finalScore: state.score,
                    maxCombo: state.maxCombo,
                    enemiesDefeated,
                    survivalTime: state.gameTime,
                    skillsUsed,
                });
            }
        }
    }, [state.lives, state.isPlaying, state.score, state.maxCombo, state.gameTime, enemiesDefeated, skillsUsed, onGameOver]);

    // 게임 시작
    const startGame = useCallback(() => {
        enemyIdCounter = 0;
        setEnemiesDefeated(0);
        setSkillsUsed(0);
        setActiveEffects([]);
        setState({
            ...createInitialState(),
            isPlaying: true,
        });
        setSkills(getAllAvailableSkills(petStage).map(s => ({
            ...s,
            remainingCooldown: 0,
            isActive: false,
        })));
    }, [petStage]);

    // 게임 일시정지/재개
    const togglePause = useCallback(() => {
        setState(prev => ({ ...prev, isPaused: !prev.isPaused }));
    }, []);

    // 게임 영역 크기 설정
    const setGameAreaSize = useCallback((width: number, height: number) => {
        gameAreaRef.current = { width, height };
    }, []);

    return {
        // 상태
        state,
        skills,
        activeEffects,
        isGameOver: state.lives <= 0 && !state.isPlaying,

        // 액션
        startGame,
        togglePause,
        handleTyping,
        useSkill,
        setGameAreaSize,

        // 통계 (게임 오버 시)
        getStats: (): GameStats => ({
            finalScore: state.score,
            maxCombo: state.maxCombo,
            enemiesDefeated,
            survivalTime: state.gameTime,
            skillsUsed,
        }),
    };
}

