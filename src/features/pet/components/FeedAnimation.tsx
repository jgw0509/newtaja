import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Food } from '../types/pet';

interface FeedAnimationProps {
    food: Food | null;
    expGained: number;
    onComplete?: () => void;
}

export const FeedAnimation: React.FC<FeedAnimationProps> = ({
    food,
    expGained,
    onComplete,
}) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (food && food.type !== 'none') {
            setIsVisible(true);
            const timer = setTimeout(() => {
                setIsVisible(false);
                onComplete?.();
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [food, onComplete]);

    if (!food || food.type === 'none') return null;

    const getGlowColor = () => {
        switch (food.type) {
            case 'golden': return 'shadow-yellow-500/50';
            case 'normal': return 'shadow-green-500/50';
            case 'small': return 'shadow-orange-500/50';
            default: return '';
        }
    };

    const getBgColor = () => {
        switch (food.type) {
            case 'golden': return 'from-yellow-500/20 to-orange-500/20 border-yellow-500/50';
            case 'normal': return 'from-green-500/20 to-emerald-500/20 border-green-500/50';
            case 'small': return 'from-orange-500/20 to-amber-500/20 border-orange-500/50';
            default: return '';
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className={`fixed top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50
                        flex flex-col items-center gap-3 p-6 rounded-2xl backdrop-blur-md
                        bg-gradient-to-br ${getBgColor()} border shadow-2xl ${getGlowColor()}`}
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -20 }}
                    transition={{ type: 'spring', damping: 15 }}
                >
                    <motion.div
                        className="text-5xl"
                        animate={{
                            rotate: [0, -15, 15, -15, 15, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{ duration: 0.6 }}
                    >
                        {food.emoji}
                    </motion.div>
                    <div className="text-center">
                        <div className="font-bold text-white text-lg">{food.label}</div>
                        <motion.div
                            className="text-cyan-400 font-bold text-xl"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            +{expGained} EXP
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
