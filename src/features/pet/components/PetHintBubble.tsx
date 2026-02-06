import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import type { ErrorHint } from '../../../utils/errorHints';
import { X } from 'lucide-react';

interface PetHintBubbleProps {
    hint: ErrorHint | null;
    onClose: () => void;
    petImage?: string; // 펫 얼굴 아이콘 등
}

export const PetHintBubble = ({ hint, onClose, petImage }: PetHintBubbleProps) => {
    // 힌트가 바뀌면 자동으로 닫히는 타이머 설정 (선택사항, 지금은 수동 닫기 위주)
    useEffect(() => {
        if (hint) {
            const timer = setTimeout(onClose, 8000); // 8초 후 자동 닫힘
            return () => clearTimeout(timer);
        }
    }, [hint, onClose]);

    return (
        <AnimatePresence>
            {hint && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute bottom-32 left-8 md:left-24 z-50 flex items-end gap-3 max-w-sm md:max-w-md pointer-events-none" // pointer-events-none for layout, children auto
                >
                    {/* 펫 이미지 (있다면) */}
                    {petImage && (
                        <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-yellow-400 overflow-hidden shadow-lg flex-shrink-0 animate-bounce">
                            <img src={petImage} alt="Pet" className="w-full h-full object-cover" />
                        </div>
                    )}

                    {/* 말풍선 */}
                    <div className="bg-white text-gray-900 p-4 rounded-2xl rounded-bl-none shadow-2xl border-2 border-yellow-400 relative pointer-events-auto">
                        <button
                            onClick={onClose}
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                        >
                            <X size={16} />
                        </button>

                        <div className="font-bold text-lg mb-1 text-indigo-600">
                            💡 {hint.message}
                        </div>
                        <div className="text-sm text-gray-600 leading-relaxed">
                            {hint.detail}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
