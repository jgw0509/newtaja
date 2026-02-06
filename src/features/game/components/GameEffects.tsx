import { motion, AnimatePresence } from 'framer-motion';
import type { SkillType } from '../types/game';

interface GameEffectsProps {
    activeVisualEffects: { id: string; type: SkillType }[];
    onEffectComplete: (id: string) => void;
}

export const GameEffects = ({ activeVisualEffects, onEffectComplete }: GameEffectsProps) => {
    return (
        <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            <AnimatePresence>
                {activeVisualEffects.map(effect => (
                    <EffectItem
                        key={effect.id}
                        type={effect.type}
                        onComplete={() => onEffectComplete(effect.id)}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

const EffectItem = ({ type, onComplete }: { type: SkillType; onComplete: () => void }) => {
    // 공통 onComplete 처리를 위한 variants
    const handleAnimationComplete = () => {
        onComplete();
    };

    switch (type) {
        // === JUJAK (ATTACK) SKILLS ===
        case 'fireball':
            return (
                <motion.div
                    initial={{ opacity: 1, scale: 0.5, x: '50%', y: '80%' }}
                    animate={{
                        opacity: [1, 1, 0],
                        scale: [0.5, 2, 3],
                        x: ['50%', '20%', '80%', '50%'],
                        y: ['80%', '40%', '20%', '0%']
                    }}
                    transition={{ duration: 0.8 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <div className="text-6xl filter drop-shadow-[0_0_20px_rgba(255,100,0,0.8)]">🔥</div>
                </motion.div>
            );
        case 'explosion':
            return (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
                    transition={{ duration: 0.6 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute bottom-0 w-full h-[300px] flex items-end justify-center bg-gradient-to-t from-red-600/50 to-transparent"
                >
                    <div className="text-9xl mb-20">💥</div>
                </motion.div>
            );
        case 'meteor':
            return (
                <>
                    {[1, 2, 3, 4, 5].map(i => (
                        <motion.div
                            key={i}
                            initial={{ x: `${20 * i}%`, y: -100, opacity: 1 }}
                            animate={{ x: `${20 * i - 10}%`, y: '100%', opacity: 0 }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="absolute top-0 text-6xl"
                            onAnimationComplete={i === 5 ? handleAnimationComplete : undefined}
                        >
                            ☄️
                        </motion.div>
                    ))}
                </>
            );
        case 'phoenixBreath':
            return (
                <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: [0.8, 1, 0] }}
                    transition={{ duration: 1.5 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 flex justify-center"
                >
                    <div className="w-[200px] h-full bg-gradient-to-t from-orange-500 via-red-500 to-yellow-400 blur-md opacity-70" />
                </motion.div>
            );
        case 'inferno':
            return (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ backgroundColor: ['rgba(255,0,0,0)', 'rgba(255,0,0,0.5)', 'rgba(255,100,0,0.8)', 'rgba(0,0,0,0)'] }}
                    transition={{ duration: 2 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 flex items-center justify-center z-50"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 5, 10], rotate: 360 }}
                        className="text-9xl"
                    >
                        🌋
                    </motion.div>
                </motion.div>
            );

        // === BAEKHO (DEFENSE) SKILLS ===
        case 'shield':
            return (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 0.5, 0], scale: 1.1 }}
                    transition={{ duration: 1 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <div className="w-full h-full border-4 border-blue-400 rounded-3xl opacity-30 shadow-[0_0_50px_rgba(50,100,255,0.5)] bg-blue-500/10" />
                    <div className="absolute text-9xl animate-pulse">🛡️</div>
                </motion.div>
            );
        case 'slow':
        case 'roar':
            return (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 1 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 bg-yellow-900/40 flex items-center justify-center"
                >
                    <motion.div
                        animate={{ scale: [1, 1.5] }}
                        className="text-9xl"
                    >
                        {type === 'slow' ? '🐌' : '🐯'}
                    </motion.div>
                </motion.div>
            );
        case 'ironWill':
            return (
                <motion.div
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -100, opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                    <div className="text-6xl text-red-500 filter drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]">❤️ +1</div>
                </motion.div>
            );
        case 'absoluteZero':
            return (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.8, 0] }}
                    transition={{ duration: 2 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 bg-cyan-200/50 backdrop-blur-sm flex items-center justify-center"
                >
                    <div className="text-9xl text-cyan-500">❄️</div>
                </motion.div>
            );

        // === COMMON SKILLS ===
        case 'bomb':
            return (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.5], opacity: [1, 0] }}
                    transition={{ duration: 0.5 }}
                    onAnimationComplete={handleAnimationComplete}
                    className="absolute inset-0 flex items-center justify-center bg-white/80"
                >
                    <div className="text-9xl">💣</div>
                </motion.div>
            );

        default:
            // Fallback for skills without visual effects or 'timeStop', 'doublePoints' not explicitly handled above
            // Just trigger complete immediately to clear queue
            onComplete();
            return null;
    }
};
