import { useParams, Link } from 'react-router-dom';
import { TypingArea } from '../features/typing/components/TypingArea';
import { usePython } from '../features/runner/hooks/usePython';
import { useState, useEffect } from 'react';
import { cn } from '../utils/cn';
import { LEVELS } from '../data/levels';
import { Quiz } from '../features/curriculum/components/Quiz';
import { Playground } from '../features/playground/components/Playground';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export const Practice = () => {
    const { levelId } = useParams();
    const levelIndex = parseInt(levelId || "0");
    const levelData = LEVELS[levelIndex];

    // Steps: concept -> typing -> run -> quiz -> playground
    const [currentStep, setCurrentStep] = useState<'concept' | 'typing' | 'running' | 'quiz' | 'playground'>('concept');

    const { runCode, output, error, isLoading } = usePython();
    const [isTypingCompleted, setIsTypingCompleted] = useState(false);
    const [correctQuizCount, setCorrectQuizCount] = useState(0);
    const [, setForceUpdate] = useState(0);

    // Reset state when level changes
    useEffect(() => {
        setCurrentStep('concept');
        setIsTypingCompleted(false);
        setCorrectQuizCount(0);
    }, [levelId]);

    if (!levelData) {
        return <div className="text-white text-center p-20">Level not found</div>;
    }

    const handleTypingComplete = () => {
        setIsTypingCompleted(true);
    };

    const handleRun = async () => {
        await runCode(levelData.missionCode);
        // After running, check output? For now just allow proceeding
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans mb-20">
            {/* Header */}
            <header className="flex items-center justify-between p-6 border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-50">
                <Link to="/levels" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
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
                            // Refocus typing area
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
                                    onComplete={() => setIsTypingCompleted(true)}
                                />
                            </div>

                            <button
                                onClick={() => {
                                    setCurrentStep('typing');
                                    setIsTypingCompleted(false); // Reset for next step
                                }}
                                disabled={!isTypingCompleted}
                                className={cn(
                                    "px-8 py-3 rounded-lg font-bold text-lg transition-all flex items-center gap-2",
                                    isTypingCompleted
                                        ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                                        : "bg-gray-800 text-gray-500 cursor-not-allowed"
                                )}
                            >
                                다음 단계로 (Mission) &rarr;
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
                                    onComplete={handleTypingComplete}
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
                                        {output.map((line, i) => (
                                            <div key={i} className="text-gray-100">{line}</div>
                                        ))}
                                        {error && <div className="text-red-400 whitespace-pre-wrap mt-2">{error}</div>}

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
                            {levelData.quizzes.map((quiz) => (
                                <Quiz
                                    key={quiz.id}
                                    quiz={quiz}
                                    onCorrect={() => setCorrectQuizCount(prev => Math.min(prev + 1, levelData.quizzes.length))}
                                />
                            ))}

                            {correctQuizCount >= levelData.quizzes.length && (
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
                            </div>

                            <Playground initialCode={levelData.missionCode} />

                            {levelIndex < LEVELS.length - 1 ? (
                                <Link
                                    to={`/practice/${levelIndex + 1}`}
                                    className="mt-8 px-8 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 hover:text-white transition-all"
                                >
                                    다음 레벨로 이동 &rarr;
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
