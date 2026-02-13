export interface CoreSentence {
    text: string;
    explanation: string;
}

export interface BossData {
    id: string;
    name: string;
    title: string;
    hp: number;
    maxHp: number;
    image: string;
    color: string;
    description: string;
    phaseWords: string[]; // Shield words
    coreSentences: CoreSentence[]; // Array of unique sentences for thresholds
}

export const BOSSES: BossData[] = [
    {
        id: 'syntax_beast',
        name: '구문 분석의 야수',
        title: '신택스 에러 (Syntax Error)',
        hp: 100,
        maxHp: 100,
        image: '/bosses/syntax_beast.png',
        color: 'from-blue-600 to-cyan-500',
        description: '부정확한 들여쓰기와 빠진 괄호를 먹고 자라는 구문의 야수입니다.',
        phaseWords: ['indentation', 'colon', 'parenthesis', 'comma', 'bracket', 'syntax'],
        coreSentences: [
            {
                text: 'def calculate_syntax_error(): pass',
                explanation: '파이썬의 함수 정의 기본형입니다. "def"는 정의를 나타내며, "pass"는 나중에 코드를 채우기 위한 빈 문장을 의미합니다.'
            },
            {
                text: 'if True: print("Syntax Correct")',
                explanation: '조건문의 기본 구조입니다. 콜론(:)과 들여쓰기가 매우 중요하며, 하나라도 틀리면 문법 에러가 발생합니다.'
            },
            {
                text: 'try: x = 1 / 0 except: pass',
                explanation: '예외 처리(Error Handling) 구문입니다. 에러가 발생할 것 같은 코드를 try 안에 넣고, 발생 시 처리법을 except에 적습니다.'
            }
        ]
    },
    {
        id: 'binary_reaper',
        name: '바이너리 사신',
        title: '메모리 릭 (Memory Leak)',
        hp: 150,
        maxHp: 150,
        image: '/bosses/binary_reaper.png',
        color: 'from-red-600 to-purple-600',
        description: '정리되지 않은 가비지 컬렉션을 틈타 메모리를 잠식하는 사신입니다.',
        phaseWords: ['memory', 'pointer', 'allocation', 'buffer', 'overflow', 'null'],
        coreSentences: [
            {
                text: 'while True: data = bytearray(1024 * 1024)',
                explanation: '시스템 메모리를 1MB씩 계속해서 점유하는 위험한 무한 루프입니다. 적절한 종료 조건이 필수적이죠!'
            },
            {
                text: 'import gc; gc.collect()',
                explanation: '가비지 컬렉터(Garbage Collector)를 강제로 실행하는 코드입니다. 사용하지 않는 메모리를 시스템에 반환합니다.'
            },
            {
                text: 'with open("large_file.db") as f: data = f.read()',
                explanation: '파일 오픈 시 "with" 문을 사용하면 사용이 끝난 후 자동으로 파일을 닫아 메모리 누수를 방지해줍니다.'
            }
        ]
    },
    {
        id: 'infinite_void',
        name: '무한의 공허',
        title: '무한 루프 (Infinite Loop)',
        hp: 200,
        maxHp: 200,
        image: '/bosses/infinite_void.png',
        color: 'from-purple-600 to-black',
        description: '종료 조건을 찾지 못하고 영원히 반복되는 시간의 소용돌이입니다.',
        phaseWords: ['iteration', 'break', 'continue', 'condition', 'yield', 'loop'],
        coreSentences: [
            {
                text: 'for i in iter(int, 1): continue',
                explanation: '0이 1이 될 때까지 무한히 반복하는 교묘한 구문입니다. 루프를 빠져나갈 탈출구가 없습니다!'
            },
            {
                text: 'while condition: if exit_request: break',
                explanation: '무한 루프를 방지하는 정석적인 방법입니다. 특정 조건이 만족되었을 때 "break"를 통해 즉시 탈출합니다.'
            },
            {
                text: 'return [x for x in list if x > 0]',
                explanation: '리스트 컴프리헨션(List Comprehension)입니다. 반복문을 한 줄로 작성해 효율적이고 가독성 좋게 데이터를 필터링합니다.'
            }
        ]
    }
];
