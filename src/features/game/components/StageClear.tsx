import { motion } from 'framer-motion';
import type { GameStats } from '../types/game';

interface StageClearProps {
    stats: GameStats;
    onNext: () => void;
    onExit: () => void;
}

export const StageClear = ({ stats, onNext, onExit }: StageClearProps) => {
    return (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-50 text-white">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gray-900 border-2 border-green-500 rounded-3xl p-10 max-w-md w-full text-center shadow-2xl shadow-green-500/20"
            >
                <div className="text-6xl mb-6 animate-bounce">🏆</div>
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 mb-2">
                    스테이지 클리어!
                </h2>
                <p className="text-gray-400 mb-8">
                    축하합니다! 임무를 완수했습니다.
                </p>

                <div className="space-y-4 mb-8">
                    <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
                        <span className="text-gray-400">최종 점수</span>
                        <span className="text-2xl font-bold text-yellow-400">{stats.finalScore.toLocaleString()}</span>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-4 flex justify-between items-center">
                        <span className="text-gray-400">최대 콤보</span>
                        <span className="text-2xl font-bold text-orange-400">{stats.maxCombo} Combo</span>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={onExit}
                        className="flex-1 py-4 bg-gray-800 hover:bg-gray-700 rounded-xl font-bold transition-colors"
                    >
                        나가기
                    </button>
                    <button
                        onClick={onNext}
                        className="flex-1 py-4 bg-green-600 hover:bg-green-500 rounded-xl font-bold shadow-lg shadow-green-500/30 transition-all transform hover:scale-105"
                    >
                        다음 스테이지
                    </button>
                </div>
            </motion.div>
        </div>
    );
};
