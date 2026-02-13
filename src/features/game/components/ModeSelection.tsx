import { motion } from 'framer-motion';

type GameModeType = 'infinite' | 'campaign' | 'racing';

interface ModeSelectionProps {
    onSelect: (mode: GameModeType) => void;
    onBack: () => void;
}

export const ModeSelection = ({ onSelect, onBack }: ModeSelectionProps) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gray-950 text-white relative">
            <button
                onClick={onBack}
                className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 transition-colors z-20"
            >
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700">←</div>
                <span className="font-bold text-lg">뒤로</span>
            </button>

            <h1 className="text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
                게임 모드 선택
            </h1>

            <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
                {/* Infinite Mode */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => onSelect('infinite')}
                    className="flex-1 bg-gray-900 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 transition-all text-left group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="text-6xl mb-6">♾️</div>
                    <h3 className="text-2xl font-bold text-purple-400 mb-2">무한 모드 (Infinite)</h3>
                    <p className="text-gray-400 mb-4">끝없이 몰려오는 적들을 막아내며 최고 기록에 도전하세요!</p>
                    <ul className="text-sm text-gray-500 space-y-1">
                        <li>• 점수 경쟁</li>
                        <li>• 시간이 지날수록 난이도 상승</li>
                        <li>• 사망 시 종료</li>
                    </ul>
                </motion.button>

                {/* Boss Rush Mode */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => onSelect('campaign')} // Keeping internal key 'campaign' for minimal refactor, but UI says Boss Rush
                    className="flex-1 bg-gray-900 border border-yellow-500/30 rounded-2xl p-8 hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-500/20 transition-all text-left group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="text-6xl mb-6">👹</div>
                    <h3 className="text-2xl font-bold text-yellow-400 mb-2">보스 러쉬 (Boss Rush)</h3>
                    <p className="text-gray-400 mb-4">강력한 시스템 오류 보스들과 맞서 싸우세요!</p>
                    <ul className="text-sm text-gray-500 space-y-1">
                        <li>• 강력한 보스 전투</li>
                        <li>• 실드 파괴 & 코어 타격</li>
                        <li>• 연속 전투 시련</li>
                    </ul>
                </motion.button>

                {/* Racing Mode */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => onSelect('racing')}
                    className="flex-1 bg-gray-900 border border-red-500/30 rounded-2xl p-8 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/20 transition-all text-left group relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="text-6xl mb-6">🏎️</div>
                    <h3 className="text-2xl font-bold text-red-400 mb-2">타자 레이싱 (Racing)</h3>
                    <p className="text-gray-400 mb-4">라이벌과 속도를 겨루는 스피드 대결!</p>
                    <ul className="text-sm text-gray-500 space-y-1">
                        <li>• 1:1 속도 경쟁</li>
                        <li>• 펫 스킬 사용 불가 (순수 실력)</li>
                        <li>• 고스트 대결 가능</li>
                    </ul>
                </motion.button>
            </div>
        </div>
    );
};
