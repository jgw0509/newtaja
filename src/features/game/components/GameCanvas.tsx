// 게임 캔버스 - 메인 게임 렌더링 영역

import { useRef, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Enemy } from './Enemy';
import { GameHUD } from './GameHUD';
import { GameOver } from './GameOver';
import { StageClear } from './StageClear';
import { GameEffects } from './GameEffects';
import { useGameEngine } from '../hooks/useGameEngine';
import type { EvolutionStage, PetType } from '../../pet/types/pet';
import type { SkillType } from '../types/game';
import { EVOLUTION_STAGES, EVOLUTION_STAGES_HTML } from '../../pet/data/petEvolutions';

// 펫 이미지 경로 매핑 (Python)
const PET_IMAGES_PYTHON: Record<EvolutionStage, string> = {
    egg: '/pets/jujak/egg.png',
    baby: '/pets/jujak/baby.png',
    child: '/pets/jujak/child.png',
    teen: '/pets/jujak/teen.png',
    adult: '/pets/jujak/adult.png',
    master: '/pets/jujak/master.png',
};

// 펫 이미지 경로 매핑 (HTML - 추후 HTML 전용 이미지가 있다면 분리)
const PET_IMAGES_HTML: Record<EvolutionStage, string> = {
    egg: '/pets/html/egg.png',
    baby: '/pets/html/baby.png',
    child: '/pets/html/child.png',
    teen: '/pets/html/teen.png',
    adult: '/pets/html/adult.png',
    master: '/pets/html/master.png',
};

interface GameCanvasProps {
    petStage: EvolutionStage;
    petLevel: number;
    petType?: PetType; // 펫 타입 추가
    mode?: 'infinite' | 'campaign'; // 게임 모드 추가
    stageInfo?: string; // 스테이지 정보 추가
    onExit?: () => void; // 나가기 버튼용
}

