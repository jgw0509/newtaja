import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { GameCanvas } from '../features/game';
import { usePetSystem } from '../features/pet';
import { motion, AnimatePresence } from 'framer-motion';
import type { PetType, EvolutionStage } from '../features/pet/types/pet';
import { STAGE_SKILLS_DEFENSE, STAGE_SKILLS_ATTACK, SKILL_DEFINITIONS } from '../features/game/data/skills';
import type { SkillType } from '../features/game/types/game';
import { ModeSelection } from '../features/game/components/ModeSelection';
import { RacingCanvas } from '../features/racing/components/RacingCanvas';
import { BossRushCanvas } from '../features/game/components/BossRushCanvas';
import { ArrowLeft, Sparkles, Shield, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

type GameModeType = 'infinite' | 'campaign' | 'racing';

export const GameMode = () => {
    const { pet: pythonPet } = usePetSystem('python');
    const { pet: htmlPet } = usePetSystem('html');
    const { theme } = useTheme();
    const [selectedPetType, setSelectedPetType] = useState<PetType | null>(null);
    const [selectedMode, setSelectedMode] = useState<GameModeType | null>(null);
    const navigate = useNavigate();

    const handleSelectPet = (type: PetType) => {
        setSelectedPetType(type);
    };

    const handleSelectMode = (mode: GameModeType) => {
        setSelectedMode(mode);
    };

    const isGameReady = selectedPetType && selectedMode;

    if (isGameReady) {
        if (selectedMode === 'racing') {
            return (
                <div className="w-screen h-screen bg-bg-main overflow-hidden relative">
                    <RacingCanvas
                        petType={selectedPetType}
                        onExit={() => setSelectedMode(null)}
                    />
                </div>
            );
        }

        if (selectedMode === 'campaign') {
            return (
                <div className="w-screen h-screen bg-bg-main overflow-hidden relative">
                    <BossRushCanvas
                        petLevel={selectedPetType === 'python' ? pythonPet.level : htmlPet.level}
                        onExit={() => setSelectedMode(null)}
                    />
                </div>
            );
        }

        return (
            <div className="w-screen h-screen bg-bg-main overflow-hidden relative">
                <GameCanvas
                    petStage={selectedPetType === 'python' ? pythonPet.stage : htmlPet.stage}
                    petLevel={selectedPetType === 'python' ? pythonPet.level : htmlPet.level}
                    petType={selectedPetType}
                    onExit={() => {
                        setSelectedMode(null);
                    }}
                />
            </div>
        );
    }

    if (selectedPetType) {
        return (
            <ModeSelection
                onSelect={handleSelectMode}
                onBack={() => setSelectedPetType(null)}
            />
        );
    }

    return (
        <div className="w-screen h-screen bg-bg-main overflow-hidden flex flex-col items-center justify-center p-8 transition-colors duration-500 relative">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-secondary/20 blur-[120px] rounded-full" />
            </div>

            {/* Back Button */}
            <button
                onClick={() => navigate('/')}
                className="absolute top-8 left-8 p-3 bg-bg-card border border-border-main rounded-2xl shadow-sm hover:scale-110 active:scale-95 transition-all text-text-secondary flex items-center gap-3 font-bold z-20"
            >
                <ArrowLeft size={20} />
                <span>홈으로</span>
            </button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center z-10 mb-12"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-black mb-4 uppercase tracking-widest">
                    <Sparkles size={14} />
                    Choose Your Companion
                </div>
                <h1 className="text-5xl font-black tracking-tighter text-text-primary mb-4">
                    수호신 캐릭터 선택
                </h1>
                <p className="text-text-secondary font-medium">당신의 코딩 여정을 함께하며 성장할 강력한 수호신을 선택하세요.</p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl justify-center items-stretch z-10">
                <PetSelectionCard
                    type="html"
                    title="백호 (White Tiger)"
                    subtitle="방어형 & 유틸리티"
                    description="강력한 방어막과 시간 제어 능력으로 안정적인 플레이를 지원합니다."
                    image={`/pets/html/${htmlPet.stage}.png`}
                    color="brand-primary"
                    currentStage={htmlPet.stage}
                    skills={STAGE_SKILLS_DEFENSE}
                    onSelect={() => handleSelectPet('html')}
                />

                <PetSelectionCard
                    type="python"
                    title="주작 (Phoenix)"
                    subtitle="공격형 & 화력"
                    description="압도적인 화염 스킬로 적들을 쓸어버리는 공격적인 플레이를 지원합니다."
                    image={`/pets/jujak/${pythonPet.stage}.png`}
                    color="orange-500"
                    currentStage={pythonPet.stage}
                    skills={STAGE_SKILLS_ATTACK}
                    onSelect={() => handleSelectPet('python')}
                />
            </div>
        </div>
    );
};

interface PetSelectionCardProps {
    type: PetType;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    color: string;
    currentStage: string;
    skills: Record<EvolutionStage, SkillType | null>;
    onSelect: () => void;
}

const PetSelectionCard = ({ type, title, subtitle, description, image, color, currentStage, skills, onSelect }: PetSelectionCardProps) => {
    const isPrimary = color === 'brand-primary';
    const stages: EvolutionStage[] = ['baby', 'child', 'teen', 'adult', 'master'];
    const currentStageIndex = stages.indexOf(currentStage as EvolutionStage);

    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -8 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-bg-card border border-border-main rounded-[40px] p-8 cursor-pointer relative overflow-hidden group shadow-sm hover:shadow-2xl hover:shadow-brand-primary/10 transition-all"
            onClick={onSelect}
        >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-700 bg-${color}`} />

            <div className="relative z-10 flex flex-col h-full items-center text-center">
                <div className="relative mb-8 group-hover:scale-110 transition-transform duration-500">
                    <div className={`absolute inset-0 bg-${color} opacity-20 blur-3xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-700`} />
                    <img
                        src={image}
                        alt={title}
                        className="w-40 h-40 md:w-56 md:h-56 object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)] relative z-10"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '/pets/egg.png';
                        }}
                    />
                </div>

                <h3 className={`text-3xl font-black mb-2 text-text-primary group-hover:text-${color} transition-colors tracking-tight`}>{title}</h3>
                <span className={`text-xs font-black uppercase tracking-widest mb-6 px-4 py-1.5 rounded-full bg-${color}/10 text-${color} border border-${color}/20`}>
                    {subtitle}
                </span>

                <p className="text-text-secondary text-sm mb-8 leading-relaxed font-medium">
                    {description}
                </p>

                {/* Skill List */}
                <div className="w-full bg-bg-main/50 rounded-3xl p-6 border border-border-main mb-8">
                    <div className="flex items-center gap-2 text-xs font-black text-text-secondary uppercase tracking-widest mb-4 opacity-40">
                        {isPrimary ? <Shield size={14} /> : <Zap size={14} />}
                        <span>해금 현황</span>
                    </div>
                    <div className="space-y-3">
                        {stages.map((stage, idx) => {
                            const skillType = skills[stage];
                            if (!skillType) return null;
                            const skillDef = SKILL_DEFINITIONS[skillType];
                            const isUnlocked = idx <= currentStageIndex;

                            return (
                                <div key={stage} className={`flex items-center gap-3 transition-opacity duration-300 ${isUnlocked ? 'opacity-100' : 'opacity-20 grayscale'}`}>
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg bg-${color}/10`}>
                                        {skillDef.emoji}
                                    </div>
                                    <div className="text-left flex-1 min-w-0">
                                        <div className="text-sm font-black text-text-primary truncate">{skillDef.name}</div>
                                        <div className="text-[10px] text-text-secondary font-medium truncate">{skillDef.description}</div>
                                    </div>
                                    {!isUnlocked && <div className="text-[10px] font-black text-text-secondary">Lv.{idx + 1}</div>}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className={`
                    w-full py-4 rounded-2xl font-black text-white shadow-xl transition-all uppercase tracking-widest text-sm
                    bg-gradient-to-r ${isPrimary ? 'from-brand-primary to-brand-secondary shadow-brand-primary/20' : 'from-orange-500 to-red-600 shadow-orange-500/20'}
                    group-hover:scale-[1.02] active:scale-95
                `}>
                    선택하기 &rarr;
                </div>
            </div>
        </motion.div>
    );
};
