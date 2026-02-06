
import { motion, AnimatePresence } from 'framer-motion';
import { BADGES } from '../data/badges';
import type { UserAchievements } from '../types';

interface AchievementsModalProps {
    isOpen: boolean;
    onClose: () => void;
    userAchievements: UserAchievements;
}

export const AchievementsModal = ({ isOpen, onClose, userAchievements }: AchievementsModalProps) => {
    if (!isOpen) return null;

    // 업적 분류 (공개 / 히든) - 실제로는 데이터에 secret 필드가 있어야 함. 
    // BADGES에 추가해두었으므로 필터링 가능.
    const unlockedIds = userAchievements.unlockedBadges;

    const normalBadges = BADGES.filter(b => !b.secret);
    const hiddenBadges = BADGES.filter(b => b.secret);

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-gray-900 border border-yellow-500/30 w-full max-w-4xl max-h-[80vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-950">
                        <h2 className="text-2xl font-bold text-yellow-500 flex items-center gap-2">
                            <span>🏆</span> 업적 목록
                        </h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="overflow-y-auto p-6 space-y-8 custom-scrollbar">

                        {/* Normal Badges */}
                        <section>
                            <h3 className="text-lg font-bold text-gray-400 mb-4 border-l-4 border-blue-500 pl-3">일반 업적</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {normalBadges.map(badge => {
                                    const isUnlocked = unlockedIds.includes(badge.id);
                                    return (
                                        <div
                                            key={badge.id}
                                            className={`flex items-start gap-4 p-4 rounded-xl border ${isUnlocked
                                                    ? 'bg-blue-900/20 border-blue-500/50'
                                                    : 'bg-gray-800/50 border-gray-700 opacity-60 grayscale'
                                                }`}
                                        >
                                            <div className="text-4xl">{badge.icon}</div>
                                            <div>
                                                <div className={`font-bold text-lg ${isUnlocked ? 'text-blue-200' : 'text-gray-400'}`}>
                                                    {badge.title}
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1">{badge.description}</div>
                                                {isUnlocked && <div className="text-xs text-blue-400 mt-2 font-bold">달성 완료!</div>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Hidden Badges */}
                        <section>
                            <h3 className="text-lg font-bold text-gray-400 mb-4 border-l-4 border-purple-500 pl-3">히든 업적</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {hiddenBadges.map(badge => {
                                    const isUnlocked = unlockedIds.includes(badge.id);
                                    return (
                                        <div
                                            key={badge.id}
                                            className={`flex items-start gap-4 p-4 rounded-xl border ${isUnlocked
                                                    ? 'bg-purple-900/20 border-purple-500/50'
                                                    : 'bg-gray-800/30 border-gray-800 border-dashed'
                                                }`}
                                        >
                                            <div className="text-4xl">
                                                {isUnlocked ? badge.icon : '❓'}
                                            </div>
                                            <div>
                                                <div className={`font-bold text-lg ${isUnlocked ? 'text-purple-200' : 'text-gray-500'}`}>
                                                    {isUnlocked ? badge.title : '???'}
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1">
                                                    {isUnlocked ? badge.description : '조건을 달성하여 숨겨진 업적을 해금하세요.'}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
