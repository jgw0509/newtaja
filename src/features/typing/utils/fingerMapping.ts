
export type Hand = 'Left' | 'Right';
export type Finger = 'Thumb' | 'Index' | 'Middle' | 'Ring' | 'Pinky';

export interface KeyInfo {
    char: string;
    hand: Hand;
    finger: Finger;
    isShift?: boolean;
    keyLabel?: string; // e.g. 'Space', 'Shift', or the char itself
}

// Constants removed


const ANSI_MAP: Record<string, { hand: Hand; finger: Finger; isShift?: boolean; keyLabel?: string }> = {
    // Row 1 (Numbers)
    '`': { hand: 'Left', finger: 'Pinky' },
    '~': { hand: 'Left', finger: 'Pinky', isShift: true, keyLabel: '`' },
    '1': { hand: 'Left', finger: 'Pinky' },
    '!': { hand: 'Left', finger: 'Pinky', isShift: true, keyLabel: '1' },
    '2': { hand: 'Left', finger: 'Ring' },
    '@': { hand: 'Left', finger: 'Ring', isShift: true, keyLabel: '2' },
    '3': { hand: 'Left', finger: 'Middle' },
    '#': { hand: 'Left', finger: 'Middle', isShift: true, keyLabel: '3' },
    '4': { hand: 'Left', finger: 'Index' },
    '$': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: '4' },
    '5': { hand: 'Left', finger: 'Index' },
    '%': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: '5' },
    '6': { hand: 'Right', finger: 'Index' },
    '^': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: '6' },
    '7': { hand: 'Right', finger: 'Index' },
    '&': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: '7' },
    '8': { hand: 'Right', finger: 'Middle' },
    '*': { hand: 'Right', finger: 'Middle', isShift: true, keyLabel: '8' },
    '9': { hand: 'Right', finger: 'Ring' },
    '(': { hand: 'Right', finger: 'Ring', isShift: true, keyLabel: '9' },
    '0': { hand: 'Right', finger: 'Pinky' },
    ')': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: '0' },
    '-': { hand: 'Right', finger: 'Pinky' },
    '_': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: '-' },
    '=': { hand: 'Right', finger: 'Pinky' },
    '+': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: '=' },

    // Row 2 (Top)
    'q': { hand: 'Left', finger: 'Pinky' }, 'Q': { hand: 'Left', finger: 'Pinky', isShift: true, keyLabel: 'q' },
    'w': { hand: 'Left', finger: 'Ring' }, 'W': { hand: 'Left', finger: 'Ring', isShift: true, keyLabel: 'w' },
    'e': { hand: 'Left', finger: 'Middle' }, 'E': { hand: 'Left', finger: 'Middle', isShift: true, keyLabel: 'e' },
    'r': { hand: 'Left', finger: 'Index' }, 'R': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: 'r' },
    't': { hand: 'Left', finger: 'Index' }, 'T': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: 't' },
    'y': { hand: 'Right', finger: 'Index' }, 'Y': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: 'y' },
    'u': { hand: 'Right', finger: 'Index' }, 'U': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: 'u' },
    'i': { hand: 'Right', finger: 'Middle' }, 'I': { hand: 'Right', finger: 'Middle', isShift: true, keyLabel: 'i' },
    'o': { hand: 'Right', finger: 'Ring' }, 'O': { hand: 'Right', finger: 'Ring', isShift: true, keyLabel: 'o' },
    'p': { hand: 'Right', finger: 'Pinky' }, 'P': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: 'p' },
    '[': { hand: 'Right', finger: 'Pinky' }, '{': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: '[' },
    ']': { hand: 'Right', finger: 'Pinky' }, '}': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: ']' },
    '\\': { hand: 'Right', finger: 'Pinky' }, '|': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: '\\' },

    // Row 3 (Home)
    'a': { hand: 'Left', finger: 'Pinky' }, 'A': { hand: 'Left', finger: 'Pinky', isShift: true, keyLabel: 'a' },
    's': { hand: 'Left', finger: 'Ring' }, 'S': { hand: 'Left', finger: 'Ring', isShift: true, keyLabel: 's' },
    'd': { hand: 'Left', finger: 'Middle' }, 'D': { hand: 'Left', finger: 'Middle', isShift: true, keyLabel: 'd' },
    'f': { hand: 'Left', finger: 'Index' }, 'F': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: 'f' },
    'g': { hand: 'Left', finger: 'Index' }, 'G': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: 'g' },
    'h': { hand: 'Right', finger: 'Index' }, 'H': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: 'h' },
    'j': { hand: 'Right', finger: 'Index' }, 'J': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: 'j' },
    'k': { hand: 'Right', finger: 'Middle' }, 'K': { hand: 'Right', finger: 'Middle', isShift: true, keyLabel: 'k' },
    'l': { hand: 'Right', finger: 'Ring' }, 'L': { hand: 'Right', finger: 'Ring', isShift: true, keyLabel: 'l' },
    ';': { hand: 'Right', finger: 'Pinky' }, ':': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: ';' },
    "'": { hand: 'Right', finger: 'Pinky' }, '"': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: "'" },

    // Row 4 (Bottom)
    'z': { hand: 'Left', finger: 'Pinky' }, 'Z': { hand: 'Left', finger: 'Pinky', isShift: true, keyLabel: 'z' },
    'x': { hand: 'Left', finger: 'Ring' }, 'X': { hand: 'Left', finger: 'Ring', isShift: true, keyLabel: 'x' },
    'c': { hand: 'Left', finger: 'Middle' }, 'C': { hand: 'Left', finger: 'Middle', isShift: true, keyLabel: 'c' },
    'v': { hand: 'Left', finger: 'Index' }, 'V': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: 'v' },
    'b': { hand: 'Left', finger: 'Index' }, 'B': { hand: 'Left', finger: 'Index', isShift: true, keyLabel: 'b' },
    'n': { hand: 'Right', finger: 'Index' }, 'N': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: 'n' },
    'm': { hand: 'Right', finger: 'Index' }, 'M': { hand: 'Right', finger: 'Index', isShift: true, keyLabel: 'm' },
    ',': { hand: 'Right', finger: 'Middle' }, '<': { hand: 'Right', finger: 'Middle', isShift: true, keyLabel: ',' },
    '.': { hand: 'Right', finger: 'Ring' }, '>': { hand: 'Right', finger: 'Ring', isShift: true, keyLabel: '.' },
    '/': { hand: 'Right', finger: 'Pinky' }, '?': { hand: 'Right', finger: 'Pinky', isShift: true, keyLabel: '/' },

    // Controls
    ' ': { hand: 'Right', finger: 'Thumb', keyLabel: 'Space' }, // Or Left Thumb
    '\n': { hand: 'Right', finger: 'Pinky', keyLabel: 'Enter' },
    '\t': { hand: 'Left', finger: 'Pinky', keyLabel: 'Tab' },
};

