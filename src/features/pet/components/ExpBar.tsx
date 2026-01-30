import React from 'react';
import { motion } from 'framer-motion';

interface ExpBarProps {
    level: number;
    currentExp: number;
    maxExp: number;
    isLevelingUp?: boolean;
}

export const ExpBar: React.FC<ExpBarProps> = ({
    level,
    currentExp,
    maxExp,
    isLevelingUp = false,
}) => {
    const percentage = Math.min((currentExp / maxExp) * 100, 100);

    return (
        <div className="w-full max-w-xs">
            <div className="flex justify-between items-center mb-1">
                <motion.span
                    className="text-sm font-bold text-yellow-400"
                    animate={isLevelingUp ? {
                        scale: [1, 1.3, 1],
                        color: ['#facc15', '#22c55e', '#facc15'],
                    } : {}}
                    transition={{ duration: 0.5 }}
                >
                    Lv.{level}
                </motion.span>
                <span className="text-xs text-gray-400">
                    {currentExp} / {maxExp} EXP
                </span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden border border-gray-600">
                <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
            </div>
            {isLevelingUp && (
                <motion.div
                    className="text-center text-green-400 font-bold text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                >
                    🎉 Level Up!
                </motion.div>
            )}
        </div>
    );
};
