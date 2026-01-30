// 게임 오버 화면

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { GameStats } from '../types/game';

interface GameOverProps {
    stats: GameStats;
    onRestart: () => void;
}

export const GameOver = ({ stats, onRestart }: GameOverProps) => {
    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}분 ${secs}초`;
    };

    // 점수에 따른 등급
    const getGrade = (score: number): { grade: string; color: string; emoji: string } => {
        if (score >= 10000) return { grade: 'S+', color: 'text-yellow-400', emoji: '👑' };
        if (score >= 5000) return { grade: 'S', color: 'text-yellow-500', emoji: '⭐' };
        if (score >= 3000) return { grade: 'A', color: 'text-purple-400', emoji: '🏆' };
        if (score >= 1500) return { grade: 'B', color: 'text-blue-400', emoji: '🎯' };
        if (score >= 500) return { grade: 'C', color: 'text-green-400', emoji: '✅' };
        return { grade: 'D', color: 'text-gray-400', emoji: '📝' };
    };

    const gradeInfo = getGrade(stats.finalScore);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-700"
            >
                {/* 헤더 */}
                <div className="text-center mb-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4, type: 'spring' }}
                        className="text-6xl mb-2"
                    >
                        {gradeInfo.emoji}
                    </motion.div>
                    <h2 className="text-3xl font-bold text-white mb-1">GAME OVER</h2>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className={`text-5xl font-bold ${gradeInfo.color}`}
                    >
                        {gradeInfo.grade}
                    </motion.div>
                </div>

                {/* 통계 */}
                <div className="space-y-3 mb-8">
                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-400">최종 점수</span>
                        <span className="text-2xl font-bold text-white">
                            {stats.finalScore.toLocaleString()}
                        </span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-400">최대 콤보</span>
                        <span className="text-xl font-bold text-orange-400">
                            🔥 {stats.maxCombo}
                        </span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-400">처치한 적</span>
                        <span className="text-xl font-bold text-red-400">
                            💀 {stats.enemiesDefeated}
                        </span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-400">생존 시간</span>
                        <span className="text-xl font-bold text-cyan-400">
                            ⏱️ {formatTime(stats.survivalTime)}
                        </span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg">
                        <span className="text-gray-400">사용한 스킬</span>
                        <span className="text-xl font-bold text-purple-400">
                            ✨ {stats.skillsUsed}회
                        </span>
                    </div>
                </div>

                {/* 버튼 */}
                <div className="flex flex-col gap-3">
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={onRestart}
                        className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl font-bold text-white transition-all"
                    >
                        🔄 다시 시작
                    </motion.button>

                    <Link
                        to="/"
                        className="w-full py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold text-white text-center transition-all"
                    >
                        🏠 홈으로
                    </Link>
                </div>
            </motion.div>
        </motion.div>
    );
};
