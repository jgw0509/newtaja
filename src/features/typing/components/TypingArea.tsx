import React, { useRef, useEffect, useState } from 'react';
import { useTyping } from '../hooks/useTyping';
import { cn } from '../../../utils/cn';
import { soundEngine } from '../../../utils/soundEngine';

interface TypingAreaProps {
    code: string;
    onComplete?: () => void;
}

export const TypingArea: React.FC<TypingAreaProps> = ({ code, onComplete }) => {
    // Normalize code to ensure consistency (handle Windows CRLF)
    const normalizedCode = React.useMemo(() => code.replace(/\r\n/g, '\n'), [code]);

    const { userInput, handleInputChange, isCompleted, wpm, accuracy } = useTyping({ code: normalizedCode, onComplete });
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [imeWarningType, setImeWarningType] = useState<'korean_needed' | 'english_needed' | null>(null);
    const [cursorPos, setCursorPos] = useState(0);

    const [isComposing, setIsComposing] = useState(false);

    // Sound integration
    useEffect(() => {
        // Only play sound if NOT composing (or handle differently?)
        // Actually, playing sound on every keystroke during composition might be noisy or incorrect if we judge errors.
        // Let's suppress error sound during composition too?
        // User request: "Judge when fully entered". 
        // So we should probably skip 'error' sound during composition.

        if (userInput.length > 0 && !isComposing) {
            const lastCharCorrect = userInput[userInput.length - 1] === normalizedCode[userInput.length - 1];
            soundEngine.playType(!lastCharCorrect);
        }
    }, [userInput, normalizedCode, isComposing]);

    useEffect(() => {
        if (isCompleted) {
            soundEngine.playSuccess();
        }
    }, [isCompleted]);

    // Check for IME Mismatch (Korean vs English)
    useEffect(() => {
        if (!userInput) {
            setImeWarningType(null);
            return;
        }

        const lastIndex = userInput.length - 1;
        // Ensure index is valid
        if (lastIndex < 0 || lastIndex >= normalizedCode.length) return;

        const expectedChar = normalizedCode[lastIndex];
        const typedChar = userInput[lastIndex];

        // Ranges
        const isExpectedKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(expectedChar);
        const isTypedKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(typedChar);
        const isExpectedASCII = /[\x00-\x7F]/.test(expectedChar);
        // Check for ASCII letters specifically to avoid warning on numbers/spaces which are shared
        const isTypedEnglishLetter = /[a-zA-Z]/.test(typedChar);

        if (isTypedKorean && isExpectedASCII) {
            // User typed Korean, but expected English
            setImeWarningType('english_needed');
        } else if (isTypedEnglishLetter && isExpectedKorean) {
            // User typed English letter, but expected Korean
            setImeWarningType('korean_needed');
        } else {
            setImeWarningType(null);
        }
    }, [userInput, normalizedCode]);

    const handleContainerClick = () => {
        inputRef.current?.focus();
    };

    const handleCursorUpdate = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
        setCursorPos(e.currentTarget.selectionStart);
    };

    useEffect(() => {
        inputRef.current?.focus();
    }, [normalizedCode]);

    // Auto-scroll to cursor
    useEffect(() => {
        const cursorEl = document.getElementById('typing-cursor');
        if (cursorEl && containerRef.current) {
            // Check if cursor is out of view relative to container
            const container = containerRef.current;
            const cursorRect = cursorEl.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();

            const isBelow = cursorRect.bottom > containerRect.bottom - 40; // buffers
            const isAbove = cursorRect.top < containerRect.top + 40;

            if (isBelow || isAbove) {
                cursorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [cursorPos, userInput, isComposing]); // Trigger on updates

    return (
        <div
            className="relative w-full max-w-4xl mx-auto font-mono text-xl leading-relaxed bg-gray-900 rounded-xl p-8 shadow-2xl overflow-auto max-h-[60vh] cursor-text border border-gray-800 focus-within:border-blue-500 transition-colors custom-scrollbar"
            onClick={handleContainerClick}
            ref={containerRef}
            style={{ scrollBehavior: 'smooth' }}
        >
            {/* Stats Bar */}
            <div className="flex justify-end gap-6 mb-4 text-sm font-bold opacity-50 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2">
                    <span className="text-gray-400">SPEED</span>
                    <span className="text-blue-400">{wpm} WPM</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-gray-400">ACC</span>
                    <span className={cn(
                        "transition-colors",
                        accuracy >= 95 ? "text-green-400" :
                            accuracy >= 80 ? "text-yellow-400" : "text-red-400"
                    )}>{accuracy}%</span>
                </div>
            </div>

            <textarea
                id="main-typing-area"
                ref={inputRef}
                value={userInput}
                onCompositionStart={() => setIsComposing(true)}
                onCompositionEnd={() => setIsComposing(false)}
                onChange={(e) => {
                    handleInputChange(e);
                    handleCursorUpdate(e);
                }}
                onSelect={handleCursorUpdate}
                onClick={handleCursorUpdate}
                onKeyUp={handleCursorUpdate}
                onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                        e.preventDefault();
                        const start = e.currentTarget.selectionStart;
                        const end = e.currentTarget.selectionEnd;
                        const value = e.currentTarget.value;

                        // Insert 4 spaces
                        const newValue = value.substring(0, start) + "    " + value.substring(end);

                        // Create a synthetic event to update state via handleInputChange
                        const event = {
                            target: { value: newValue },
                            preventDefault: () => { }
                        } as React.ChangeEvent<HTMLTextAreaElement>;

                        handleInputChange(event);

                        // Move cursor forward by 4
                        if (newValue.length <= normalizedCode.length) {
                            // Update cursorPos manually since synthetic event might not trigger select immediately
                            // actually handleCursorUpdate requires event from textarea, which we don't have fully sync here.
                            // But we can update ref and rely on onSelect in next tick or set state directly.
                            setCursorPos(start + 4);

                            setTimeout(() => {
                                if (inputRef.current) {
                                    inputRef.current.selectionStart = inputRef.current.selectionEnd = start + 4;
                                }
                            }, 0);
                        }
                    } else {
                        // Allow default key behavior, will trigger onSelect/onChange
                    }
                }}
                className="absolute inset-0 w-full h-full opacity-0 resize-none z-10 cursor-text p-8 font-mono text-xl leading-relaxed bg-transparent"
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
            />

            <div className="relative pointer-events-none whitespace-pre-wrap break-all select-none">
                {normalizedCode.split('').map((char, index) => {
                    let state = 'pending';
                    const userChar = userInput[index];
                    const isComposingChar = isComposing && index === userInput.length - 1;

                    if (index < userInput.length) {
                        if (isComposingChar) {
                            state = 'composing'; // Neutral state for composing
                        } else {
                            state = userChar === char ? 'correct' : 'incorrect';
                        }
                    }

                    // Logic: If this index matches current cursor position, it gets the cursor style
                    if (index === cursorPos && !isCompleted) {
                        state = 'cursor';
                    }

                    const isNewline = char === '\n';
                    const isExtraCursor = state === 'cursor'; // Render cursor

                    return (
                        <React.Fragment key={index}>
                            <span
                                id={isExtraCursor ? "typing-cursor" : undefined}
                                className={cn(
                                    "relative transition-colors duration-75",
                                    // Base colors
                                    state === 'correct' && "text-cyan-400", // Correct
                                    state === 'incorrect' && "text-red-500 bg-red-500/10 rounded-sm", // Incorrect
                                    state === 'composing' && "text-gray-200", // Composing state (Neutral - wait for completion)
                                    state === 'pending' && "text-gray-700", // Pending

                                    // Cursor style
                                    isExtraCursor && "border-l-2 border-blue-500" // Cursor highlight
                                )}
                            >
                                {(() => {
                                    // If incorrect, show what user typed. 
                                    // If composing, show user input as well to see what they are typing.
                                    const charToShow = (state === 'incorrect' || state === 'composing') ? userChar : char;
                                    if (charToShow === '\n') return '↵';
                                    if (charToShow === ' ') return '·';
                                    // Safety: userChar might be undefined if logic is off, fallback to char
                                    return charToShow || char;
                                })()}
                            </span>
                            {isNewline && <br />}
                        </React.Fragment>
                    );
                })}
                {/* Cursor at the very end if complete or empty */}
                {cursorPos === normalizedCode.length && !isCompleted && (
                    <span className="border-l-2 border-blue-500 animate-pulse">&nbsp;</span>
                )}
            </div>

            {isCompleted && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm z-20">
                    <div className="text-3xl font-bold text-cyan-400 animate-bounce">
                        다음 단계로 →
                    </div>
                </div>
            )}

            {/* IME Warning Overlay */}
            {imeWarningType && (
                <div className="absolute top-4 right-4 bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold shadow-lg animate-bounce z-50">
                    {imeWarningType === 'english_needed' ? "한/영 키를 눌러 영어로 전환하세요!" : "한/영 키를 눌러 한글로 전환하세요!"}
                </div>
            )}
        </div>
    );
};
