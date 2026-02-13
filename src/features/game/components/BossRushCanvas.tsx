import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BOSSES } from '../data/bosses';
import { Shield, Zap, ArrowLeft, Trophy } from 'lucide-react';

interface BossRushCanvasProps {
    petLevel: number;
    onExit: () => void;
}

export const BossRushCanvas = ({ petLevel, onExit }: BossRushCanvasProps) => {
    const [currentBossIndex, setCurrentBossIndex] = useState(0);
    const [maxHp, setMaxHp] = useState(BOSSES[0].maxHp);
    const [bossHp, setBossHp] = useState(BOSSES[0].hp);
    const [shieldActive, setShieldActive] = useState(true);
    const [gameStatus, setGameStatus] = useState<'playing' | 'boss_defeated' | 'all_clear' | 'explanation' | 'game_over'>('playing');
    const [typedInput, setTypedInput] = useState('');
    const [timeLeft, setTimeLeft] = useState(60);
    const [triggeredThresholds, setTriggeredThresholds] = useState<number[]>([]);
    const [currentCoreIndex, setCurrentCoreIndex] = useState(0);

    // Match indicator state
    const [isMatching, setIsMatching] = useState(false);

    const currentBoss = BOSSES[currentBossIndex];
    const [spawnedWords, setSpawnedWords] = useState<{ id: string; text: string; x: number; y: number }[]>([]);

    const inputRef = useRef<HTMLInputElement>(null);
    const timerRef = useRef<number | null>(null);

    // Difficulty Scaling and Initialization
    useEffect(() => {
        const baseBoss = BOSSES[currentBossIndex];
        const scaling = 1 + (currentBossIndex * 0.2); // 20% more HP per boss
        const scaledMaxHp = Math.floor(baseBoss.maxHp * scaling);
        setMaxHp(scaledMaxHp);
        setBossHp(scaledMaxHp);
        setTimeLeft(60);
        setTriggeredThresholds([]);
        setCurrentCoreIndex(0);
        setShieldActive(true);
        setSpawnedWords([]);
        setGameStatus('playing');
    }, [currentBossIndex]);

    // Timer Logic
    useEffect(() => {
        if (gameStatus === 'playing') {
            timerRef.current = window.setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        setGameStatus('game_over');
                        if (timerRef.current) clearInterval(timerRef.current);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }
        return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }, [gameStatus]);

    // Initial focus
    useEffect(() => {
        if (inputRef.current) inputRef.current.focus();
    }, [currentBossIndex, gameStatus]);

    // Update match indicator
    useEffect(() => {
        const input = typedInput.trim().toLowerCase();
        if (!input) {
            setIsMatching(false);
            return;
        }

        if (shieldActive) {
            const hasMatch = spawnedWords.some(w => w.text.toLowerCase().startsWith(input));
            setIsMatching(hasMatch);
        } else {
            const coreText = currentBoss.coreSentences[currentCoreIndex].text;
            const hasMatch = coreText.toLowerCase().startsWith(input);
            setIsMatching(hasMatch);
        }
    }, [typedInput, spawnedWords, shieldActive, currentBoss.coreSentences, currentCoreIndex]);

    // Spawn shield words
    useEffect(() => {
        if (gameStatus !== 'playing' || !shieldActive) return;

        const interval = setInterval(() => {
            if (spawnedWords.length < 5) {
                const newWord = {
                    id: Math.random().toString(36),
                    text: currentBoss.phaseWords[Math.floor(Math.random() * currentBoss.phaseWords.length)],
                    x: Math.random() * 60 + 20, // 20% to 80%
                    y: Math.random() * 40 + 40, // 40% to 80%
                };
                setSpawnedWords(prev => [...prev, newWord]);
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [gameStatus, shieldActive, currentBossIndex, spawnedWords.length, currentBoss.phaseWords]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const value = typedInput.trim();
            if (!value) return;

            if (shieldActive) {
                const matchedIndex = spawnedWords.findIndex(w => w.text.toLowerCase() === value.toLowerCase());
                if (matchedIndex !== -1) {
                    setSpawnedWords(prev => prev.filter((_, i) => i !== matchedIndex));
                    const damage = 10 + petLevel; // Shield word damage
                    setTypedInput('');

                    setBossHp(prev => {
                        const next = prev - damage;
                        checkThresholds(next);
                        return Math.max(0, next);
                    });
                }
            } else {
                // Check core word
                const currentCore = currentBoss.coreSentences[currentCoreIndex];
                if (value === currentCore.text) {
                    const damage = 50 + (petLevel * 2); // Core word major damage
                    setBossHp(prev => {
                        const next = prev - damage;
                        setGameStatus('explanation'); // Always show explanation
                        return Math.max(0, next);
                    });
                    setTypedInput('');
                }
            }
        }
    };

    const checkThresholds = (currentHp: number) => {
        const percentages = [0.75, 0.5, 0.25];
        percentages.forEach((p, idx) => {
            if (currentHp <= maxHp * p && !triggeredThresholds.includes(p)) {
                setTriggeredThresholds(prev => [...prev, p]);
                setCurrentCoreIndex(idx); // Set specific sentence index
                setShieldActive(false); // Trigger core shot
            }
        });
        if (currentHp <= 0) setGameStatus('explanation');
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTypedInput(e.target.value);
    };

    const handleExplanationClose = () => {
        if (bossHp <= 0) {
            if (currentBossIndex < BOSSES.length - 1) {
                setGameStatus('boss_defeated');
            } else {
                setGameStatus('all_clear');
            }
        } else {
            setShieldActive(true);
            setGameStatus('playing');
        }
    };

    const nextBoss = () => {
        setCurrentBossIndex(prev => prev + 1);
    };

    const getMatchingPrefixLength = (target: string, input: string) => {
        if (!input) return 0;
        let i = 0;
        const lowTarget = target.toLowerCase();
        const lowInput = input.trim().toLowerCase();
        while (i < lowInput.length && i < lowTarget.length && lowInput[i] === lowTarget[i]) {
            i++;
        }
        return i;
    };

    return (
        <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-8 text-white font-sans overflow-hidden">
            {/* HUD */}
            <div className="absolute top-8 left-8 right-8 flex items-center justify-between">
                <div className="flex items-center gap-12">
                    <button onClick={onExit} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ArrowLeft size={24} />
                    </button>
                    <div className="flex flex-col">
                        <span className="text-xs font-black text-gray-500 uppercase tracking-widest">현재 보스</span>
                        <span className="text-2xl font-black italic">{currentBossIndex + 1} / {BOSSES.length}</span>
                    </div>
                    <div className="flex flex-col border-l border-white/10 pl-12">
                        <span className="text-xs font-black text-orange-500 uppercase tracking-widest">펫 보너스</span>
                        <span className="text-2xl font-black italic text-orange-400">Lv.{petLevel} (+{(petLevel)})</span>
                    </div>
                </div>

                {/* Timer Area */}
                <div className="flex flex-col items-end">
                    <span className="text-xs font-black text-red-500 uppercase tracking-widest mb-1">남은 시간</span>
                    <div className="flex items-center gap-4">
                        <div className="w-64 h-3 bg-red-950/50 rounded-full overflow-hidden border border-red-500/20">
                            <motion.div
                                animate={{ width: `${(timeLeft / 60) * 100}%` }}
                                className={`h-full ${timeLeft < 15 ? 'bg-red-500 animate-pulse' : 'bg-red-600'}`}
                            />
                        </div>
                        <span className={`text-3xl font-black italic font-mono ${timeLeft < 15 ? 'text-red-500' : 'text-white'}`}>
                            {timeLeft}s
                        </span>
                    </div>
                </div>
            </div>

            {/* Boss Area */}
            <div className="w-full max-w-4xl flex flex-col items-center mb-12">
                <motion.div
                    key={currentBoss.id}
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="relative mb-8"
                >
                    <div className={`absolute inset-0 bg-gradient-to-t ${currentBoss.color} opacity-20 blur-3xl rounded-full`} />
                    <motion.div
                        animate={{ y: [0, -10, 0], scale: shieldActive ? 1 : 1.1 }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="relative z-10 text-9xl"
                    >
                        {shieldActive ? '👾' : '👹'}
                    </motion.div>
                </motion.div>

                <div className="w-full max-w-2xl bg-gray-900/50 backdrop-blur-md rounded-3xl p-6 border-2 border-white/5 shadow-2xl">
                    <div className="flex justify-between items-end mb-4">
                        <div className="text-left">
                            <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-1">{currentBoss.title}</h2>
                            <p className="text-gray-500 font-bold">{currentBoss.name}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-3xl font-black italic">{bossHp}</span>
                            <span className="text-gray-600 ml-1">/ {maxHp} HP</span>
                        </div>
                    </div>
                    {/* HP Bar */}
                    <div className="w-full h-4 bg-black/50 rounded-full overflow-hidden border border-white/10 relative">
                        {/* Threshold Markers */}
                        {[0.75, 0.5, 0.25].map(p => (
                            <div
                                key={p}
                                className="absolute top-0 bottom-0 w-1 bg-white/30 z-20"
                                style={{ left: `${p * 100}%` }}
                            >
                                <div className="absolute -top-1 -translate-x-1/2 w-3 h-3 bg-white/50 rounded-full blur-[2px]" />
                                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-white/40">{Math.round(p * 100)}%</span>
                            </div>
                        ))}
                        <motion.div
                            animate={{ width: `${(bossHp / maxHp) * 100}%` }}
                            className={`h-full bg-gradient-to-r ${currentBoss.color} relative z-10`}
                        />
                    </div>
                </div>
            </div>

            {/* Battle Field */}
            <div className="flex-1 w-full max-w-6xl relative mb-8">
                {/* Shield Overlay */}
                <AnimatePresence>
                    {shieldActive && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-x-0 top-0 flex flex-col items-center z-20"
                        >
                            <div className="flex items-center gap-2 mb-4 bg-blue-500/20 px-6 py-2 rounded-full border border-blue-500/50 backdrop-blur-md">
                                <Shield className="text-blue-400 animate-pulse" size={20} />
                                <span className="font-black text-blue-400">보호막 활성화: 단어를 제거하여 치명타 기회를 만드세요!</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Floating Words (Shield) */}
                <AnimatePresence>
                    {shieldActive && spawnedWords.map((word) => (
                        <motion.div
                            key={word.id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 2, opacity: 0 }}
                            className="absolute bg-slate-900/90 border border-slate-700 px-4 py-2 rounded-2xl font-mono text-xl pointer-events-none overflow-hidden shadow-2xl backdrop-blur-sm"
                            style={{ left: `${word.x}%`, top: `${word.y}%` }}
                        >
                            <div className="relative inline-block font-mono text-xl">
                                <span className="text-white/20">{word.text}</span>
                                <div className="absolute inset-x-0 top-0 text-white font-mono text-left whitespace-nowrap">
                                    {getMatchingPrefixLength(word.text, typedInput) > 0 && (
                                        <span className="text-yellow-400 border-b-2 border-yellow-400/50">
                                            {word.text.substring(0, getMatchingPrefixLength(word.text, typedInput))}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Target Word (When shield is down) */}
                {!shieldActive && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute inset-0 flex flex-col items-center justify-center z-30"
                    >
                        <div className="bg-slate-900 border-4 border-orange-500 p-10 rounded-[48px] shadow-[0_0_80px_rgba(249,115,22,0.3)]">
                            <div className="flex items-center gap-2 mb-6 justify-center">
                                <Zap className="text-orange-500 fill-orange-500" size={32} />
                                <span className="font-black text-orange-400 tracking-widest uppercase text-xl">치명타 기회!</span>
                            </div>
                            <div className="relative inline-block text-5xl font-mono font-black italic">
                                <span className="text-white/10">{currentBoss.coreSentences[currentCoreIndex].text}</span>
                                {/* Partial Match Overlay for Core Word */}
                                <div className="absolute inset-x-0 top-0 text-white text-left whitespace-nowrap overflow-hidden">
                                    {getMatchingPrefixLength(currentBoss.coreSentences[currentCoreIndex].text, typedInput) > 0 && (
                                        <span className="text-orange-400 drop-shadow-[0_0_10px_rgba(251,146,60,0.5)]">
                                            {currentBoss.coreSentences[currentCoreIndex].text.substring(0, getMatchingPrefixLength(currentBoss.coreSentences[currentCoreIndex].text, typedInput))}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Input Area */}
            <div className="w-full max-w-xl relative">
                <input
                    ref={inputRef}
                    type="text"
                    value={typedInput}
                    onChange={handleInput}
                    onKeyDown={handleKeyDown}
                    autoFocus
                    className="w-full bg-white/5 border-2 border-white/10 rounded-2xl px-8 py-6 text-3xl font-mono font-bold text-center outline-none focus:border-white/30 transition-all backdrop-blur-lg"
                    placeholder={shieldActive ? "단어를 입력하여 보호막 제거..." : "강력한 한 방!"}
                />

                {/* Match Indicator */}
                <AnimatePresence>
                    {typedInput.trim() && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/50 backdrop-blur-md px-4 py-1 rounded-full border border-white/10"
                        >
                            {isMatching ? (
                                <span className="text-green-400 font-bold flex items-center gap-1">
                                    <span className="text-lg">✓</span> 일치함
                                </span>
                            ) : (
                                <span className="text-red-400 font-bold flex items-center gap-1">
                                    <span className="text-lg">✗</span> 일치하지 않음
                                </span>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Overlays */}
            <AnimatePresence>
                {gameStatus === 'explanation' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/95 z-[60] flex flex-col items-center justify-center p-12"
                    >
                        <div className="max-w-2xl bg-gray-900 border-2 border-orange-500/50 rounded-[48px] p-12 text-center shadow-[0_0_100px_rgba(249,115,22,0.2)]">
                            <div className="text-orange-500 mb-6 flex justify-center">
                                <Zap size={64} className="fill-orange-500" />
                            </div>
                            <h2 className="text-4xl font-black italic text-white mb-8 uppercase tracking-tighter">코드 지식 분석</h2>
                            <div className="bg-black/50 rounded-2xl p-6 mb-8 text-2xl font-mono text-orange-400 border border-white/5">
                                {currentBoss.coreSentences[currentCoreIndex].text}
                            </div>
                            <p className="text-gray-300 text-xl leading-relaxed mb-12">
                                {currentBoss.coreSentences[currentCoreIndex].explanation}
                            </p>
                            <button
                                onClick={handleExplanationClose}
                                className="bg-orange-500 hover:bg-orange-400 text-black font-black px-12 py-5 rounded-3xl text-2xl transition-all shadow-2xl active:scale-95"
                            >
                                계속하기
                            </button>
                        </div>
                    </motion.div>
                )}

                {gameStatus === 'boss_defeated' && (
                    <motion.div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-12 text-center">
                        <motion.div
                            animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="text-8xl mb-8"
                        >
                            💥
                        </motion.div>
                        <h2 className="text-6xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 mb-4 uppercase">보스 처치 완료!</h2>
                        <p className="text-gray-400 text-xl mb-12">에러를 성공적으로 분석하고 제거했습니다.</p>
                        <button
                            onClick={nextBoss}
                            className="bg-white text-black font-black px-12 py-5 rounded-3xl text-2xl hover:scale-110 active:scale-95 transition-all shadow-2xl"
                        >
                            다음 단계로 진행
                        </button>
                    </motion.div>
                )}

                {gameStatus === 'all_clear' && (
                    <motion.div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-12 text-center">
                        <Trophy className="text-yellow-400 mb-8" size={120} />
                        <h2 className="text-7xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600 mb-4">시스템 분석 완료!</h2>
                        <p className="text-gray-400 text-xl mb-12">모든 위협을 제거했습니다. 당신은 진정한 코드 마스터입니다!</p>
                        <button
                            onClick={onExit}
                            className="bg-gradient-to-r from-yellow-500 to-orange-600 text-black font-black px-12 py-5 rounded-3xl text-2xl hover:scale-110 active:scale-95 transition-all shadow-2xl"
                        >
                            로비로 돌아가기
                        </button>
                    </motion.div>
                )}

                {gameStatus === 'game_over' && (
                    <motion.div className="absolute inset-0 bg-red-950/95 z-50 flex flex-col items-center justify-center p-12 text-center">
                        <div className="text-8xl mb-8">⌛</div>
                        <h2 className="text-7xl font-black italic text-white mb-4 uppercase tracking-tighter">시간 종료!</h2>
                        <p className="text-red-400 text-xl font-bold mb-12">보스가 시스템을 완전히 장악했습니다. 분석 실패.</p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    setGameStatus('playing');
                                    setTimeLeft(60);
                                    setBossHp(maxHp);
                                    setTriggeredThresholds([]);
                                    setShieldActive(true);
                                }}
                                className="bg-white text-black font-black px-12 py-5 rounded-3xl text-2xl hover:scale-110 active:scale-95 transition-all shadow-2xl"
                            >
                                다시 시도
                            </button>
                            <button
                                onClick={onExit}
                                className="bg-red-600 text-white font-black px-12 py-5 rounded-3xl text-2xl hover:scale-110 active:scale-95 transition-all shadow-2xl"
                            >
                                나가기
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
