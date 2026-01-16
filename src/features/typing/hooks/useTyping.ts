import { useState, useCallback } from 'react';

interface UseTypingProps {
    code: string;
    onComplete?: () => void;
}

export const useTyping = ({ code, onComplete }: UseTypingProps) => {
    const [userInput, setUserInput] = useState('');
    const [startTime, setStartTime] = useState<number | null>(null);
    const [isCompleted, setIsCompleted] = useState(false);

    const reset = useCallback(() => {
        setUserInput('');
        setStartTime(null);
        setIsCompleted(false);
    }, []);

    const [stats, setStats] = useState({ wpm: 0, accuracy: 100 });

    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (isCompleted) return;

        let value = e.target.value;

        // Normalize smart quotes and dashes
        value = value.replace(/[\u2018\u2019]/g, "'")
            .replace(/[\u201C\u201D]/g, '"')
            .replace(/[\u2013\u2014]/g, "-");

        if (value.length > code.length) return;

        const now = Date.now();
        let currentStartTime = startTime;
        if (!currentStartTime && value.length > 0) {
            currentStartTime = now;
            setStartTime(now);
        }

        setUserInput(value);

        // Calculate stats
        if (value.length > 0 && currentStartTime) {
            const timeElapsed = (now - currentStartTime) / 1000 / 60; // minutes
            // Calculate correct characters
            let correctChars = 0;
            for (let i = 0; i < value.length; i++) {
                if (value[i] === code[i]) correctChars++;
            }

            const accuracy = Math.round((correctChars / value.length) * 100);
            const wpm = timeElapsed > 0 ? Math.round((value.length / 5) / timeElapsed) : 0;

            setStats({ wpm, accuracy });
        } else {
            setStats({ wpm: 0, accuracy: 100 });
        }

        // Exact match completion
        if (value === code) {
            setIsCompleted(true);
            if (onComplete) onComplete();
        }
    }, [code, isCompleted, startTime, onComplete]);

    return {
        userInput,
        handleInputChange,
        reset,
        isCompleted,
        startTime,
        wpm: stats.wpm,
        accuracy: stats.accuracy
    };
};
