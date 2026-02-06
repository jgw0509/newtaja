import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';
import { usePetSystem } from '../../pet';
import type { PetType } from '../../pet';

// 레이싱용 예문 데이터 directly included for MVP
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

interface RacingCanvasProps {
    petType: PetType;
    onExit: () => void;
}

export const RacingCanvas = ({ petType, onExit }: RacingCanvasProps) => {
    const { pet } = usePetSystem(petType);

    const [gameState, setGameState] = useState<'ready' | 'countdown' | 'racing' | 'finished'>('ready');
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
    const rivalSpeedRef = useRef(300); // characters per minute (approx 60 WPM)
    const rivalIntervalRef = useRef<number | null>(null);

    // Start Race
    const startCountdown = () => {
        setGameState('countdown');
        setTargetText(RACING_TEXTS[Math.floor(Math.random() * RACING_TEXTS.length)]);
        setInputText("");
        setPlayerProgress(0);
        setRivalProgress(0);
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
            const updateInterval = 100; // update every 100ms
            const step = (rivalSpeedRef.current / 60 / 1000) * updateInterval; // progress per step (chars)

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

        // Check Correctness so far
        if (targetText.startsWith(val)) {
            const currentProgress = (val.length / targetText.length) * 100;
            setPlayerProgress(currentProgress);

            // Calculate WPM
            const timeElapsed = (Date.now() - startTime) / 1000 / 60; // minutes
            const words = val.length / 5;
            setWpm(Math.round(words / timeElapsed) || 0);

            // Finish Check
            if (val === targetText) {
                setWinner(rivalFinished ? 'rival' : 'player');
                setGameState('finished');
            }
        } else {
            // Wrong input visual feedback? (State processing if needed)
        }
    };

    return (
        <div className="w-full h-full bg-gray-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">
            {/* Back Button */}
            <button onClick={onExit} className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 z-20">
                ← 나가기
            </button>

            {/* Race Track */}
            <div className="w-full max-w-4xl bg-gray-900 rounded-3xl p-8 mb-12 border border-gray-800 shadow-2xl relative">
                {/* Finish Line */}
                <div className="absolute top-4 bottom-4 right-16 w-1 bg-white/20 border-r-2 border-dashed border-white/40" />
                <div className="absolute top-4 bottom-4 right-16 translate-x-1/2 text-xs text-gray-500 vertical-text">FINISH</div>

                {/* Player Track */}
                <div className="mb-8 relative">
                    <div className="flex items-center gap-4 mb-2">
                        <span className="text-cyan-400 font-bold">ME</span>
                        <span className="text-xs text-gray-500">{Math.round(playerProgress)}%</span>
                    </div>
                    <div className="h-4 bg-gray-800 rounded-full w-full relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 h-full bg-cyan-500"
                            style={{ width: `${playerProgress}%` }}
                        />
                    </div>
                    {/* Character Avatar */}
                    <motion.div
                        className="absolute top-8 -translate-y-1/2 w-12 h-12"
                        animate={{ left: `min(calc(${playerProgress}% - 24px), calc(100% - 48px))` }}
                    >
                        <img
                            src={petType === 'html' ? `/pets/html/${pet.stage}.png` : `/pets/jujak/${pet.stage}.png`}
                            alt="My Pet"
                            className="w-full h-full object-contain"
                        />
                    </motion.div>
                </div>

                {/* Rival Track */}
                <div className="relative">
                    <div className="flex items-center gap-4 mb-2">
                        <span className="text-red-400 font-bold">RIVAL</span>
                        <span className="text-xs text-gray-500">{Math.round(rivalProgress)}%</span>
                        {rivalFinished && <span className="ml-2 text-xs bg-red-600 text-white px-2 py-0.5 rounded-full animate-pulse">FINISH!</span>}
                    </div>
                    <div className="h-4 bg-gray-800 rounded-full w-full relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 h-full bg-red-500"
                            style={{ width: `${rivalProgress}%` }}
                        />
                    </div>
                    {/* Rival Avatar (Ghost/Robot) */}
                    <motion.div
                        className="absolute top-8 -translate-y-1/2 w-12 h-12 grayscale opacity-70"
                        animate={{ left: `min(calc(${rivalProgress}% - 24px), calc(100% - 48px))` }}
                    >
                        <img
                            src={petType === 'html' ? `/pets/html/master.png` : `/pets/jujak/master.png`} // Same species but master form as rival? or just generic
                            alt="Rival"
                            className="w-full h-full object-contain"
                        />
                    </motion.div>
                </div>
            </div>

            {/* Game Area */}
            <div className="w-full max-w-2xl text-center z-10">
                {gameState === 'ready' && (
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-white mb-4">타자 레이싱</h1>
                        <p className="text-gray-400 mb-8">라이벌보다 빠르게 문장을 완성하세요!</p>
                        <button
                            onClick={startCountdown}
                            className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-bold text-xl text-white shadow-lg hover:scale-105 transition-transform"
                        >
                            레이싱 시작
                        </button>
                    </div>
                )}

                {gameState === 'countdown' && (
                    <motion.div
                        key={countdown}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 1 }}
                        exit={{ scale: 2, opacity: 0 }}
                        className="text-8xl font-black text-white"
                    >
                        {countdown === 0 ? "GO!" : countdown}
                    </motion.div>
                )}

                {gameState === 'racing' && (
                    <div className="space-y-6">
                        <div className="text-2xl font-mono text-gray-300 bg-gray-900/50 p-6 rounded-2xl border border-gray-700 select-none">
                            {targetText.split('').map((char, idx) => {
                                let color = "text-gray-500";
                                if (idx < inputText.length) {
                                    color = inputText[idx] === char ? "text-green-400" : "text-red-500 bg-red-900/20";
                                }
                                return <span key={idx} className={color}>{char}</span>
                            })}
                        </div>

                        <input
                            autoFocus
                            type="text"
                            value={inputText}
                            onChange={handleInput}
                            className="w-full bg-gray-800 text-white text-xl font-mono p-4 rounded-xl border-2 border-cyan-500/50 focus:border-cyan-400 focus:outline-none text-center"
                            placeholder="위 문장을 입력하세요!"
                        />

                        <div className="text-cyan-300 font-bold text-xl">
                            현재 속도: {wpm} WPM
                        </div>
                    </div>
                )}

                {gameState === 'finished' && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gray-900 border-2 border-gray-700 p-8 rounded-3xl"
                    >
                        <div className="text-6xl mb-4">
                            {winner === 'player' ? '👑' : '😢'}
                        </div>
                        <h2 className={`text-4xl font-bold mb-2 ${winner === 'player' ? 'text-yellow-400' : 'text-gray-400'}`}>
                            {winner === 'player' ? '승리했습니다!' : '아쉽게 졌습니다...'}
                        </h2>
                        <div className="text-gray-400 mb-6">
                            최종 기록: <span className="text-white font-bold">{wpm} WPM</span>
                        </div>
                        <button
                            onClick={startCountdown}
                            className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-xl mx-auto transition-colors text-white font-bold"
                        >
                            <RefreshCcw size={20} /> 다시 하기
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};
