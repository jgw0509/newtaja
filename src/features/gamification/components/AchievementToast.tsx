import { motion, AnimatePresence } from 'framer-motion';
import type { Badge } from '../types';
import { useEffect } from 'react';

interface AchievementToastProps {
    badge: Badge | null;
    onClose: () => void;
}

export const AchievementToast = ({ badge, onClose }: AchievementToastProps) => {
    useEffect(() => {
        if (badge) {
            const timer = setTimeout(onClose, 4000);
            return () => clearTimeout(timer);
        }
    }, [badge, onClose]);

    return (
        <AnimatePresence>
            {badge && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    className="fixed bottom-8 right-8 z-50 bg-gray-900 border border-yellow-500/50 rounded-xl p-4 shadow-2xl shadow-yellow-500/20 flex items-center gap-4 max-w-sm"
                >
                    <div className="text-4xl">{badge.icon}</div>
                    <div>
                        <div className="text-xs font-bold text-yellow-500 uppercase tracking-wider mb-1">
                            New Badge Unlocked!
                        </div>
                        <div className="font-bold text-white text-lg">{badge.title}</div>
                        <div className="text-sm text-gray-400">{badge.description}</div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
