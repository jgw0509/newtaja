// 게임 HUD (Heads-Up Display) - 생명력, 점수, 콤보, 스킬

import { motion, AnimatePresence } from 'framer-motion';
import type { Skill, ActiveEffect, SkillType } from '../types/game';
import { getDifficultyLevel, DIFFICULTY_LEVEL_INFO } from '../data/codingWords';

interface GameHUDProps {
    lives: number;
    score: number;
    combo: number;
    gameTime: number;
    skills: Skill[];
    activeEffects: ActiveEffect[];
    onUseSkill: (skillId: SkillType) => void;
    isPaused: boolean;
    onTogglePause: () => void;
    mode?: 'infinite' | 'campaign';
    stageInfo?: string;
}

export const GameHUD = ({
    lives,
    score,
    combo,
    gameTime,
    skills,
    activeEffects,
    onUseSkill,
    isPaused,
    onTogglePause,
    mode = 'infinite',
    stageInfo = 'Stage 1-1',
}: GameHUDProps) => {
    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // 현재 난이도 레벨
    const currentLevel = getDifficultyLevel(gameTime);
    const levelInfo = DIFFICULTY_LEVEL_INFO[currentLevel];

    return (
        <div className="absolute inset-x-0 top-0 p-4 pointer-events-none">
            <div className="flex justify-between items-start">
                {/* 왼쪽: 생명력 & 시간 & 난이도 */}
                <div className="space-y-2 pointer-events-auto">
                    {/* 생명력 */}
                    <div className="flex gap-1">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <motion.span
                                key={i}
                                className="text-2xl"
                                animate={{
                                    scale: i < lives ? [1, 1.2, 1] : 1,
                                    opacity: i < lives ? 1 : 0.3,
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {i < lives ? '❤️' : '🖤'}
                            </motion.span>
                        ))}
                    </div>

                    {/* 시간 */}
                    <div className="text-gray-400 font-mono text-sm">
                        ⏱️ {formatTime(gameTime)}
                    </div>

                    {/* 난이도 레벨 */}
                    <motion.div
                        key={currentLevel}
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        className={`text-sm font-bold ${levelInfo.color} bg-gray-800/80 px-2 py-1 rounded`}
                    >
                        Lv.{currentLevel} {levelInfo.name}
                    </motion.div>
                </div>

                {/* 중앙: 점수 & 콤보 & 스테이지 정보 */}
                <div className="text-center">
                    {mode === 'campaign' && (
                        <div className="mb-2">
                            <span className="text-yellow-400 font-bold text-xl bg-gray-900/50 px-4 py-1 rounded-full border border-yellow-500/30">
                                {stageInfo}
                            </span>
                        </div>
                    )}

                    <motion.div
                        className="text-3xl font-bold text-white"
                        key={score}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.2 }}
                    >
                        {score.toLocaleString()}
                    </motion.div>

                    <AnimatePresence>
                        {combo > 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className={`
                                    font-bold text-lg
                                    ${combo >= 10 ? 'text-yellow-400' :
                                        combo >= 5 ? 'text-orange-400' : 'text-cyan-400'}
                                `}
                            >
                                🔥 {combo} COMBO!
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* 오른쪽: 일시정지 버튼 */}
                <button
                    onClick={onTogglePause}
                    className="pointer-events-auto p-2 bg-gray-800/80 rounded-lg hover:bg-gray-700 transition-colors"
                >
                    <span className="text-xl">{isPaused ? '▶️' : '⏸️'}</span>
                </button>
            </div >

            {/* 활성 효과 표시 */}
            <AnimatePresence>
                {
                    activeEffects.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="absolute top-20 left-4 space-y-2"
                        >
                            {activeEffects.map((effect, index) => (
                                <div
                                    key={`${effect.type}-${index}`}
                                    className="flex items-center gap-2 bg-purple-900/80 px-3 py-1 rounded-full text-sm"
                                >
                                    <span className="animate-pulse">
                                        {effect.type === 'slow' && '🐌'}
                                        {effect.type === 'shield' && '🛡️'}
                                        {effect.type === 'doublePoints' && '✨'}
                                        {effect.type === 'timeStop' && '⏱️'}
                                    </span>
                                    <span className="text-white">
                                        {Math.ceil(effect.remainingDuration)}s
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    )
                }
            </AnimatePresence >

            {/* 스킬 바 - 오른쪽 아래 */}
            {
                skills.length > 0 && (
                    <div className="absolute bottom-4 right-4 pointer-events-auto">
                        <div className="flex gap-2">
                            {skills.map((skill, index) => {
                                const isOnCooldown = skill.remainingCooldown > 0;
                                const cooldownPercent = isOnCooldown
                                    ? (skill.remainingCooldown / skill.cooldown) * 100
                                    : 0;

                                return (
                                    <motion.button
                                        key={skill.id}
                                        onClick={() => onUseSkill(skill.id)}
                                        disabled={isOnCooldown}
                                        className={`
                                        relative w-14 h-14 rounded-xl
                                        ${isOnCooldown
                                                ? 'bg-gray-800 cursor-not-allowed'
                                                : 'bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500'
                                            }
                                        shadow-lg transition-all
                                        flex flex-col items-center justify-center
                                        overflow-hidden
                                    `}
                                        whileHover={!isOnCooldown ? { scale: 1.1 } : {}}
                                        whileTap={!isOnCooldown ? { scale: 0.95 } : {}}
                                    >
                                        {/* 쿨다운 오버레이 */}
                                        {isOnCooldown && (
                                            <div
                                                className="absolute inset-0 bg-black/60"
                                                style={{
                                                    clipPath: `inset(${100 - cooldownPercent}% 0 0 0)`,
                                                }}
                                            />
                                        )}

                                        <span className="text-2xl z-10">{skill.emoji}</span>
                                        <span className="text-[10px] text-white/80 z-10">
                                            {index + 1}
                                        </span>

                                        {isOnCooldown && (
                                            <span className="absolute text-xs font-bold text-white z-10">
                                                {Math.ceil(skill.remainingCooldown)}
                                            </span>
                                        )}
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* 스킬 키 힌트 */}
                        <div className="text-center text-gray-500 text-xs mt-2">
                            숫자 키로 스킬 사용 (1-{skills.length})
                        </div>
                    </div>
                )
            }
        </div >
    );
};