// Hangul Compatibility Jamo to Key mapping (2-Set)
const HANGUL_MAP: Record<string, string> = {
    'ㄱ': 'r', 'ㄲ': 'R', 'ㄴ': 's', 'ㄷ': 'e', 'ㄸ': 'E', 'ㄹ': 'f',
    'ㅁ': 'a', 'ㅂ': 'q', 'ㅃ': 'Q', 'ㅅ': 't', 'ㅆ': 'T', 'ㅇ': 'd',
    'ㅈ': 'w', 'ㅉ': 'W', 'ㅊ': 'c', 'ㅋ': 'z', 'ㅌ': 'x', 'ㅍ': 'v', 'ㅎ': 'g',
    'ㅏ': 'k', 'ㅐ': 'o', 'ㅑ': 'i', 'ㅒ': 'O', 'ㅓ': 'j', 'ㅔ': 'p',
    'ㅕ': 'u', 'ㅖ': 'P', 'ㅗ': 'h', 'ㅘ': 'hk', 'ㅙ': 'ho', 'ㅚ': 'hl',
    'ㅛ': 'y', 'ㅜ': 'n', 'ㅝ': 'nj', 'ㅞ': 'np', 'ㅟ': 'nl', 'ㅠ': 'b',
    'ㅡ': 'm', 'ㅢ': 'ml', 'ㅣ': 'l'
};

