import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { EvolutionStage } from '../types/pet';
import { EVOLUTION_STAGES } from '../data/petEvolutions';

// Pet image paths
const PET_IMAGES: Record<EvolutionStage, string> = {
    egg: '/pets/egg.png',
    baby: '/pets/baby.png',
    child: '/pets/child.png',
    teen: '/pets/teen.png',
    adult: '/pets/adult.png',
    master: '/pets/master.png',
};

interface EvolutionModalProps {
    isOpen: boolean;
    fromStage: EvolutionStage;
    toStage: EvolutionStage;
    onClose: () => void;
}

export const EvolutionModal: React.FC<EvolutionModalProps> = ({
    isOpen,
    fromStage,
    toStage,
    onClose,
}) => {
    const fromData = EVOLUTION_STAGES[fromStage];
    const toData = EVOLUTION_STAGES[toStage];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Modal Content */}
                    <motion.div
                        className="relative bg-gradient-to-br from-purple-900/90 to-indigo-900/90 p-8 rounded-3xl border-2 border-purple-500/50 shadow-2xl shadow-purple-500/30 max-w-md mx-4"
                        initial={{ scale: 0.5, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.5, y: 50 }}
                        transition={{ type: 'spring', damping: 15 }}
                    >
                        {/* Header */}
                        <motion.h2
                            className="text-3xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500"
                            animate={{
                                backgroundPosition: ['0%', '100%', '0%'],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            🎉 진화 성공! 🎉
                        </motion.h2>

                        {/* Evolution Visual */}
                        <div className="flex items-center justify-center gap-4 mb-6">
                            {/* Before */}
                            <motion.div
                                className="flex flex-col items-center"
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="w-16 h-16 mb-2">
                                    <img
                                        src={PET_IMAGES[fromStage]}
                                        alt={fromData.name}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="text-sm text-gray-400">{fromData.name}</div>
                            </motion.div>

                            {/* Arrow */}
                            <motion.div
                                className="text-3xl text-yellow-400"
                                initial={{ scale: 0 }}
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ delay: 0.4, duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                            >
                                ➡️
                            </motion.div>

                            {/* After */}
                            <motion.div
                                className="flex flex-col items-center"
                                initial={{ x: 50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.6 }}
                            >
                                <motion.div
                                    className="w-24 h-24 mb-2"
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, -5, 5, 0],
                                    }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    <img
                                        src={PET_IMAGES[toStage]}
                                        alt={toData.name}
                                        className="w-full h-full object-contain drop-shadow-lg"
                                    />
                                </motion.div>
                                <div className="text-sm font-bold text-white">{toData.name}</div>
                            </motion.div>
                        </div>

                        {/* Description */}
                        <motion.p
                            className="text-center text-gray-300 mb-6"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            {toData.description}
                        </motion.p>

                        {/* Close Button */}
                        <motion.button
                            onClick={onClose}
                            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 rounded-xl font-bold text-white shadow-lg transition-all"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            확인
                        </motion.button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
