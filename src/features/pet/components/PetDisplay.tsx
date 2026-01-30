import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { EvolutionStage } from '../types/pet';
import { EVOLUTION_STAGES, getRandomEvolutionHint } from '../data/petEvolutions';

// Pet image paths
const PET_IMAGES: Record<EvolutionStage, string> = {
    egg: '/pets/egg.png',
    baby: '/pets/baby.png',
    child: '/pets/child.png',
    teen: '/pets/teen.png',
    adult: '/pets/adult.png',
    master: '/pets/master.png',
};

interface PetDisplayProps {
    stage: EvolutionStage;
    isEating?: boolean;
    isLevelingUp?: boolean;
    expPercent?: number; // 0-100 EXP percentage
    canEvolve?: boolean;
}

export const PetDisplay: React.FC<PetDisplayProps> = ({
    stage,
    isEating = false,
    isLevelingUp = false,
    expPercent = 0,
    canEvolve = false,
}) => {
    const stageData = EVOLUTION_STAGES[stage];
    const imagePath = PET_IMAGES[stage];
    const isNearEvolution = expPercent >= 80 && !canEvolve;

    const [hint, setHint] = useState('');

    // Show evolution hint when near evolution
    useEffect(() => {
        if (isNearEvolution) {
            setHint(getRandomEvolutionHint());
            const interval = setInterval(() => {
                setHint(getRandomEvolutionHint());
            }, 3000);
            return () => clearInterval(interval);
        } else {
            setHint('');
        }
    }, [isNearEvolution]);

    return (
        <div className="flex flex-col items-center gap-2 relative">
            {/* Evolution Hint Bubble */}
            <AnimatePresence>
                {hint && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.8 }}
                        className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-lg z-10"
                    >
                        {hint}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                className="w-20 h-20 select-none"
                animate={{
                    scale: isEating ? [1, 1.3, 1] : isLevelingUp ? [1, 1.5, 1.2, 1] : 1,
                    rotate: isLevelingUp ? [0, -10, 10, -10, 10, 0] : isNearEvolution ? [0, -3, 3, -3, 3, 0] : 0,
                }}
                transition={{
                    duration: isEating ? 0.4 : isLevelingUp ? 0.6 : isNearEvolution ? 0.5 : 0.3,
                    ease: 'easeInOut',
                    repeat: isNearEvolution ? Infinity : 0,
                    repeatDelay: isNearEvolution ? 0.5 : 0,
                }}
                whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 }
                }}
            >
                <img
                    src={imagePath}
                    alt={stageData.name}
                    className="w-full h-full object-contain drop-shadow-lg"
                />
            </motion.div>
            <div className="text-center">
                <div className="text-sm font-bold text-gray-200">{stageData.name}</div>
                <div className="text-xs text-gray-500">{stageData.description}</div>
            </div>
        </div>
    );
};
