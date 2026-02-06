import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { GameCanvas } from '../features/game';
import { usePetSystem } from '../features/pet';
import { motion } from 'framer-motion';
import type { PetType, EvolutionStage } from '../features/pet/types/pet';
import { STAGE_SKILLS_DEFENSE, STAGE_SKILLS_ATTACK, SKILL_DEFINITIONS } from '../features/game/data/skills';
import type { SkillType } from '../features/game/types/game';
import { ModeSelection } from '../features/game/components/ModeSelection';
import { StageSelection } from '../features/game/components/StageSelection';
import { RacingCanvas } from '../features/racing/components/RacingCanvas';

type GameModeType = 'infinite' | 'campaign' | 'racing';

export const GameMode = () => {
    const { pet: pythonPet } = usePetSystem('python');
    const { pet: htmlPet } = usePetSystem('html');
    const [selectedPetType, setSelectedPetType] = useState<PetType | null>(null);
    const [selectedMode, setSelectedMode] = useState<GameModeType | null>(null);
    const [selectedStage, setSelectedStage] = useState<string | null>(null);
    const navigate = useNavigate();

    // 펫 선택 핸들러
    const handleSelectPet = (type: PetType) => {
        setSelectedPetType(type);
    };

    // 모드 선택 핸들러
    const handleSelectMode = (mode: GameModeType) => {
        if (mode === 'infinite') {
            setSelectedMode(mode);
            setSelectedStage('Infinite'); // Infinite mode doesn't need stage selection, but set something to trigger start
        } else if (mode === 'racing') {
            setSelectedMode(mode);
        } else {
            // Campaign mode -> goes to stage selection
            setSelectedMode(mode);
        }
    };

    const handleSelectStage = (stageId: string) => {
        setSelectedStage(stageId);
    };

    // 게임 시작 (모두 선택됨, 캠페인은 스테이지까지 선택됨)
    const isGameReady = selectedPetType && selectedMode && (selectedMode !== 'campaign' || selectedStage);

    if (isGameReady) {
        if (selectedMode === 'racing') {
            return (
                <div className="w-screen h-screen bg-gray-950 overflow-hidden relative">
                    <RacingCanvas
                        petType={selectedPetType}
                        onExit={() => setSelectedMode(null)}
                    />
                </div>
            );
        }

        return (
            <div className="w-screen h-screen bg-gray-950 overflow-hidden relative">
                <GameCanvas
                    petStage={selectedPetType === 'python' ? pythonPet.stage : htmlPet.stage}
                    petLevel={selectedPetType === 'python' ? pythonPet.level : htmlPet.level}
                    petType={selectedPetType}
                    mode={selectedMode as any}
                    stageInfo={selectedStage || undefined}
                    onExit={() => {
                        // 게임 종료 시 모드 선택으로 돌아갈지, 아예 나갈지?
                        // 여기서는 모드 선택 초기화
                        setSelectedMode(null);
                        setSelectedStage(null);
                    }}
                />
            </div>
        );
    }

    // 스테이지 선택 화면 (캠페인 모드인 경우)
    if (selectedPetType && selectedMode === 'campaign' && !selectedStage) {
        return (
            <StageSelection
                onSelectStage={handleSelectStage}
                onBack={() => setSelectedMode(null)}
            />
        );
    }

    // 모드 선택 화면 (펫은 선택됨)
    if (selectedPetType) {
        return (
            <ModeSelection
                onSelect={handleSelectMode}
                onBack={() => setSelectedPetType(null)}
            />
        );
    }

    // 펫 선택 화면
    return (
        <div className="w-screen h-screen bg-gray-950 overflow-hidden flex flex-col items-center justify-center p-8 bg-gradient-to-b from-slate-900 to-black relative">
            {/* 뒤로가기 버튼 */}
            <button
                onClick={() => navigate('/')}
                className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 transition-colors z-20"
            >
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700">←</div>
                <span className="font-bold text-lg">홈으로</span>
            </button>

            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 mb-4 animate-pulse">
                캐릭터 선택
            </h1>
            <p className="text-gray-400 mb-12 text-lg">함께 싸울 수호신을 선택하세요.</p>

            <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl justify-center items-stretch">
                {/* 백호 (방어형) */}
                <PetSelectionCard
                    type="html"
                    title="백호 (White Tiger)"
                    subtitle="방어형 & 유틸리티"
                    description="강력한 방어막과 시간 제어 능력으로 안정적인 플레이를 지원합니다."
                    image={`/pets/html/${htmlPet.stage}.png`}
                    color="cyan"
                    currentStage={htmlPet.stage}
                    skills={STAGE_SKILLS_DEFENSE}
                    onSelect={() => handleSelectPet('html')}
                />

                {/* 주작 (공격형 - 시스템상 Python 펫) */}
                <PetSelectionCard
                    type="python"
                    title="주작 (Phoenix)"
                    subtitle="공격형 & 화력"
                    description="압도적인 화염 스킬로 적들을 쓸어버리는 공격적인 플레이를 지원합니다."
                    image={`/pets/jujak/${pythonPet.stage}.png`}
                    color="red"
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
    const isRed = color === 'red';

    // 현재 단계까지 해금된 스킬 계산
    const stages: EvolutionStage[] = ['baby', 'child', 'teen', 'adult', 'master'];
    const currentStageIndex = stages.indexOf(currentStage as EvolutionStage) === -1 ? 0 : stages.indexOf(currentStage as EvolutionStage);

    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className={`
                flex-1 bg-gray-900/50 backdrop-blur-sm border-2 rounded-2xl p-6 cursor-pointer relative overflow-hidden group
                ${isRed ? 'border-red-500/30 hover:border-red-500' : 'border-cyan-500/30 hover:border-cyan-500'}
            `}
            onClick={onSelect}
        >
            {/* 배경 그라데이션 */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${isRed ? 'from-red-600 to-orange-600' : 'from-cyan-600 to-blue-600'}`} />

            <div className="relative z-10 flex flex-col h-full items-center text-center">
                <div className={`p-4 rounded-full mb-6 ${isRed ? 'bg-red-500/10' : 'bg-cyan-500/10'}`}>
                    <img
                        src={image}
                        alt={title}
                        className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-2xl"
                        onError={(e) => {
                            // 이미지 로드 실패 시 대체
                            (e.target as HTMLImageElement).src = type === 'jujak' ? '/pets/egg.png' : '/pets/egg.png';
                        }}
                    />
                </div>

                <h3 className={`text-2xl font-bold mb-1 ${isRed ? 'text-red-400' : 'text-cyan-400'}`}>{title}</h3>
                <span className="text-sm font-mono text-gray-500 mb-4 px-3 py-1 rounded-full border border-gray-800 bg-gray-950">
                    {subtitle}
                </span>

                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {description}
                </p>

                {/* 스킬 미리보기 */}
                <div className="w-full mt-auto bg-gray-950/50 rounded-xl p-4 border border-gray-800">
                    <div className="text-xs font-bold text-gray-500 mb-3 text-left">스킬 해금 현황 (Lv.{currentStageIndex + 1})</div>
                    <div className="space-y-2">
                        {stages.map((stage, idx) => {
                            const skillType = skills[stage];
                            if (!skillType) return null;
                            const skillDef = SKILL_DEFINITIONS[skillType];
                            const isUnlocked = idx <= currentStageIndex;

                            return (
                                <div key={stage} className={`flex items-center gap-3 text-sm ${isUnlocked ? 'opacity-100' : 'opacity-30 grayscale'}`}>
                                    <span className="text-xl">{skillDef.emoji}</span>
                                    <div className="text-left flex-1">
                                        <div className={`font-bold ${isRed ? 'text-orange-300' : 'text-blue-300'}`}>{skillDef.name}</div>
                                        <div className="text-xs text-gray-500 truncate">{skillDef.description}</div>
                                    </div>
                                    {!isUnlocked && <span className="text-xs text-gray-600">🔒</span>}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <button className={`
                    w-full mt-6 py-3 rounded-xl font-bold text-white transition-all
                    ${isRed
                        ? 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 shadow-lg shadow-red-900/20'
                        : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-900/20'}
                `}>
                    선택하기
                </button>
            </div>
        </motion.div>
    );
};
