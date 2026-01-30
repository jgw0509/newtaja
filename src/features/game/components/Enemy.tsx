// 떨어지는 적 컴포넌트

import { motion } from 'framer-motion';
import type { Enemy as EnemyType } from '../types/game';

interface EnemyProps {
    enemy: EnemyType;
    isMatching: boolean; // 현재 타이핑 중인 단어와 매칭 시작
    matchedChars: number; // 매칭된 문자 수
}

export const Enemy = ({ enemy, isMatching, matchedChars }: EnemyProps) => {
    const difficultyColors = {
        easy: 'from-green-400 to-emerald-500',
        medium: 'from-yellow-400 to-orange-500',
        hard: 'from-red-400 to-pink-500',
    };

    const difficultyGlow = {
        easy: 'shadow-green-500/50',
        medium: 'shadow-yellow-500/50',
        hard: 'shadow-red-500/50',
    };

    return (
        <motion.div
            className="absolute pointer-events-none"
            style={{
                left: enemy.position.x,
                top: enemy.position.y,
                transform: 'translateX(-50%)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                rotate: isMatching ? [0, -2, 2, 0] : 0,
            }}
            exit={{
                scale: 1.5,
                opacity: 0,
                transition: { duration: 0.2 }
            }}
            transition={{
                rotate: { repeat: Infinity, duration: 0.3 },
            }}
        >
            <div
                className={`
                    relative px-4 py-2 rounded-lg
                    bg-gradient-to-br ${difficultyColors[enemy.difficulty]}
                    shadow-lg ${isMatching ? difficultyGlow[enemy.difficulty] : ''}
                    ${isMatching ? 'ring-2 ring-white ring-opacity-50' : ''}
                    transition-shadow duration-200
                `}
            >
                {/* 단어 표시 */}
                <span className="font-mono font-bold text-white text-lg tracking-wider">
                    {enemy.word.split('').map((char, index) => (
                        <span
                            key={index}
                            className={`
                                ${index < matchedChars ? 'text-gray-900' : 'text-white'}
                                transition-colors duration-100
                            `}
                        >
                            {char}
                        </span>
                    ))}
                </span>

                {/* 난이도 표시 아이콘 */}
                <div className="absolute -top-1 -right-1 text-xs">
                    {enemy.difficulty === 'hard' && '⭐'}
                    {enemy.difficulty === 'medium' && '✦'}
                </div>
            </div>
        </motion.div>
    );
};
