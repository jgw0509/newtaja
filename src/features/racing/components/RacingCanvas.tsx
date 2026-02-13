import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Ghost, Shield } from 'lucide-react';
import { usePetSystem } from '../../pet';
import type { PetType } from '../../pet';
import { useAchievements } from '../../gamification/hooks/useAchievements';

// 레이싱용 예문 데이터
const RACING_TEXTS = [
    "The quick brown fox jumps over the lazy dog.",
    "console.log('Hello World');",
    "def factorial(n): return n * factorial(n-1) if n > 1 else 1",
    "import React, { useState } from 'react';",
    "const [count, setCount] = useState(0);",
    "for (let i = 0; i < 10; i++) { console.log(i); }",
    "if __name__ == '__main__': main()",
    "<!DOCTYPE html><html lang='en'><body></body></html>",
    "background-color: #ffffff; color: #000000;",
    "SELECT * FROM users WHERE id = 1;",
];

type Difficulty = 'easy' | 'normal' | 'hard' | 'self';

interface RacingCanvasProps {
    petType: PetType;
    onExit: () => void;
}

export const RacingCanvas = ({ petType, onExit }: RacingCanvasProps) => {
    const { pet } = usePetSystem(petType);
    const { achievements, updateStats } = useAchievements();

    const [gameState, setGameState] = useState<'ready' | 'countdown' | 'racing' | 'finished'>('ready');
    const [difficulty, setDifficulty] = useState<Difficulty>('normal');
    const [countdown, setCountdown] = useState(3);
    const [targetText, setTargetText] = useState("");
    const [inputText, setInputText] = useState("");

    // Progress (0-100)
    const [playerProgress, setPlayerProgress] = useState(0);
    const [rivalProgress, setRivalProgress] = useState(0);

    // Stats
    const [startTime, setStartTime] = useState(0);
    const [wpm, setWpm] = useState(0);
    const [winner, setWinner] = useState<'player' | 'rival' | null>(null);
    const [rivalFinished, setRivalFinished] = useState(false);

    // Rival settings
    const rivalSpeedRef = useRef(350); // CPM
    const rivalIntervalRef = useRef<number | null>(null);

    const getDifficultyInfo = (d: Difficulty) => {
        switch (d) {
            case 'easy': return { label: '쉬움', speed: 200, color: 'text-green-400', icon: <Shield size={18} /> };
            case 'normal': return { label: '보통', speed: 350, color: 'text-blue-400', icon: <Zap size={18} /> };
            case 'hard': return { label: '어려움', speed: 550, color: 'text-red-400', icon: <Trophy size={18} /> };
            case 'self': return { label: '나와의 싸움', speed: Math.max(achievements.stats.bestWpm * 5, 100), color: 'text-purple-400', icon: <Ghost size={18} /> };
        }
    };

    // Start Race
    const startCountdown = () => {
        const info = getDifficultyInfo(difficulty);
        rivalSpeedRef.current = info.speed;

        setGameState('countdown');
        setTargetText(RACING_TEXTS[Math.floor(Math.random() * RACING_TEXTS.length)]);
        setInputText("");
        setPlayerProgress(0);
        setRivalProgress(0);
        setWinner(null);
        setRivalFinished(false);
        setCountdown(3);
    };

    // Countdown Logic
    useEffect(() => {
        if (gameState === 'countdown') {
            if (countdown > 0) {
                const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
                return () => clearTimeout(timer);
            } else {
                setGameState('racing');
                setStartTime(Date.now());
            }
        }
    }, [gameState, countdown]);

    // Rival AI Logic
    useEffect(() => {
        if (gameState === 'racing') {
            const updateInterval = 100;
            const step = (rivalSpeedRef.current / 60 / 1000) * updateInterval;

            rivalIntervalRef.current = window.setInterval(() => {
                setRivalProgress(prev => {
                    const next = prev + (step / targetText.length) * 100;
                    if (next >= 100) {
                        setRivalFinished(true);
                        return 100;
                    }
                    return next;
                });
            }, updateInterval);

            return () => {
                if (rivalIntervalRef.current) clearInterval(rivalIntervalRef.current);
            };
        }
    }, [gameState, targetText.length]);

    // Typing Handler
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (gameState !== 'racing') return;

        const val = e.target.value;
        setInputText(val);

        if (targetText.startsWith(val)) {
            const currentProgress = (val.length / targetText.length) * 100;
            setPlayerProgress(currentProgress);

            const timeElapsed = (Date.now() - startTime) / 1000 / 60;
            const words = val.length / 5;
            setWpm(Math.round(words / timeElapsed) || 0);

            if (val === targetText) {
                const isPlayerWinner = !rivalFinished;
                setWinner(isPlayerWinner ? 'player' : 'rival');
                setGameState('finished');

                // Update Personal Best if higher
                if (wpm > achievements.stats.bestWpm) {
                    updateStats({ bestWpm: wpm });
                }
            }
        }
    };

    return (
        <div className="w-full h-full bg-gray-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                <div className="absolute -top-1/2 -left-1/4 w-full h-full bg-blue-900/30 blur-[120px] rounded-full" />
                <div className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-purple-900/30 blur-[120px] rounded-full" />
            </div>

            {/* Back Button */}
            <button onClick={onExit} className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 z-20 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gray-900/80 border border-gray-800 flex items-center justify-center hover:bg-gray-800">←</div>
                <span className="font-bold">나가기</span>
            </button>

            {/* Race Track */}
            {(gameState === 'racing' || gameState === 'finished' || gameState === 'countdown') && (
                <div className="w-full max-w-4xl bg-gray-900/80 backdrop-blur-md rounded-3xl p-8 mb-12 border border-white/10 shadow-2xl relative z-10">
                    {/* Finish Line Indicator */}
                    <div className="absolute top-4 bottom-4 right-16 w-1 border-r-4 border-dashed border-white/20" />

                    {/* Player Track */}
                    <div className="mb-12 relative">
                        <div className="flex justify-between items-end mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50">
                                    <img src={petType === 'html' ? `/pets/html/${pet.stage}.png` : `/pets/jujak/${pet.stage}.png`} className="w-6 h-6 object-contain" />
                                </div>
                                <span className="text-cyan-400 font-bold text-lg">나 (YOU)</span>
                            </div>
                            <span className="text-2xl font-black text-cyan-300 italic">{Math.round(playerProgress)}%</span>
                        </div>
                        <div className="h-4 bg-gray-800 rounded-full w-full relative">
                            <motion.div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                                animate={{ width: `${playerProgress}%` }}
                            />
                        </div>
                    </div>

                    {/* Rival Track */}
                    <div className="relative">
                        <div className="flex justify-between items-end mb-3">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border border-white/10 bg-gray-800`}>
                                    {getDifficultyInfo(difficulty).icon}
                                </div>
                                <span className={`${getDifficultyInfo(difficulty).color} font-bold text-lg`}>
                                    라이벌 ({getDifficultyInfo(difficulty).label})
                                </span>
                            </div>
                            <span className="text-2xl font-black text-gray-500 italic">{Math.round(rivalProgress)}%</span>
                        </div>
                        <div className="h-4 bg-gray-800 rounded-full w-full relative">
                            <motion.div
                                className={`absolute top-0 left-0 h-full rounded-full opacity-60 ${difficulty === 'easy' ? 'bg-green-500' : difficulty === 'normal' ? 'bg-blue-500' : difficulty === 'hard' ? 'bg-red-500' : 'bg-purple-500'}`}
                                animate={{ width: `${rivalProgress}%` }}
                            />
                        </div>
                        {rivalFinished && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="absolute -right-4 top-1/2 -translate-y-1/2 text-xs bg-red-600 text-white px-3 py-1 rounded-full font-bold shadow-lg"
                            >
                                GOAL!
                            </motion.div>
                        )}
                    </div>
                </div>
            )}

            {/* Game Area */}
            <div className="w-full max-w-3xl text-center z-10">
                {gameState === 'ready' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gray-900/50 backdrop-blur-xl border border-white/10 p-12 rounded-[40px] shadow-3xl"
                    >
                        <h1 className="text-5xl font-black text-white mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                            타자 레이싱
                        </h1>
                        <p className="text-gray-400 mb-10 text-lg">상대보다 먼저 도착지점에 도달하세요!</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                            {(['easy', 'normal', 'hard', 'self'] as Difficulty[]).map((d) => {
                                const info = getDifficultyInfo(d);
                                const isSelected = difficulty === d;
                                return (
                                    <button
                                        key={d}
                                        onClick={() => setDifficulty(d)}
                                        className={`
                                            flex flex-col items-center gap-3 p-6 rounded-3xl border-2 transition-all group
                                            ${isSelected
                                                ? 'bg-white/10 border-cyan-500 shadow-lg shadow-cyan-500/20'
                                                : 'bg-gray-950/50 border-white/5 hover:border-white/20 hover:bg-white/5'}
                                        `}
                                    >
                                        <div className={`p-3 rounded-2xl ${isSelected ? 'bg-cyan-500 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white'}`}>
                                            {info.icon}
                                        </div>
                                        <span className={`font-bold ${isSelected ? 'text-white' : 'text-gray-500'}`}>{info.label}</span>
                                        {d === 'self' && (
                                            <span className="text-[10px] text-purple-400 font-mono">PB: {achievements.stats.bestWpm} WPM</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={startCountdown}
                            className="w-full py-6 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl font-black text-2xl text-white shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                        >
                            레이스 시작
                        </button>
                    </motion.div>
                )}

                {gameState === 'countdown' && (
                    <motion.div
                        key={countdown}
                        initial={{ scale: 0.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative"
                    >
                        <div className="text-[180px] font-black text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.3)] leading-none italic">
                            {countdown === 0 ? "GO!" : countdown}
                        </div>
                    </motion.div>
                )}

                {gameState === 'racing' && (
                    <div className="space-y-8">
                        <div className="text-3xl font-mono text-white bg-black/40 backdrop-blur-md p-10 rounded-[32px] border border-white/10 shadow-inner leading-relaxed text-left min-h-[150px] flex items-center justify-center">
                            <div className="max-w-xl">
                                {targetText.split('').map((char, idx) => {
                                    let color = "text-gray-600";
                                    let decoration = "";
                                    if (idx < inputText.length) {
                                        const isCorrect = inputText[idx] === char;
                                        color = isCorrect ? "text-green-400" : "text-red-500";
                                        decoration = isCorrect ? "drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" : "bg-red-500/20 rounded";
                                    } else if (idx === inputText.length) {
                                        decoration = "border-b-2 border-cyan-400 animate-pulse";
                                        color = "text-white";
                                    }
                                    return <span key={idx} className={`${color} ${decoration} transition-all duration-75`}>{char}</span>
                                })}
                            </div>
                        </div>

                        <div className="relative max-w-xl mx-auto">
                            <input
                                autoFocus
                                type="text"
                                value={inputText}
                                onChange={handleInput}
                                className="w-full bg-gray-900/80 text-white text-2xl font-mono p-6 rounded-2xl border-2 border-cyan-500/30 focus:border-cyan-400 focus:outline-none text-center shadow-2xl transition-all"
                                placeholder="정확하고 빠르게 입력하세요!"
                            />
                            <div className="mt-4 flex justify-center gap-8">
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500 text-sm uppercase tracking-widest font-bold">Current Speed</span>
                                    <span className="text-cyan-400 font-black text-2xl italic">{wpm} WPM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {gameState === 'finished' && (
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gray-900/80 backdrop-blur-2xl border border-white/10 p-12 rounded-[48px] shadow-3xl text-center"
                    >
                        <div className="relative mb-8 inline-block">
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="text-9xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                            >
                                {winner === 'player' ? '🏆' : '💨'}
                            </motion.div>
                            {winner === 'player' && (
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ repeat: Infinity }}
                                    className="absolute -top-4 -right-4 bg-yellow-500 text-black font-black px-4 py-1 rounded-full text-sm"
                                >
                                    WINNER
                                </motion.div>
                            )}
                        </div>

                        <h2 className={`text-5xl font-black mb-4 tracking-tight ${winner === 'player' ? 'text-yellow-400' : 'text-gray-400'}`}>
                            {winner === 'player' ? '레이스 승리!' : '라이벌의 승리...'}
                        </h2>

                        <div className="grid grid-cols-2 gap-6 mb-10 max-w-md mx-auto">
                            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                                <div className="text-xs text-gray-500 font-bold uppercase mb-1">나의 최고 속도</div>
                                <div className="text-3xl font-black text-white italic">{wpm} WPM</div>
                            </div>
                            <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                                <div className="text-xs text-gray-500 font-bold uppercase mb-1">상대 속도</div>
                                <div className="text-3xl font-black text-gray-400 italic">
                                    {Math.round(rivalSpeedRef.current / 5)} WPM
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 max-w-sm mx-auto">
                            <button
                                onClick={startCountdown}
                                className="flex-1 py-5 bg-white text-black rounded-2xl font-black text-xl hover:bg-gray-200 transition-colors shadow-xl"
                            >
                                다시 하기
                            </button>
                            <button
                                onClick={onExit}
                                className="flex-1 py-5 bg-gray-800 text-white rounded-2xl font-black text-xl hover:bg-gray-700 transition-colors"
                            >
                                나가기
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
