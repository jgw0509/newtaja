import { useParams, Link } from 'react-router-dom';
import { useAchievements } from '../features/gamification/hooks/useAchievements';

// ... inside component (this requires multiple chunks or careful placement, but I can't inject imports easily with ReplaceFileContent if I target middle. I will do imports separately or assume I can add it at top and code in middle. Using MultiReplace is better here.)
import { TypingArea } from '../features/typing/components/TypingArea';
import { usePython } from '../features/runner/hooks/usePython';
import { useState, useEffect, useCallback } from 'react';
import { cn } from '../utils/cn';
import { PYTHON_LEVELS, HTML_LEVELS } from '../data/levels';
import { Quiz } from '../features/curriculum/components/Quiz';
import { Playground } from '../features/playground/components/Playground';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { logActivity } from '../utils/logger';
import { markLevelCompleted } from '../utils/levelProgress';

// Pet System imports
import {
    usePetSystem,
    PetDisplay,
    ExpBar,
    FeedAnimation,
    EvolutionModal,
    EVOLUTION_REQUIREMENTS,
    getRainbowFood,
} from '../features/pet';
import type { Food, EvolutionStage, PetType } from '../features/pet';
import { PetHintBubble } from '../features/pet/components/PetHintBubble'; // 힌트 말풍선
import { analyzeError, type ErrorHint } from '../utils/errorHints';

export const Practice = () => {
    const { levelId } = useParams();
    // Force re-mount when levelId changes to ensure clean state
    return <PracticeContent key={levelId} />;
};

