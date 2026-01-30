import React, { useRef, useEffect, useState } from 'react';
import { useTyping } from '../hooks/useTyping';
import { cn } from '../../../utils/cn';
import { soundEngine } from '../../../utils/soundEngine';
// import { getFingerForChar, type KeyInfo } from '../utils/fingerMapping';

interface TypingAreaProps {
    code: string;
    onComplete?: () => void;
    onCompleteWithAccuracy?: (accuracy: number) => void;
}

export const TypingArea: React.FC<TypingAreaProps> = ({ code, onComplete, onCompleteWithAccuracy }) => {
    // Normalize code to ensure consistency (handle Windows CRLF)
    const normalizedCode = React.useMemo(() => code.replace(/\r\n/g, '\n'), [code]);

    const { userInput, handleInputChange, isCompleted, accuracy } = useTyping({ code: normalizedCode, onComplete });
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [imeWarningType, setImeWarningType] = useState<'korean_needed' | 'english_needed' | null>(null);
    const [cursorPos, setCursorPos] = useState(0);
    // const [fingerHint, setFingerHint] = useState<KeyInfo | null>(null);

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
            // Call accuracy callback if provided
            if (onCompleteWithAccuracy) {
                onCompleteWithAccuracy(accuracy);
            }
        }
    }, [isCompleted, accuracy, onCompleteWithAccuracy]);

    // Check for IME Mismatch (Korean vs English)
    useEffect(() => {
        if (!userInput) {
            setImeWarningType(null);
            // Hint for first char
            /* if (normalizedCode.length > 0) {
                setFingerHint(getFingerForChar(normalizedCode[0], ''));
            } */
            return;
        }

        const lastIndex = userInput.length - 1;
        // Ensure index is valid
        if (lastIndex < 0) return;

        // IME Warning Logic
        if (lastIndex < normalizedCode.length) {
            const expectedChar = normalizedCode[lastIndex];
            const typedChar = userInput[lastIndex];
            // Ranges
            const isExpectedKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(expectedChar);
            const isTypedKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(typedChar);
            const isExpectedASCII = /[\x00-\x7F]/.test(expectedChar);
            const isTypedEnglishLetter = /[a-zA-Z]/.test(typedChar);

            if (isTypedKorean && isExpectedASCII) {
                setImeWarningType('english_needed');
            } else if (isTypedEnglishLetter && isExpectedKorean) {
                setImeWarningType('korean_needed');
            } else {
                setImeWarningType(null);
            }
        }

        // Finger Hint Logic - Disabled
        /*
        let targetIndex = userInput.length;
        let userCharComp = '';

        // If composing, we check the character currently being formed
        if (isComposing) {
            targetIndex = userInput.length - 1;
            userCharComp = userInput[targetIndex] || '';
        }

        if (targetIndex >= 0 && targetIndex < normalizedCode.length) {
            const targetChar = normalizedCode[targetIndex];
            const hint = getFingerForChar(targetChar, userCharComp);
            setFingerHint(hint);
        } else {
            setFingerHint(null);
        }
        */

    }, [userInput, normalizedCode, isComposing]);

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
            {/* Stats Bar Removed as per user request */}
            {/* <div className="flex justify-end gap-6 mb-4 text-sm font-bold opacity-50 hover:opacity-100 transition-opacity">...</div> */}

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

            {/* Finger Guide Overlay */}
            {/* Finger Guide Overlay - Disabled for now
            {fingerHint && !isCompleted && (
                <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-800/90 border border-gray-700 text-white px-6 py-3 rounded-full shadow-2xl z-50 flex items-center gap-4 transition-all">
                    <div className="flex flex-col items-center">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Use Finger</span>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={cn(
                                "text-lg font-bold",
                                fingerHint.hand === 'Left' ? "text-blue-400" : "text-green-400"
                            )}>
                                {fingerHint.hand} {fingerHint.finger}
                            </span>
                            {fingerHint.isShift && (
                                <span className="bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded border border-red-500/50">
                                    SHIFT
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="h-8 w-px bg-gray-600 mx-2"></div>
                    <div className="flex flex-col items-center">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Press Key</span>
                        <span className="text-xl font-mono font-bold text-white bg-gray-700 px-3 py-0.5 rounded min-w-[32px] text-center border border-gray-600 mt-1">
                            {fingerHint.keyLabel || fingerHint.char}
                        </span>
                    </div>
                </div>
            )} */}
        </div>
    );
};
