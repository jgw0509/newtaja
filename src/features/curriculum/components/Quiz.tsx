import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';
import type { Quiz as QuizType } from '../../../data/levels';
import { CheckCircle, XCircle } from 'lucide-react';
import { soundEngine } from '../../../utils/soundEngine';

interface QuizProps {
    quiz: QuizType;
    onCorrect: () => void;
    onWrong?: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ quiz, onCorrect, onWrong }) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isCorrect = selectedOption === quiz.answer;

    const handleSubmit = () => {
        setIsSubmitted(true);
        if (selectedOption === quiz.answer) {
            soundEngine.playCorrect();
            onCorrect();
        } else {
            soundEngine.playType(true); // Error sound
            // Call onWrong callback if provided (after a delay to show feedback)
            if (onWrong) {
                setTimeout(() => {
                    onWrong();
                }, 2000); // 2 second delay to show the wrong answer feedback
            }
        }
    };

    return (
        <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 shadow-xl w-full max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-6 text-white flex gap-2 items-center">
                <span className="text-yellow-400">Q.</span> {quiz.question}
            </h3>

            <div className="space-y-3">
                {quiz.options.map((option) => (
                    <button
                        key={option}
                        onClick={() => !isSubmitted && setSelectedOption(option)}
                        disabled={isSubmitted}
                        className={cn(
                            "w-full p-4 rounded-lg text-left transition-all border",
                            selectedOption === option
                                ? "border-blue-500 bg-blue-500/10 text-blue-200"
                                : "border-gray-700 bg-gray-750 text-gray-400 hover:bg-gray-700",
                            isSubmitted && option === quiz.answer && "border-green-500 bg-green-500/20 text-green-200",
                            isSubmitted && selectedOption === option && selectedOption !== quiz.answer && "border-red-500 bg-red-500/20 text-red-200"
                        )}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {!isSubmitted ? (
                <button
                    onClick={handleSubmit}
                    disabled={!selectedOption}
                    className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-colors"
                >
                    정답 확인
                </button>
            ) : (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className={cn(
                        "mt-6 p-4 rounded-lg border",
                        isCorrect ? "bg-green-900/30 border-green-500/50" : "bg-red-900/30 border-red-500/50"
                    )}
                >
                    <div className="flex items-center gap-2 font-bold mb-2">
                        {isCorrect ? (
                            <><CheckCircle className="text-green-500" /> 정답입니다!</>
                        ) : (
                            <><XCircle className="text-red-500" /> 틀렸습니다! 개념으로 돌아갑니다...</>
                        )}
                    </div>
                    <p className="text-gray-300 text-sm">{quiz.explanation}</p>
                </motion.div>
            )}
        </div>
    );
};
