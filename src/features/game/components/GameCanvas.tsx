// 게임 캔버스 - 메인 게임 렌더링 영역

import { useRef, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Enemy } from './Enemy';
import { GameHUD } from './GameHUD';
import { GameOver } from './GameOver';
import { useGameEngine } from '../hooks/useGameEngine';
import type { EvolutionStage } from '../../pet/types/pet';
import type { SkillType } from '../types/game';
import { EVOLUTION_STAGES } from '../../pet/data/petEvolutions';

// 펫 이미지 경로 매핑
const PET_IMAGES: Record<EvolutionStage, string> = {
    egg: '/pets/egg.png',
    baby: '/pets/baby.png',
    child: '/pets/child.png',
    teen: '/pets/teen.png',
    adult: '/pets/adult.png',
    master: '/pets/master.png',
};

interface GameCanvasProps {
    petStage: EvolutionStage;
    petLevel: number;
}

export const GameCanvas = ({ petStage, petLevel }: GameCanvasProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [isStarted, setIsStarted] = useState(false);

    const {
        state,
        skills,
        activeEffects,
        isGameOver,
        startGame,
        togglePause,
        handleTyping,
        useSkill,
        setGameAreaSize,
        getStats,
    } = useGameEngine({
        petStage,
        onGameOver: () => {
            // 게임 오버 시 추가 처리 가능
        },
    });

    // 게임 영역 크기 설정
    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current) {
                setGameAreaSize(
                    containerRef.current.clientWidth,
                    containerRef.current.clientHeight
                );
            }
        };

        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, [setGameAreaSize]);

    // 입력 필드 포커스 유지
    useEffect(() => {
        if (state.isPlaying && !state.isPaused && inputRef.current) {
            inputRef.current.focus();
        }
    }, [state.isPlaying, state.isPaused]);

    // 키보드 단축키 (스킬, 일시정지)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!state.isPlaying) return;

            // ESC로 일시정지
            if (e.key === 'Escape') {
                togglePause();
                return;
            }

            // 숫자 키로 스킬 사용 (입력창에 입력되지 않도록 방지)
            if (!state.isPaused && e.key >= '1' && e.key <= '9') {
                const skillIndex = parseInt(e.key) - 1;
                if (skillIndex < skills.length) {
                    e.preventDefault(); // 입력창에 숫자가 입력되지 않도록 방지
                    useSkill(skills[skillIndex].id);
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [state.isPlaying, state.isPaused, skills, togglePause, useSkill]);

    // 타이핑 입력 처리
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        handleTyping(value);
    };

    // 게임 시작
    const handleStart = () => {
        setIsStarted(true);
        startGame();
    };

    // 재시작
    const handleRestart = () => {
        startGame();
    };

    // 현재 입력과 매칭되는 적 찾기
    const getMatchingInfo = (enemyWord: string) => {
        const input = state.typedInput.toLowerCase();
        const word = enemyWord.toLowerCase();

        if (input.length === 0) return { isMatching: false, matchedChars: 0 };

        if (word.startsWith(input)) {
            return { isMatching: true, matchedChars: input.length };
        }

        return { isMatching: false, matchedChars: 0 };
    };

    // 시작 전 화면
    if (!isStarted) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-gray-950 text-white">
                <div className="text-center space-y-6">
                    {/* 펫 캐릭터 */}
                    <div className="animate-bounce">
                        <img
                            src={PET_IMAGES[petStage]}
                            alt={EVOLUTION_STAGES[petStage].name}
                            className="w-32 h-32 object-contain drop-shadow-2xl"
                        />
                    </div>

                    <div>
                        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                            타이핑 디펜스
                        </h1>
                        <p className="text-gray-400 mt-2">
                            코딩 용어를 타이핑하여 적을 물리치세요!
                        </p>
                    </div>

                    {/* 펫 정보 */}
                    <div className="bg-gray-800/50 rounded-xl p-4 max-w-xs mx-auto">
                        <div className="text-sm text-gray-400">나의 캐릭터</div>
                        <div className="font-bold text-lg">
                            {EVOLUTION_STAGES[petStage].name} (Lv.{petLevel})
                        </div>
                        {skills.length > 0 && (
                            <div className="mt-2 flex justify-center gap-2">
                                {skills.map(skill => (
                                    <span key={skill.id} className="text-2xl" title={skill.name}>
                                        {skill.emoji}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* 시작 버튼 */}
                    <button
                        onClick={handleStart}
                        className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-bold text-xl transition-all transform hover:scale-105"
                    >
                        🎮 게임 시작
                    </button>

                    {/* 조작법 */}
                    <div className="text-sm text-gray-500 space-y-1">
                        <p>떨어지는 단어를 타이핑하세요</p>
                        <p>ESC: 일시정지 | 1-9: 스킬 사용</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 overflow-hidden"
            onClick={() => inputRef.current?.focus()}
        >
            {/* 그리드 배경 */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '50px 50px',
                }}
            />

            {/* 적들 */}
            <AnimatePresence>
                {state.enemies.map(enemy => {
                    const { isMatching, matchedChars } = getMatchingInfo(enemy.word);
                    return (
                        <Enemy
                            key={enemy.id}
                            enemy={enemy}
                            isMatching={isMatching}
                            matchedChars={matchedChars}
                        />
                    );
                })}
            </AnimatePresence>

            {/* 플레이어 캐릭터 */}
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2">
                <div className="animate-pulse">
                    <img
                        src={PET_IMAGES[petStage]}
                        alt={EVOLUTION_STAGES[petStage].name}
                        className="w-20 h-20 object-contain drop-shadow-lg"
                    />
                </div>
            </div>

            {/* 타이핑 입력 */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-4">
                <div className="relative">
                    <input
                        ref={inputRef}
                        type="text"
                        value={state.typedInput}
                        onChange={handleInputChange}
                        disabled={state.isPaused || !state.isPlaying}
                        placeholder={state.isPaused ? '일시정지됨' : '단어를 입력하세요...'}
                        className="w-full px-6 py-4 bg-gray-800/90 border-2 border-purple-500/50 rounded-xl text-white text-xl font-mono text-center focus:outline-none focus:border-purple-400 transition-colors placeholder:text-gray-500"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck="false"
                    />

                    {/* 타이핑 중 매칭 표시 */}
                    {state.typedInput && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm">
                            {state.enemies.some(e => e.word.toLowerCase().startsWith(state.typedInput.toLowerCase())) ? (
                                <span className="text-green-400">✓ 매칭 중...</span>
                            ) : (
                                <span className="text-red-400">✗ 매칭 없음</span>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* HUD */}
            <GameHUD
                lives={state.lives}
                score={state.score}
                combo={state.combo}
                gameTime={state.gameTime}
                skills={skills}
                activeEffects={activeEffects}
                onUseSkill={(skillId: SkillType) => useSkill(skillId)}
                isPaused={state.isPaused}
                onTogglePause={togglePause}
            />

            {/* 일시정지 오버레이 */}
            {state.isPaused && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-40">
                    <div className="text-center">
                        <div className="text-6xl mb-4">⏸️</div>
                        <h2 className="text-3xl font-bold text-white mb-4">일시정지</h2>
                        <button
                            onClick={togglePause}
                            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-white"
                        >
                            계속하기
                        </button>
                    </div>
                </div>
            )}

            {/* 게임 오버 */}
            {isGameOver && (
                <GameOver
                    stats={getStats()}
                    onRestart={handleRestart}
                />
            )}
        </div>
    );
};