const PracticeContent = () => {
    const { levelId } = useParams();

    // Find level data from either Python or HTML levels
    const levelData = [...PYTHON_LEVELS, ...HTML_LEVELS].find(l => l.id === levelId);

    // Determine current list for navigation
    const currentList = levelData && levelData.id.startsWith('html') ? HTML_LEVELS : PYTHON_LEVELS;
    const currentIndex = currentList.findIndex(l => l.id === levelId);
    const nextLevel = currentIndex !== -1 && currentIndex < currentList.length - 1 ? currentList[currentIndex + 1] : null;

    // Steps: concept -> typing -> run -> quiz -> playground
    const [currentStep, setCurrentStep] = useState<'concept' | 'typing' | 'running' | 'quiz' | 'playground'>('concept');

    const { runCode, output, error, isLoading } = usePython();
    const [isTypingCompleted, setIsTypingCompleted] = useState(false);
    const [completedQuizCount, setCompletedQuizCount] = useState(0);
    const [, setForceUpdate] = useState(0);

    // Determine Pet Type
    const petType: PetType = levelData?.id.startsWith('html') ? 'html' : 'python';

    // Pet System State
    const { pet, feedPet, canEvolve, evolve, addQuizPass } = usePetSystem(petType);
    const [currentFood, setCurrentFood] = useState<Food | null>(null);
    const [rainbowFood, setRainbowFood] = useState<Food | null>(null);
    const [expGained, setExpGained] = useState(0);
    const [isLevelingUp, setIsLevelingUp] = useState(false);
    const [isEating, setIsEating] = useState(false);
    const [showEvolutionModal, setShowEvolutionModal] = useState(false);
    const [evolutionFromStage, setEvolutionFromStage] = useState<EvolutionStage>('egg');

    // Track if reward was already given for each step in this level
    const [rewardedSteps, setRewardedSteps] = useState<Set<string>>(new Set());

    // Hint System
    const [hint, setHint] = useState<ErrorHint | null>(null);

    // 에러 발생 시 힌트 분석
    useEffect(() => {
        if (error) {
            setHint(analyzeError(error));
        } else {
            setHint(null);
        }
    }, [error]);

    // Calculate EXP percentage
    const expPercent = (pet.exp / pet.expToNextLevel) * 100;

    // Reset state when level changes
    useEffect(() => {
        setCurrentStep('concept');
        setIsTypingCompleted(false);
        setCompletedQuizCount(0);
        setRewardedSteps(new Set()); // Reset rewarded steps for new level

        if (levelData) {
            logActivity('Level Started', { levelId: levelData.id, step: 'concept', title: levelData.title });
        }
    }, [levelId, levelData]);


    // Log when step changes
    useEffect(() => {
        if (levelData && currentStep !== 'concept') {
            logActivity('Step Changed', { levelId: levelData.id, step: currentStep });
        }
    }, [currentStep, levelData]);

    // 플레이그라운드 도달 시 레벨 완료 표시 (별도 useEffect로 분리)
    useEffect(() => {
        // levelId가 현재 levelData.id와 일치하고, playground 단계일 때만 완료 처리
        if (levelId && levelData && levelData.id === levelId && currentStep === 'playground') {
            markLevelCompleted(levelId);
        }
    }, [currentStep, levelId]); // levelData 대신 levelId 사용

    if (!levelData) {
        return <div className="text-white text-center p-20">Level not found</div>;
    }

    // Check for rainbow food (10% chance on any step transition)
    const checkRainbowFood = useCallback(() => {
        const rainbow = getRainbowFood();
        if (rainbow) {
            setRainbowFood(rainbow);
            // Apply rainbow food EXP through feedPet mechanism
            feedPet(); // This gives additional random food
        }
    }, [feedPet]);

    // Give reward for completing a step (only once per step)
    const giveStepReward = useCallback((stepName: string, isRewardStep: boolean = true) => {
        const alreadyRewarded = rewardedSteps.has(stepName);

        // Check for rainbow food on every step transition
        const rainbow = getRainbowFood();

        if (rainbow) {
            setRainbowFood(rainbow);
            // If also a reward step and not already rewarded, get both
            if (isRewardStep && !alreadyRewarded) {
                const result = feedPet();
                setCurrentFood(result.food);
                setExpGained(result.expGained + rainbow.exp);
                setRewardedSteps(prev => new Set(prev).add(stepName));

                if (result.leveledUp) {
                    setTimeout(() => {
                        setIsLevelingUp(true);
                        setTimeout(() => setIsLevelingUp(false), 1500);
                    }, 500);
                }
            } else {
                // Just rainbow food
                setCurrentFood(null);
                setExpGained(rainbow.exp);
                // Still need to give EXP for rainbow food
                feedPet(); // This will add EXP
            }
            setIsEating(true);
            setTimeout(() => {
                setIsEating(false);
                setRainbowFood(null);
            }, 1500);
        } else if (isRewardStep && !alreadyRewarded) {
            // Normal reward step without rainbow
            const result = feedPet();
            setCurrentFood(result.food);
            setExpGained(result.expGained);
            setIsEating(true);
            setRewardedSteps(prev => new Set(prev).add(stepName));

            if (result.leveledUp) {
                setTimeout(() => {
                    setIsLevelingUp(true);
                    setTimeout(() => setIsLevelingUp(false), 1500);
                }, 500);
            }

            setTimeout(() => {
                setIsEating(false);
            }, 600);
        }
    }, [feedPet, rewardedSteps]);

    // Handle concept typing complete
    const handleConceptComplete = useCallback(() => {
        setIsTypingCompleted(true);
        logActivity('Concept Completed', { levelId: levelData.id, step: 'concept' });

        // Gamification: Add lines (Approx 5 lines per concept)
        // Note: Ideally we pass exact lines from TypingArea
        // updateStats from useAchievements is needed here, checking scope...
        // It's defined inside PracticeContent, but I need to make sure I have access to it.
        // I will add the hook call in the main body in the previous tool call, but I need to make sure 'updateStats' and 'achievements' are available here.
        // They were initialized in handleQuizCorrect scope in previous tool call, which is WRONG. They need to be at component level.
        // I will fix the hook initialization first.
        giveStepReward('concept', true); // Reward step
    }, [levelData.id, giveStepReward]);

    // Handle mission typing complete
    const handleMissionComplete = useCallback(() => {
        setIsTypingCompleted(true);
        logActivity('Typing Completed', { levelId: levelData.id, step: 'typing' });
        giveStepReward('typing', true); // Reward step
    }, [levelData.id, giveStepReward]);

    const handleRun = async () => {
        logActivity('Code Executed', { levelId: levelData.id, step: 'running' });
        // Check for rainbow food even on non-reward step
        giveStepReward('running', false); // Not a reward step, but check rainbow
        if (levelData.id.startsWith('html')) {
            // HTML은 별도의 실행 과정 없이 바로 미리보기로 넘어갑니다 (렌더링 시 처리)
            return;
        }
        await runCode(levelData.missionCode);
    };

    // Handle quiz answer
    const { updateStats, achievements } = useAchievements();

    const handleQuizCorrect = (isCorrect: boolean) => {
        if (isCorrect) {
            const newCount = Math.min(completedQuizCount + 1, levelData.quizzes.length);
            setCompletedQuizCount(newCount);
            addQuizPass();

            // Gamification: Update Quiz Streak
            updateStats({ currentQuizStreak: (achievements.stats.currentQuizStreak || 0) + 1 });

            // Give reward for quiz (only once)
            if (newCount === levelData.quizzes.length) {
                logActivity('Quiz Completed', { levelId: levelData.id, step: 'quiz' });
                giveStepReward('quiz', true); // Reward step
            }
        } else {
            // Quiz wrong - go back to concept
            logActivity('Quiz Failed - Retry', { levelId: levelData.id, step: 'quiz' });

            // Gamification: Reset Quiz Streak
            updateStats({ currentQuizStreak: 0 });

            setCurrentStep('concept');
            setIsTypingCompleted(false);
            // Don't reset rewardedSteps - they already got their reward
        }
    };

    // Check if evolution is possible after quiz completion
    const evolutionPossible = canEvolve();
    const evolutionRequirement = EVOLUTION_REQUIREMENTS[pet.stage];

    const handleEvolve = () => {
        setEvolutionFromStage(pet.stage);
        evolve();
        setShowEvolutionModal(true);
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans mb-20">
            {/* Header */}
            <header className="flex items-center justify-between p-6 border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-50">
                <Link to={`/levels/${levelData.id.startsWith('html') ? 'html' : 'python'}`} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    &larr; 레벨 목록
                </Link>
                <div className="flex flex-col items-center">
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                        {levelData.title}
                    </h1>
                    <div className="flex gap-2 text-xs text-gray-500 mt-1">
                        {['개념', '타이핑', '실행', '퀴즈', '놀이터'].map((step, idx) => {
                            const steps = ['concept', 'typing', 'running', 'quiz', 'playground'];
                            const isActive = steps.indexOf(currentStep) === idx;
                            const isPassed = steps.indexOf(currentStep) > idx;

                            return (
                                <span key={step} className={cn(
                                    isActive && "text-blue-400 font-bold",
                                    isPassed && "text-green-500"
                                )}>
                                    {idx + 1}. {step} {idx < 4 && '→'}
                                </span>
                            )
                        })}
                    </div>
                </div>
                <div className="flex items-center gap-4 w-24 justify-end">
                    <button
                        onClick={() => {
                            const isMuted = soundEngine.getMuted();
                            soundEngine.setMuted(!isMuted);
                            setForceUpdate(prev => prev + 1);
                            setTimeout(() => {
                                document.getElementById('main-typing-area')?.focus();
                            }, 0);
                        }}
                        className="p-2 text-gray-400 hover:text-white transition-colors"
                        title={soundEngine.getMuted() ? "Unmute" : "Mute"}
                    >
                        {soundEngine.getMuted() ? (
                            <VolumeX size={20} />
                        ) : (
                            <Volume2 size={20} />
                        )}
                    </button>
                    {isLoading && <span className="text-xs text-yellow-500 animate-pulse">엔진 로딩중</span>}
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-start p-8 gap-8 w-full max-w-6xl mx-auto">

                {/* Pet Status Panel */}
                <motion.div
                    className="w-full max-w-md bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-6 flex items-center gap-6"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <PetDisplay
                        type={petType}
                        stage={pet.stage}
                        isEating={isEating}
                        isLevelingUp={isLevelingUp}
                        expPercent={expPercent}
                        canEvolve={evolutionPossible}
                    />
                    <div className="flex-1">
                        <div className="text-sm text-gray-400 mb-2">
                            {pet.name}
                            {evolutionRequirement && (
                                <span className="text-cyan-400 ml-2">
                                    → Lv.{evolutionRequirement.requiredLevel}에서 진화!
                                </span>
                            )}
                            {!evolutionRequirement && (
                                <span className="text-yellow-400 ml-2">최종 단계!</span>
                            )}
                        </div>
                        <ExpBar
                            level={pet.level}
                            currentExp={pet.exp}
                            maxExp={pet.expToNextLevel}
                            isLevelingUp={isLevelingUp}
                        />
                        {evolutionPossible && (
                            <motion.button
                                onClick={handleEvolve}
                                className="mt-3 w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 rounded-lg font-bold text-sm text-white shadow-lg shadow-purple-500/30"
                                animate={{ scale: [1, 1.02, 1] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                            >
                                🌟 진화하기! 🌟
                            </motion.button>
                        )}
                    </div>
                </motion.div>

                {/* Rainbow Food Discovery Alert */}
                <AnimatePresence>
                    {rainbowFood && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5, y: -50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.5, y: -50 }}
                            className="fixed top-32 left-1/2 -translate-x-1/2 z-[200] bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 p-1 rounded-2xl shadow-2xl"
                        >
                            <div className="bg-gray-900 px-8 py-4 rounded-xl text-center">
                                <div className="text-4xl mb-2">🌈</div>
                                <div className="text-xl font-bold text-white">무지개 먹이를 발견했습니다!</div>
                                <div className="text-yellow-400 font-bold">+{rainbowFood.exp} EXP</div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Feed Animation Overlay */}
                <FeedAnimation
                    food={currentFood}
                    expGained={expGained}
                    onComplete={() => setCurrentFood(null)}
                />

                {/* Evolution Modal */}
                <AnimatePresence>
                    {showEvolutionModal && (
                        <EvolutionModal
                            isOpen={true}
                            fromStage={evolutionFromStage}
                            toStage={pet.stage}
                            type={petType}
                            onClose={() => setShowEvolutionModal(false)}
                        />
                    )}
                </AnimatePresence>

                {/* Pet Hint Bubble */}
                <PetHintBubble
                    hint={hint}
                    onClose={() => setHint(null)}
                    petImage={
                        petType === 'html'
                            ? `/pets/html/${pet.stage}.png`
                            : `/pets/jujak/${pet.stage}.png`
                    }
                />

                <AnimatePresence mode='wait'>
                    {/* Step 1: Concept (Now Typed) */}
                    {currentStep === 'concept' && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            key="concept"
                            className="w-full flex flex-col items-center gap-8"
                        >
                            <h2 className="text-2xl font-bold text-gray-200">개념 익히기</h2>
                            <p className="text-gray-400">아래 설명을 따라 치며 핵심 개념을 익혀보세요.</p>

                            <div className="w-full max-w-3xl">
                                <TypingArea
                                    code={levelData.concept.content}
                                    onComplete={handleConceptComplete}
                                />
                            </div>

                            <button
                                onClick={() => {
                                    setCurrentStep('typing');
                                    setIsTypingCompleted(false);
                                }}
                                disabled={!isTypingCompleted}
                                className={cn(
                                    "px-8 py-3 rounded-lg font-bold text-lg transition-all flex items-center gap-2",
                                    isTypingCompleted
                                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                                        : "bg-gray-800 text-gray-500 cursor-not-allowed"
                                )}
                            >
                                다음 단계로 &rarr;
                            </button>
                        </motion.div>
                    )}

                    {/* Step 2: Typing */}
                    {(currentStep === 'typing' || currentStep === 'running') && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            key="typing"
                            className="w-full flex flex-col items-center gap-8"
                        >
                            <div className="w-full max-w-3xl">
                                <TypingArea
                                    code={levelData.missionCode}
                                    onComplete={handleMissionComplete}
                                />
                            </div>

                            <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
                                {currentStep === 'typing' ? (
                                    <button
                                        onClick={() => {
                                            setCurrentStep('running');
                                            handleRun();
                                        }}
                                        disabled={!isTypingCompleted}
                                        className={cn(
                                            "px-8 py-3 rounded-lg font-bold text-lg transition-all flex items-center gap-2",
                                            isTypingCompleted
                                                ? "bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25"
                                                : "bg-gray-800 text-gray-500 cursor-not-allowed"
                                        )}
                                    >
                                        코드 실행 (Run) ▶
                                    </button>
                                ) : (
                                    <div className="w-full bg-black rounded-lg p-6 font-mono text-sm border border-gray-800 shadow-2xl">
                                        <div className="flex justify-between items-center mb-2 border-b border-gray-800 pb-2">
                                            <span className="text-gray-400">실행 결과 (Output)</span>
                                        </div>

                                        {levelData.id.startsWith('html') ? (
                                            <div className="w-full h-64 bg-white rounded-lg overflow-hidden">
                                                <iframe
                                                    title="HTML Preview"
                                                    srcDoc={levelData.missionCode}
                                                    className="w-full h-full border-none"
                                                    sandbox="allow-scripts"
                                                />
                                            </div>
                                        ) : (
                                            <>
                                                {output.map((line, i) => (
                                                    <div key={i} className="text-gray-100">{line}</div>
                                                ))}
                                                {error && <div className="text-red-400 whitespace-pre-wrap mt-2">{error}</div>}
                                            </>
                                        )}

                                        <div className="mt-4 pt-4 border-t border-gray-800 flex justify-center">
                                            <button
                                                onClick={() => setCurrentStep('quiz')}
                                                className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white font-bold text-sm transition-colors"
                                            >
                                                퀴즈 풀러 가기 &rarr;
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {/* Step 3: Quiz */}
                    {currentStep === 'quiz' && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            key="quiz"
                            className="w-full flex flex-col items-center gap-8"
                        >
                            <h2 className="text-3xl font-bold mb-4">이해 확인 퀴즈</h2>
                            <p className="text-gray-400 text-sm mb-4">
                                ⚠️ 퀴즈를 틀리면 개념 단계로 돌아갑니다!
                            </p>
                            {levelData.quizzes.map((quiz) => (
                                <Quiz
                                    key={quiz.id}
                                    quiz={quiz}
                                    onCorrect={() => handleQuizCorrect(true)}
                                    onWrong={() => handleQuizCorrect(false)}
                                />
                            ))}

                            {completedQuizCount >= levelData.quizzes.length && (
                                <div className="fixed bottom-10 left-0 right-0 flex justify-center animate-bounce">
                                    <button
                                        onClick={() => setCurrentStep('playground')}
                                        className="px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-full font-bold text-xl shadow-2xl shadow-purple-500/40 transition-all border-2 border-purple-400"
                                    >
                                        놀이터(Playground) 입장 &rarr;
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* Step 4: Playground */}
                    {currentStep === 'playground' && (
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            key="playground"
                            className="w-full flex flex-col items-center gap-8"
                        >
                            <div className="text-center space-y-2">
                                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                                    코드 놀이터
                                </h2>
                                <p className="text-gray-400">배운 코드를 마음껏 수정하고 실험해보세요!</p>
                                <p className="text-green-400 font-bold">✓ 레벨 완료!</p>
                            </div>

                            <Playground
                                initialCode={levelData.missionCode}
                                language={levelData.id.startsWith('html') ? 'html' : 'python'}
                            />

                            {nextLevel ? (
                                <Link
                                    to={`/practice/${nextLevel.id}`}
                                    className="mt-8 px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-all"
                                >
                                    다음 레벨로 이동 ({nextLevel.title}) &rarr;
                                </Link>
                            ) : (
                                <div className="mt-8 text-2xl font-bold text-green-400">
                                    모든 레벨을 완료했습니다! 🎉
                                </div>
                            )}

                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};
