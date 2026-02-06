import { motion } from 'framer-motion';

interface StageSelectionProps {
    onSelectStage: (stageId: string) => void;
    onBack: () => void;
}

export const StageSelection = ({ onSelectStage, onBack }: StageSelectionProps) => {
    const stages = [
        { id: '1-1', title: 'Start of Journey', difficulty: 'Easy', unlocked: true },
        { id: '1-2', title: 'Dark Forest', difficulty: 'Normal', unlocked: true }, // Unlocked for testing
        { id: '1-3', title: 'Boss: Syntax Error', difficulty: 'Hard', unlocked: true },
    ];

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gray-950 text-white relative">
            <button
                onClick={onBack}
                className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 transition-colors z-20"
            >
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700">←</div>
                <span className="font-bold text-lg">모드 선택</span>
            </button>

            <h1 className="text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
                스테이지 선택
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                {stages.map((stage) => (
                    <motion.button
                        key={stage.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectStage(stage.id)}
                        disabled={!stage.unlocked}
                        className={`
                            relative p-6 rounded-2xl border-2 text-left overflow-hidden group
                            ${stage.unlocked
                                ? 'bg-gray-900 border-yellow-500/30 hover:border-yellow-500 cursor-pointer'
                                : 'bg-gray-900/50 border-gray-800 cursor-not-allowed opacity-50'}
                        `}
                    >
                        {stage.unlocked && (
                            <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}

                        <div className="text-3xl mb-4">{stage.unlocked ? '⚔️' : '🔒'}</div>
                        <div className="text-xl font-bold text-yellow-100 mb-1">Stage {stage.id}</div>
                        <div className="text-sm text-gray-400">{stage.title}</div>
                        <div className={`text-xs mt-3 px-2 py-1 inline-block rounded ${stage.difficulty === 'Easy' ? 'bg-green-900/50 text-green-300' :
                                stage.difficulty === 'Normal' ? 'bg-blue-900/50 text-blue-300' :
                                    'bg-red-900/50 text-red-300'
                            }`}>
                            {stage.difficulty}
                        </div>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};
