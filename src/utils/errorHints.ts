/**
 * 에러 메시지를 분석하여 친절한 한글 힌트로 변환하는 유틸리티
 */

export interface ErrorHint {
    type: 'syntax' | 'logic' | 'typo' | 'general';
    message: string;
    detail?: string;
}

export const analyzeError = (error: string): ErrorHint => {
    const err = error.toLowerCase();

    // 1. 문법 에러 (SyntaxError)
    if (err.includes('syntaxerror') || err.includes('indentationerror')) {
        if (err.includes('expected \':\'')) {
            return {
                type: 'syntax',
                message: "콜론(:)이 빠진 것 같아요!",
                detail: "if문이나 함수 뒤에는 꼭 콜론(:)을 붙여주세요."
            };
        }
        if (err.includes('indentation')) {
            return {
                type: 'syntax',
                message: "들여쓰기가 안 맞는 것 같아요.",
                detail: "파이썬은 들여쓰기(띄어쓰기)가 아주 중요해요! 줄을 잘 맞춰주세요."
            };
        }
        if (err.includes('eol while scanning string literal') || err.includes('unterminated string literal')) {
            return {
                type: 'syntax',
                message: "따옴표가 닫히지 않았어요!",
                detail: "글자는 항상 따옴표(' 또는 \")로 감싸줘야 해요."
            };
        }
        if (err.includes('unmatched') || err.includes('unexpected eof')) {
            return {
                type: 'syntax',
                message: "괄호가 짝이 안 맞아요.",
                detail: "열린 괄호 '(' 는 반드시 닫힌 괄호 ')' 로 닫아줘야 해요."
            };
        }
        return {
            type: 'syntax',
            message: "문법이 조금 틀린 것 같아요!",
            detail: "오타가 없는지 천천히 다시 확인해볼까요?"
        };
    }

    // 2. 이름 에러 (NameError - 오타)
    if (err.includes('nameerror')) {
        return {
            type: 'typo',
            message: "모르는 단어가 나왔어요!",
            detail: "변수 이름이나 함수 이름에 오타가 없는지 확인해주세요."
        };
    }

    // 3. 타입 에러 (TypeError)
    if (err.includes('typeerror')) {
        if (err.includes('unsupported operand type')) {
            return {
                type: 'logic',
                message: "숫자와 글자는 더할 수 없어요!",
                detail: "숫자와 글자를 같이 쓰려면 글자로 바꿔줘야 해요."
            };
        }
        return {
            type: 'logic',
            message: "자료형이 안 맞는 것 같아요.",
            detail: "올바른 종류의 데이터를 사용했는지 확인해보세요."
        };
    }

    // 4. 기타
    return {
        type: 'general',
        message: "어라? 뭔가 문제가 생겼어요.",
        detail: "코드를 다시 한 번 천천히 살펴볼까요?"
    };
};