export const GameCanvas = ({ petStage, petLevel, petType = 'python', mode = 'infinite', stageInfo = 'Stage 1', onExit }: GameCanvasProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [isStarted, setIsStarted] = useState(false);

    const {
        state,
        skills,
        activeEffects,
        isGameOver,
        isStageClear,
        startGame,
        togglePause,
        handleTyping,
        submitInput, // Destructure new function
        useSkill,
        setGameAreaSize,
        getStats,
        activeVisualEffects,  // 시각 효과 상태
        removeVisualEffect,   // 시각 효과 완료 처리
    } = useGameEngine({
        petStage,
        petType,
        mode,
        targetKills: 20, // 임시 목표
        onGameOver: () => {
            // 게임 오버 시 추가 처리 가능
        },
    });

    // 펫 정보 결정
    let petImages = PET_IMAGES_PYTHON;
    if (petType === 'html') petImages = PET_IMAGES_HTML;

    let evolutionData = EVOLUTION_STAGES;
    if (petType === 'html') evolutionData = EVOLUTION_STAGES_HTML;

    const petName = evolutionData[petStage].name;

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

    // 엔터 키 입력 처리
    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            submitInput();
        }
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
            <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-b ${petType === 'python' ? 'from-red-950 to-black' : 'from-blue-950 to-black'} text-white`}>
                <div className="absolute top-6 left-6">
                    <button onClick={onExit} className="text-gray-400 hover:text-white flex items-center gap-2">
                        ← 뒤로가기
                    </button>
                </div>

                <div className="text-center space-y-6">
                    {/* 펫 캐릭터 */}
                    <div className="animate-bounce">
                        <img
                            src={petImages[petStage]}
                            alt={petName}
                            className="w-32 h-32 object-contain drop-shadow-2xl"
                        />
                    </div>

                    <div>
                        <h1 className={`text-4xl font-bold bg-clip-text text-transparent ${petType === 'python' ? 'bg-gradient-to-r from-orange-400 to-red-500' : 'bg-gradient-to-r from-cyan-400 to-blue-500'}`}>
                            타이핑 디펜스
                        </h1>
                        <p className="text-gray-400 mt-2">
                            {petType === 'python' ? '화염의 힘으로 적들을 불태우세요!' : '코딩 용어를 타이핑하여 적을 물리치세요!'}
                        </p>
                    </div>

                    {/* 펫 정보 */}
                    <div className="bg-gray-800/50 rounded-xl p-4 max-w-xs mx-auto border border-white/5">
                        <div className="text-sm text-gray-400">나의 수호신</div>
                        <div className="font-bold text-lg">
                            {petName} (Lv.{petLevel})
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
                        className={`px-8 py-4 rounded-xl font-bold text-xl transition-all transform hover:scale-105 shadow-lg
                             ${petType === 'python' ? 'bg-gradient-to-r from-red-600 to-orange-600 shadow-red-900/30' : 'bg-gradient-to-r from-blue-600 to-cyan-600 shadow-blue-900/30'}
                        `}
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
            className={`relative w-full h-full bg-gradient-to-b overflow-hidden ${petType === 'python' ? 'from-red-950 via-gray-900 to-black' : 'from-gray-900 via-gray-900 to-gray-950'}`}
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

            {/* 시각 효과 레이어 */}
            <GameEffects
                activeVisualEffects={activeVisualEffects}
                onEffectComplete={removeVisualEffect}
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
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20">
                <div className="animate-pulse">
                    <img
                        src={petImages[petStage]}
                        alt={petName}
                        className="w-20 h-20 object-contain drop-shadow-lg"
                    />
                </div>
            </div>

            {/* 타이핑 입력 */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-40">
                <div className="relative">
                    <input
                        ref={inputRef}
                        type="text"
                        value={state.typedInput}
                        onChange={handleInputChange}
                        onKeyDown={handleInputKeyDown} // Bind Enter key
                        disabled={state.isPaused || !state.isPlaying}
                        placeholder={state.isPaused ? '일시정지됨' : '단어를 입력하세요...'}
                        className={`w-full px-6 py-4 bg-gray-800/90 border-2 rounded-xl text-white text-xl font-mono text-center focus:outline-none transition-colors placeholder:text-gray-500
                            ${petType === 'python' ? 'border-red-500/50 focus:border-red-400' : 'border-purple-500/50 focus:border-purple-400'}
                        `}
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck="false"
                    />

                    {/* 타이핑 중 매칭 표시 */}
                    {state.typedInput && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-sm z-40">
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
            < GameHUD
                lives={state.lives}
                score={state.score}
                combo={state.combo}
                gameTime={state.gameTime}
                skills={skills}
                activeEffects={activeEffects}
                onUseSkill={(skillId: SkillType) => useSkill(skillId)}
                isPaused={state.isPaused}
                onTogglePause={togglePause}
                mode={mode}
                stageInfo={stageInfo}
            />

            {/* 일시정지 오버레이 */}
            {
                state.isPaused && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="text-center">
                            <div className="text-6xl mb-4">⏸️</div>
                            <h2 className="text-3xl font-bold text-white mb-4">일시정지</h2>
                            <button
                                onClick={togglePause}
                                className={`px-6 py-3 rounded-xl font-bold text-white ${petType === 'python' ? 'bg-red-600' : 'bg-purple-600'}`}
                            >
                                계속하기
                            </button>
                            <button
                                onClick={onExit}
                                className="block mt-4 text-gray-400 hover:text-white underline mx-auto"
                            >
                                나가기
                            </button>
                        </div>
                    </div>
                )
            }

            {/* 게임 오버 */}
            {
                isGameOver && (
                    <GameOver
                        stats={getStats()}
                        onRestart={handleRestart}
                    />
                )
            }

            {/* 스테이지 클리어 */}
            {
                isStageClear && (
                    <StageClear
                        stats={getStats()}
                        onNext={() => {
                            // 다음 스테이지 로직 (임시로 재시작)
                            handleRestart();
                        }}
                        onExit={onExit || (() => { })}
                    />
                )
            }
        </div >
    );
};
