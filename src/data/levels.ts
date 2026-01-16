export interface Quiz {
    id: string;
    question: string;
    options: string[];
    answer: string; // The correct option text
    explanation: string;
}

export interface LevelData {
    id: string; // '0', '1', etc.
    title: string;
    description: string;
    concept: {
        title: string;
        content: string; // Markdown supported
    };
    missionCode: string; // The code to type
    quizzes: Quiz[];
}

export const LEVELS: LevelData[] = [
    {
        id: '0',
        title: "Level 0: 환경 & 타이핑 적응",
        description: "코드 타이핑에 익숙해지고, 기본 기호와 줄바꿈 감각을 익힙니다.",
        concept: {
            title: "파이썬과의 첫 만남",
            content: `[Level 0: 환경 & 타이핑 적응]

[파이썬과의 첫 만남]

**핵심 문법:**
- print(): 화면에 글자나 숫자를 출력합니다.
- 문자열: 따옴표("" 또는 '')로 감싼 글자입니다.
- 주석 (#): # 뒤에 적은 내용은 실행되지 않고 설명으로 남습니다.

**목표:**
- 기호 (), ""와 줄바꿈에 익숙해져 보세요.
`
        },
        missionCode: `print("Hello, Python!")
print(123)
# 이것은 주석입니다. 컴퓨터는 이 줄을 무시해요!`,
        quizzes: [
            {
                id: '0-1',
                question: "#으로 시작하는 줄은 언제 실행될까요?",
                options: ["항상 실행된다", "실행되지 않는다 (주석)", "에러가 발생한다", "마지막에 실행된다"],
                answer: "실행되지 않는다 (주석)",
                explanation: "주석(#)은 프로그래머를 위한 메모이며, 컴퓨터는 이를 무시하고 실행하지 않습니다."
            },
            {
                id: '0-2',
                question: "print()의 역할은 무엇인가요?",
                options: ["저장하기", "화면에 출력하기", "계산하기", "입력받기"],
                answer: "화면에 출력하기",
                explanation: "print() 함수는 괄호 안의 내용을 화면에 보여주는 역할을 합니다."
            }
        ]
    },
    {
        id: '1',
        title: "Level 1: 변수와 자료형",
        description: "데이터를 저장하고 사용하는 변수의 개념을 이해합니다.",
        concept: {
            title: "데이터를 담는 그릇, 변수",
            content: `[Level 1: 변수와 자료형]

[데이터를 담는 그릇, 변수]

**핵심 문법:**
- 변수 선언: name = "Alex" 처럼 값을 저장합니다.
- 자료형 (Type):
  - int: 정수 (예: 1, 10)
  - float: 실수 (예: 3.14, 172.5)
  - str: 문자열 (예: "Hello")
  - bool: 참/거짓 (Trye/False)

**목표:**
- 변수에 값을 담고, print로 확인해봅니다.
- (Tip: Tab 키를 누르면 4칸 띄어쓰기가 입력됩니다)
`
        },
        missionCode: `age = 17          # 나이는 숫자로
height = 172.5    # 키는 소수점이 있는 숫자로
name = "Alex"     # 이름은 문자열로
is_student = True # 학생 여부는 참/거짓으로

print(age, height, name, is_student)`,
        quizzes: [
            {
                id: '1-1',
                question: "변수는 왜 필요한가요?",
                options: ["데이터를 저장하고 재사용하기 위해", "코드를 길게 만들기 위해", "화면 색을 바꾸기 위해", "파이썬 실행 속도를 늦추기 위해"],
                answer: "데이터를 저장하고 재사용하기 위해",
                explanation: "변수는 값을 저장해두고 필요할 때마다 꺼내 쓰기 위해 사용합니다."
            },
            {
                id: '1-2',
                question: 'age = "17" 과 age = 17 의 차이점은?',
                options: ["차이 없다", "앞은 문자열, 뒤는 숫자", "앞은 숫자, 뒤는 문자열", "둘 다 에러 발생"],
                answer: "앞은 문자열, 뒤는 숫자",
                explanation: "따옴표로 감싸면 문자열(str)이고, 없으면 숫자(int)로 인식됩니다."
            }
        ]
    },
    {
        id: '2',
        title: "Level 2: 연산자 & 입력",
        description: "계산과 사용자 입력을 처리하는 방법을 배웁니다.",
        concept: {
            title: "계산하고 소통하기",
            content: `[Level 2: 연산자 & 입력]

[계산하고 소통하기]

**핵심 문법:**
- 산술 연산자: +, -, *, /
- input(): 사용자로부터 입력을 받습니다.
- int(): 입력받은 문자열을 숫자로 변환합니다.

**주의:** input()으로 받은 값은 항상 문자열입니다. 계산하려면 숫자로 바꿔야 해요!
`
        },
        missionCode: `a = int(input("Enter a number: ")) # 입력을 정수로 변환
b = int(input("Enter another number: "))

print(a + b) # 두 수의 합을 출력`,
        quizzes: [
            {
                id: '2-1',
                question: "input() 결과를 바로 덧셈하면 안 되는 이유는?",
                options: ["컴퓨터가 덧셈을 못해서", "입력값이 문자열이라서 이어붙이기(concat)가 되기 때문", "에러가 나기 때문", "input은 뺄셈만 가능해서"],
                answer: "입력값이 문자열이라서 이어붙이기(concat)가 되기 때문",
                explanation: "input('1') + input('2')는 숫자 3이 아니라 문자열 '12'가 됩니다."
            },
            {
                id: '2-2',
                question: "문자열을 정수로 바꾸는 함수는?",
                options: ["str()", "float()", "int()", "change()"],
                answer: "int()",
                explanation: "int()는 문자열이나 실수를 정수(integer)로 변환합니다."
            }
        ]
    },
    {
        id: '3',
        title: "Level 3: 조건문 (if)",
        description: "상황에 따라 다른 코드를 실행하는 흐름 제어를 익힙니다.",
        concept: {
            title: "만약에... 라면?",
            content: `[Level 3: 조건문 (if)]

[만약에... 라면?]

**핵심 문법:**
- if: 조건이 참이면 실행
- elif: 위의 조건이 거짓이고, 이 조건이 참이면 실행
- else: 모든 조건이 거짓이면 실행
- 들여쓰기(Indentation): 파이썬에서는 들여쓰기가 문법의 일부입니다!
`
        },
        missionCode: `score = int(input("Score: "))

if score >= 90:    # 90점 이상이면
    print("A")
elif score >= 80:  # 90점 미만이고 80점 이상이면
    print("B")
else:              # 그 외의 경우
    print("C")`,
        quizzes: [
            {
                id: '3-1',
                question: "elif는 언제 사용하나요?",
                options: ["항상 맨 처음에", "조건을 추가로 검사할 때", "무조건 실행할 때", "반복할 때"],
                answer: "조건을 추가로 검사할 때",
                explanation: "if 조건이 아닐 때, 다른 조건을 한 번 더 확인할 때 사용합니다 (Else If)."
            },
            {
                id: '3-2',
                question: "파이썬에서 들여쓰기를 틀리면?",
                options: ["아무 일도 안 일어난다", "보기에만 안 좋다", "IndentationError가 발생한다", "자동으로 고쳐진다"],
                answer: "IndentationError가 발생한다",
                explanation: "파이썬은 들여쓰기로 코드 블록을 구분하므로, 들여쓰기가 틀리면 에러가 발생합니다."
            }
        ]
    },
    {
        id: '4',
        title: "Level 4: 반복문 (for / while)",
        description: "반복적인 작업을 효율적으로 자동화합니다.",
        concept: {
            title: "컴퓨터에게 반복 시키기",
            content: `[Level 4: 반복문 (for / while)]

[컴퓨터에게 반복 시키기]

**핵심 문법:**
- for: 정해진 횟수나 범위만큼 반복 (range())
- while: 조건이 참일 동안 계속 반복
- 무한 루프: 조건이 항상 참이면 영원히 멈추지 않으니 조심하세요!
`
        },
        missionCode: `for i in range(1, 6): # 1부터 5까지 반복
    print(i)

count = 0
while count < 3:      # count가 3보다 작은 동안 반복
    print("Hello")
    count += 1        # count를 1씩 증가`,
        quizzes: [
            {
                id: '4-1',
                question: "for와 while의 주된 차이점은?",
                options: ["차이 없다", "for는 횟수/범위, while은 조건 기반", "for는 느리고 while은 빠르다", "while은 사용하지 않는다"],
                answer: "for는 횟수/범위, while은 조건 기반",
                explanation: "for는 리스트나 범위(range)를 순회할 때, while은 특정 상태가 될 때까지 반복할 때 주로 씁니다."
            },
            {
                id: '4-2',
                question: "while 문에서 종료 조건을 안 만들면?",
                options: ["자동으로 10번만 실행됨", "무한 루프에 빠져 프로그램이 멈추지 않음", "에러 발생", "컴퓨터가 꺼짐"],
                answer: "무한 루프에 빠져 프로그램이 멈추지 않음",
                explanation: "Loop가 끝나지 않아 프로그램이 응답 없음 상태가 될 수 있습니다."
            }
        ]
    },
    {
        id: '5',
        title: "Level 5: 리스트 (List)",
        description: "여러 데이터를 하나의 변수로 관리합니다.",
        concept: {
            title: "데이터 기차, 리스트",
            content: `[Level 5: 리스트 (List)]

[데이터 기차, 리스트]

**핵심 문법:**
- []: 리스트 생성
- append(): 데이터 추가
- len(): 데이터 개수(길이) 확인
- 인덱스: 0부터 시작하는 순서 번호
`
        },
        missionCode: `numbers = [1, 2, 3] # 리스트 생성
numbers.append(4)   # 4를 리스트 끝에 추가

print(numbers)
print(len(numbers)) # 리스트 길이 출력`,
        quizzes: [
            {
                id: '5-1',
                question: "리스트의 첫 번째 항목의 인덱스는?",
                options: ["1", "0", "-1", "A"],
                answer: "0",
                explanation: "프로그래밍에서 대부분의 숫자는 0부터 셉니다 (Zero-based indexing)."
            },
            {
                id: '5-2',
                question: "리스트에 항목을 추가하는 함수는?",
                options: ["add()", "plus()", "append()", "insert()"],
                answer: "append()",
                explanation: "append()는 리스트의 맨 뒤에 새로운 항목을 덧붙입니다."
            }
        ]
    },
    {
        id: '6',
        title: "Level 6: 함수 (Function)",
        description: "코드를 재사용 가능한 부품으로 만듭니다.",
        concept: {
            title: "마법 상자, 함수",
            content: `[Level 6: 함수 (Function)]

[마법 상자, 함수]

**핵심 문법:**
- def: 함수 정의 시작
- return: 함수의 결과값을 반환하고 종료
- 매개변수: 함수에 전달하는 입력값
`
        },
        missionCode: `def add(a, b):     # 두 수를 더하는 함수 정의
    return a + b   # 결과를 반환

result = add(3, 5) # 함수 호출
print(result)`,
        quizzes: [
            {
                id: '6-1',
                question: "return의 역할은 무엇인가요?",
                options: ["함수를 다시 시작하기", "결과를 반환하고 함수 종료하기", "화면에 출력하기", "에러 내기"],
                answer: "결과를 반환하고 함수 종료하기",
                explanation: "함수가 계산한 최종 값을 함수를 호출한 곳으로 돌려주는 역할을 합니다."
            },
            {
                id: '6-2',
                question: "함수를 사용하는 가장 큰 이유는?",
                options: ["코드를 재사용하고 정리하기 위해", "멋있어 보여서", "파일 용량을 늘리기 위해", "실행을 느리게 하려고"],
                answer: "코드를 재사용하고 정리하기 위해",
                explanation: "반복되는 코드를 함수로 묶어두면 유지보수가 쉽고 재사용이 간편합니다."
            }
        ]
    },
    {
        id: '7',
        title: "Level 7: 문자열 다루기",
        description: "텍스트 데이터를 자유자재로 다룹니다.",
        concept: {
            title: "텍스트 마스터하기",
            content: `[Level 7: 문자열 다루기]

[텍스트 마스터하기]

**핵심 문법:**
- .lower(), .upper(): 소문자/대문자 변환
- f-string: f"변수: {x}" 형태로 문자열 안에 변수 넣기
- len(): 문자열 길이
`
        },
        missionCode: `text = "Hello World"
print(text.lower())            # 모두 소문자로 변환
print(f"Length: {len(text)}")  # 길이와 함께 출력`,
        quizzes: [
            {
                id: '7-1',
                question: "f-string의 장점은?",
                options: ["색깔이 예쁘다", "문자열 안에 변수를 쉽게 넣을 수 있다", "자동으로 번역해준다", "계산이 더 빠르다"],
                answer: "문자열 안에 변수를 쉽게 넣을 수 있다",
                explanation: "변수 값을 문자열과 합칠 때 + 기호 없이 직관적으로 작성할 수 있습니다."
            },
            {
                id: '7-2',
                question: "문자열도 리스트처럼 인덱싱이 가능한가요?",
                options: ["아니요", "네, 가능합니다", "숫자만 가능합니다", "영어만 가능합니다"],
                answer: "네, 가능합니다",
                explanation: "문자열도 문자들이 순서대로 나열된 것이므로 text[0]처럼 접근할 수 있습니다."
            }
        ]
    },
    {
        id: '8',
        title: "Level 8: 미니 프로젝트",
        description: "배운 내용을 종합하여 성적 관리 프로그램을 만듭니다.",
        concept: {
            title: "종합 선물 세트",
            content: `[Level 8: 미니 프로젝트]

[종합 선물 세트]

**사용 기술:**
- while: 무한 반복 (입력 계속 받기)
- if/break: 종료 조건 ('q' 입력 시)
- list/append: 점수 저장
- sum/len: 평균 계산
`
        },
        missionCode: `scores = []

while True:
    score = input("Enter score (q to quit): ")
    if score == 'q':     # 'q'를 입력하면
        break            # 반복문 종료
    scores.append(int(score))

print("Average:", sum(scores) / len(scores)) # 평균 계산`,
        quizzes: [
            {
                id: '8-1',
                question: "위 코드에서 break의 역할은?",
                options: ["코드를 망가뜨린다", "반복문을 즉시 종료한다", "잠시 쉰다", "점수를 삭제한다"],
                answer: "반복문을 즉시 종료한다",
                explanation: "while True로 도는 무한 루프를 탈출하기 위해 사용합니다."
            },
            {
                id: '8-2',
                question: "이 코드를 함수로 바꿀 수 있을까요?",
                options: ["절대 불가능하다", "네, 기능별로 함수화하면 더 좋습니다", "파이썬은 함수를 지원하지 않는다", "돈을 내야 가능하다"],
                answer: "네, 기능별로 함수화하면 더 좋습니다",
                explanation: "입력 부분, 계산 부분 등을 함수로 나누면 구조가 더 깔끔해집니다."
            }
        ]
    }
];