const CHOSEONG = [
    'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];
const JUNGSEONG = [
    'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'
];
const JONGSEONG = [
    '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];

// Internal helper


function decomposeHangul(char: string): string[] {
    const code = char.charCodeAt(0);

    // Initial consonants (Jaum) only
    if (code >= 12593 && code <= 12622) {
        return [char];
    }
    // Vowels (Moum) only
    if (code >= 12623 && code <= 12643) {
        return [char];
    }

    // Complete Hangul Syllables
    if (code >= 0xAC00 && code <= 0xD7A3) {
        const offset = code - 0xAC00;
        const jongIndex = offset % 28;
        const jungIndex = Math.floor((offset % 588) / 28);
        const choIndex = Math.floor(offset / 588);

        const result = [CHOSEONG[choIndex], JUNGSEONG[jungIndex]];
        if (jongIndex > 0) {
            result.push(JONGSEONG[jongIndex]);
        }
        return result;
    }

    // Not Hangul
    return [];
}

// Convert complex vowels/consonants to keystrokes
// e.g., ㅘ -> ㅗ + ㅏ -> h + k
// ㄳ -> ㄱ + ㅅ -> r + t
function expandJamoToKeys(jamo: string): string[] {
    // Complex vowels
    const complexVowels: Record<string, string[]> = {
        'ㅘ': ['ㅗ', 'ㅏ'], 'ㅙ': ['ㅗ', 'ㅐ'], 'ㅚ': ['ㅗ', 'ㅣ'],
        'ㅝ': ['ㅜ', 'ㅓ'], 'ㅞ': ['ㅜ', 'ㅔ'], 'ㅟ': ['ㅜ', 'ㅣ'],
        'ㅢ': ['ㅡ', 'ㅣ']
    };
    // Complex consonants (only for Jongseong usually, but let's handle generic)
    const complexConsonants: Record<string, string[]> = {
        'ㄳ': ['ㄱ', 'ㅅ'], 'ㄵ': ['ㄴ', 'ㅈ'], 'ㄶ': ['ㄴ', 'ㅎ'],
        'ㄺ': ['ㄹ', 'ㄱ'], 'ㄻ': ['ㄹ', 'ㅁ'], 'ㄼ': ['ㄹ', 'ㅂ'],
        'ㄽ': ['ㄹ', 'ㅅ'], 'ㄾ': ['ㄹ', 'ㅌ'], 'ㄿ': ['ㄹ', 'ㅍ'],
        'ㅀ': ['ㄹ', 'ㅎ'], 'ㅄ': ['ㅂ', 'ㅅ']
        // Double consonants like ㄲ are Shift + Key, not two keys, usually.
        // In 2-set, ㄲ is Shift+r (R).
    };

    if (complexVowels[jamo]) return complexVowels[jamo];
    if (complexConsonants[jamo]) return complexConsonants[jamo];
    return [jamo];
}

export function getFingerForChar(targetChar: string, userCharSoFar: string): KeyInfo | null {
    // 1. Check if target is Hangul
    const isTargetHangul = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(targetChar);

    if (isTargetHangul) {
        const targetParts = decomposeHangul(targetChar);
        let userParts: string[] = [];
        if (userCharSoFar) {
            userParts = decomposeHangul(userCharSoFar);
        }

        // Expand complex jamos into individual keystrokes (e.g. ㅘ -> ㅗ, ㅏ or h, k)
        // Wait, standard 2-Set input allows typing 'h' 'k' for 'hk' (ㅘ).
        // Let's flatten to key-sequence
        const flatTargetKeys: string[] = [];
        targetParts.forEach(part => {
            const keys = expandJamoToKeys(part);
            // Now map jamos to English keys
            keys.forEach(k => {
                if (HANGUL_MAP[k]) flatTargetKeys.push(HANGUL_MAP[k]);
                // If not found in map, maybe it's already a basic key?
            });
        });

        const flatUserKeys: string[] = [];
        userParts.forEach(part => {
            const keys = expandJamoToKeys(part);
            keys.forEach(k => {
                if (HANGUL_MAP[k]) flatUserKeys.push(HANGUL_MAP[k]);
            });
        });

        // Compare length to find next key
        if (flatUserKeys.length < flatTargetKeys.length) {
            const nextKeyChar = flatTargetKeys[flatUserKeys.length];
            return ANSI_MAP[nextKeyChar] ? { ...ANSI_MAP[nextKeyChar], char: nextKeyChar, keyLabel: nextKeyChar.toUpperCase() } : null;
        } else {
            // Already typed fully? Or mismatched.
            // If mismatched, standard behavior is usually to correct the first error.
            // But here we just assume we want the *next* logical key.
            return null; // Logic is tricky if mismatch.
        }
    }

    // 2. Standard ASCII
    return ANSI_MAP[targetChar] ? { ...ANSI_MAP[targetChar], char: targetChar } : null;
}
