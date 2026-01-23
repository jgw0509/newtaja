export interface Quiz {
    id: string;
    question: string;
    options: string[];
    answer: string;
    explanation: string;
}

export interface LevelData {
    id: string;
    title: string;
    description: string;
    concept: {
        title: string;
        content: string;
    };
    missionCode: string;
    quizzes: Quiz[];
}

export const PYTHON_LEVELS: LevelData[] = [
    // --- Basic (Lv.0 ~ Lv.10) ---
    {
        id: '0',
        title: "Lv.0: 코딩 타자 적응",
        description: "기본적인 출력문과 주석, 줄바꿈을 연습합니다.",
        concept: {
            title: "파이썬 시작하기",
            content: `[Lv.0: 코딩 타자 적응]

**핵심 문법:**
- print("Hello"): 화면에 글자를 출력합니다.
- #: 주석입니다. 컴퓨터는 이 줄을 무시합니다.
- 줄바꿈과 괄호 (), 따옴표 ""의 위치에 주의하세요.

**목표:**
오타 없이 정확하게 코드를 입력해보세요.
`
        },
        missionCode: `print("Hello Python")
# comment`,
        quizzes: [
            {
                id: '0-1',
                question: "# 기호의 의미는?",
                options: ["반복", "출력", "주석(설명)", "종료"],
                answer: "주석(설명)",
                explanation: "# 뒤의 내용은 실행되지 않습니다."
            }
        ]
    },
    {
        id: '1',
        title: "Lv.1: 변수 개념",
        description: "변수를 선언하고 값을 재할당하는 방법을 배웁니다.",
        concept: {
            title: "데이터 저장소",
            content: `[Lv.1: 변수 개념]

**핵심 문법:**
- x = 10: x라는 이름의 상자에 10을 넣습니다.
- = 는 '같다'가 아니라 '대입한다'는 뜻입니다.

**목표:**
변수를 만들고 값을 변경해보세요.
`
        },
        missionCode: `x = 10
x = x + 5
print(x)`,
        quizzes: [
            {
                id: '1-1',
                question: "x = x + 5의 의미는?",
                options: ["수학적으로 불가능하다", "x 값에 5를 더해서 다시 x에 저장한다", "x와 x+5가 같다", "에러가 발생한다"],
                answer: "x 값에 5를 더해서 다시 x에 저장한다",
                explanation: "오른쪽의 계산 결과를 왼쪽 변수에 덮어씁니다."
            }
        ]
    },
    {
        id: '2',
        title: "Lv.2: 자료형",
        description: "정수, 실수, 문자열 등 다양한 데이터 타입을 알아봅니다.",
        concept: {
            title: "데이터의 종류",
            content: `[Lv.2: 자료형]

**핵심 자료형:**
- int: 정수 (1, -5)
- float: 실수 (3.14, 0.5)
- str: 문자열 ("Hello")
- bool: 참/거짓 (True/False)

type() 함수로 자료형을 확인할 수 있습니다.
`
        },
        missionCode: `a = 10      # int
b = 3.14    # float
c = "Text"  # str
d = True    # bool
print(type(a), type(b))`,
        quizzes: [
            {
                id: '2-1',
                question: "3.14의 자료형은?",
                options: ["int", "float", "str", "bool"],
                answer: "float",
                explanation: "소수점이 있는 숫자는 float(부동소수점)입니다."
            }
        ]
    },
    {
        id: '3',
        title: "Lv.3: 산술 연산자",
        description: "더하기, 빼기 등 수학 연산을 수행합니다.",
        concept: {
            title: "계산기 만들기",
            content: `[Lv.3: 산술 연산자]

**주요 연산자:**
- + (더하기), - (빼기)
- * (곱하기), / (나누기)
- // (몫), % (나머지)

몫과 나머지는 알고리즘에서 매우 자주 쓰입니다!
`
        },
        missionCode: `a = 10
b = 3
print(a + b)
print(a // b) # 몫
print(a % b)  # 나머지`,
        quizzes: [
            {
                id: '3-1',
                question: "10 % 3 의 결과는?",
                options: ["3.33", "3", "1", "0"],
                answer: "1",
                explanation: "10을 3으로 나누면 몫은 3이고 나머지는 1입니다."
            }
        ]
    },
    {
        id: '4',
        title: "Lv.4: 입력 처리",
        description: "사용자로부터 데이터를 입력받습니다.",
        concept: {
            title: "사용자와 대화하기",
            content: `[Lv.4: 입력 처리]

**핵심 문법:**
- input(): 키보드 입력을 받습니다. 무조건 문자열(str)로 받습니다.
- int(input()): 숫자로 계산하려면 변환(형변환)이 필요합니다.

**주의:**
input()만 쓰면 "10" + "20" = "1020"이 됩니다.
`
        },
        missionCode: `name = input("Name: ")
age = int(input("Age: "))
print(name, age + 1)`,
        quizzes: [
            {
                id: '4-1',
                question: "input()으로 100을 입력받으면 자료형은?",
                options: ["int (정수)", "str (문자열)", "float (실수)", "bool"],
                answer: "str (문자열)",
                explanation: "input() 함수는 항상 문자열 형태로 데이터를 반환합니다."
            }
        ]
    },
    {
        id: '5',
        title: "Lv.5: 비교 연산자",
        description: "크다, 작다, 같다를 비교하여 참/거짓을 판단합니다.",
        concept: {
            title: "참일까 거짓일까?",
            content: `[Lv.5: 비교 연산자]

**연산자:**
- == (같다), != (다르다)
- > (크다), < (작다)
- >=, <= (크거나/작거나 같다)

결과는 항상 True 또는 False입니다.
`
        },
        missionCode: `x = 10
y = 20
print(x == y) # False
print(x < y)  # True`,
        quizzes: [
            {
                id: '5-1',
                question: "같지 않음을 나타내는 연산자는?",
                options: ["==", "=", "!=", "<>"],
                answer: "!=",
                explanation: "!= 기호가 '같지 않다'를 의미합니다."
            }
        ]
    },
    {
        id: '6',
        title: "Lv.6: if 조건문",
        description: "조건에 따라 다른 코드를 실행합니다.",
        concept: {
            title: "갈림길 만들기",
            content: `[Lv.6: if 조건문]

**구조:**
if 조건:
    실행할 코드 (들여쓰기 필수!)
else:
    조건이 거짓일 때 실행할 코드

파이썬에서 들여쓰기(Tab/Space 4칸)는 문법의 일부입니다.
`
        },
        missionCode: `score = 80
if score >= 60:
    print("Pass")
else:
    print("Fail")`,
        quizzes: [
            {
                id: '6-1',
                question: "if 문 아래의 코드는 어떻게 구분하나요?",
                options: ["괄호 {}", "들여쓰기(Indentation)", "세미콜론 ;", "마침표 ."],
                answer: "들여쓰기(Indentation)",
                explanation: "파이썬은 들여쓰기로 코드 블록을 구분합니다."
            }
        ]
    },
    {
        id: '7',
        title: "Lv.7: elif 다중 조건",
        description: "여러 가지 조건을 순서대로 검사합니다.",
        concept: {
            title: "선택지가 여러 개일 때",
            content: `[Lv.7: elif]

**구조:**
if 조건1:
elif 조건2:
elif 조건3:
else:

위에서부터 차례대로 검사하다가 참인 곳 하나만 실행됩니다.
`
        },
        missionCode: `rank = 1
if rank == 1:
    print("Gold")
elif rank == 2:
    print("Silver")
else:
    print("Bronze")`,
        quizzes: [
            {
                id: '7-1',
                question: "elif는 언제 실행되나요?",
                options: ["항상", "위의 if 조건이 거짓이고 내 조건이 참일 때", "위의 if 조건이 참일 때", "else 뒤에"],
                answer: "위의 if 조건이 거짓이고 내 조건이 참일 때",
                explanation: "앞선 조건이 맞지 않을 때 추가적인 조건을 검사하는 역할입니다."
            }
        ]
    },
    {
        id: '8',
        title: "Lv.8: for 반복문",
        description: "정해진 횟수만큼 코드를 반복합니다.",
        concept: {
            title: "반복의 마법",
            content: `[Lv.8: for 반복문]

**핵심 문법:**
- range(시작, 끝): 시작부터 끝-1 까지 숫자를 만듭니다.
- for i in range(5): 0, 1, 2, 3, 4 (총 5번)

반복문을 쓰면 100줄의 코드를 2줄로 줄일 수 있습니다.
`
        },
        missionCode: `for i in range(3):
    print("Repeat", i)

# 1부터 5까지
for x in range(1, 6):
    print(x)`,
        quizzes: [
            {
                id: '8-1',
                question: "range(1, 4)가 만들어내는 숫자는?",
                options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "1, 4"],
                answer: "1, 2, 3",
                explanation: "끝 번호는 포함되지 않습니다 (4 미만)."
            }
        ]
    },
    {
        id: '9',
        title: "Lv.9: while 반복문",
        description: "조건이 만족하는 동안 계속 반복합니다.",
        concept: {
            title: "끝날 때까지 끝난 게 아니다",
            content: `[Lv.9: while 반복문]

**핵심 문법:**
while 조건:
    실행 코드
    조건 변경 (중요!)

조건을 바꾸지 않으면 영원히 멈추지 않는 '무한 루프'에 빠집니다.
`
        },
        missionCode: `count = 5
while count > 0:
    print(count)
    count = count - 1
print("Launch!")`,
        quizzes: [
            {
                id: '9-1',
                question: "while 문을 쓸 때 주의할 점은?",
                options: ["들여쓰기 금지", "무한 루프에 빠지지 않도록 종료 조건 확인", "if 문과 함께 사용 금지", "변수 사용 금지"],
                answer: "무한 루프에 빠지지 않도록 종료 조건 확인",
                explanation: "종료 조건이 없으면 프로그램이 멈추지 않고 계속 실행됩니다."
            }
        ]
    },
    {
        id: '10',
        title: "Lv.10: 종합 기초 미션",
        description: "조건문과 반복문을 조합하여 문제를 해결합니다.",
        concept: {
            title: "기초 마스터",
            content: `[Lv.10: 종합 기초]

지금까지 배운 if와 for를 섞어서 사용해봅시다.
1부터 10까지 숫자 중 짝수만 출력하는 프로그램을 만듭니다.

**힌트:**
나머지 연산자(%)를 사용해서 2로 나눈 나머지가 0인지 확인하세요.
`
        },
        missionCode: `for i in range(1, 11):
    if i % 2 == 0:
        print(i)`,
        quizzes: [
            {
                id: '10-1',
                question: "i % 2 == 0 의 의미는?",
                options: ["i는 홀수다", "i는 짝수다", "i는 2다", "i는 0이다"],
                answer: "i는 짝수다",
                explanation: "2로 나눈 나머지가 0이라는 것은 짝수를 의미합니다."
            }
        ]
    },

    // --- Intermediate Entry (Lv.11 ~ Lv.20) ---
    {
        id: '11',
        title: "Lv.11: 리스트 기본",
        description: "여러 데이터를 순서대로 저장하는 리스트를 배웁니다.",
        concept: {
            title: "데이터 줄 세우기",
            content: `[Lv.11: 리스트]

**문법:**
- nums = [1, 2, 3]
- nums.append(4): 뒤에 추가
- nums[0]: 첫 번째 요소 가져오기 (인덱싱)
`
        },
        missionCode: `fruits = ["apple", "banana"]
fruits.append("cherry")
print(fruits[0])
print(fruits)`,
        quizzes: [
            {
                id: '11-1',
                question: "리스트에 항목을 추가하는 메소드는?",
                options: ["push()", "add()", "append()", "insert()"],
                answer: "append()",
                explanation: "파이썬 리스트에서는 append()를 사용합니다."
            }
        ]
    },
    {
        id: '12',
        title: "Lv.12: 리스트 반복",
        description: "리스트의 모든 요소를 하나씩 꺼내서 처리합니다.",
        concept: {
            title: "하나씩 꺼내 쓰기",
            content: `[Lv.12: 리스트 반복]

**구조:**
for item in list:
    print(item)

리스트 안에 있는 개수만큼 자동으로 반복합니다.
`
        },
        missionCode: `nums = [10, 20, 30]
total = 0
for n in nums:
    total = total + n
print(total)`,
        quizzes: [
            {
                id: '12-1',
                question: "for x in [1, 2, 3]: 에서 x에는 무엇이 들어가나요?",
                options: ["1, 2, 3이 순서대로", "인덱스(0, 1, 2)", "리스트 전체", "아무것도 안 들어감"],
                answer: "1, 2, 3이 순서대로",
                explanation: "리스트의 요소가 순서대로 변수에 대입됩니다."
            }
        ]
    },
    {
        id: '13',
        title: "Lv.13: 리스트 응용",
        description: "리스트의 최대값, 최소값, 합계 등을 구합니다.",
        concept: {
            title: "편리한 함수들",
            content: `[Lv.13: 리스트 응용]

**내장 함수:**
- max(): 최대값
- min(): 최소값
- sum(): 합계
- len(): 개수(길이)
`
        },
        missionCode: `scores = [80, 95, 70]
print("Max:", max(scores))
print("Min:", min(scores))
print("Sum:", sum(scores))`,
        quizzes: [
            {
                id: '13-1',
                question: "리스트의 길이를 구하는 함수는?",
                options: ["length()", "size()", "count()", "len()"],
                answer: "len()",
                explanation: "length의 줄임말인 len()을 사용합니다."
            }
        ]
    },
    {
        id: '14',
        title: "Lv.14: 문자열 인덱싱",
        description: "문자열의 특정 글자를 가져오거나 대소문자를 변환합니다.",
        concept: {
            title: "글자 가지고 놀기",
            content: `[Lv.14: 문자열]

문자열도 리스트처럼 순서(인덱스)가 있습니다.
- s[0]: 첫 글자
- s.upper(): 대문자로
- s.lower(): 소문자로
`
        },
        missionCode: `text = "Python"
print(text[0])
print(text.upper())
print(text.lower())`,
        quizzes: [
            {
                id: '14-1',
                question: "Python 문자열의 [1]번 인덱스 글자는?",
                options: ["P", "y", "t", "h"],
                answer: "y",
                explanation: "0번이 P, 1번은 y입니다."
            }
        ]
    },
    {
        id: '15',
        title: "Lv.15: 문자열 처리",
        description: "문자열을 자르거나 바꾸는 기능을 익힙니다.",
        concept: {
            title: "문자열 조작",
            content: `[Lv.15: 문자열 처리]

- split(): 공백이나 특정 문자를 기준으로 자르기 (리스트로 변환됨)
- replace(old, new): 글자 바꾸기
`
        },
        missionCode: `data = "apple,banana,grape"
print(data.split(","))

msg = "Hello World"
print(msg.replace("World", "Python"))`,
        quizzes: [
            {
                id: '15-1',
                question: "split()의 결과물 자료형은?",
                options: ["문자열(str)", "리스트(list)", "정수(int)", "실수(float)"],
                answer: "리스트(list)",
                explanation: "쪼개진 문자열들이 담긴 리스트가 반환됩니다."
            }
        ]
    },
    {
        id: '16',
        title: "Lv.16: 함수 정의",
        description: "나만의 명령어를 만드는 함수 정의를 배웁니다.",
        concept: {
            title: "코드 묶음 만들기",
            content: `[Lv.16: 함수 정의]

**문법:**
def 함수이름(매개변수):
    실행할 코드

필요할 때 이름을 불러서(Call) 사용합니다.
`
        },
        missionCode: `def greet(name):
    print("Hello", name)

greet("Alice")
greet("Bob")`,
        quizzes: [
            {
                id: '16-1',
                question: "함수를 정의하는 키워드는?",
                options: ["function", "func", "def", "define"],
                answer: "def",
                explanation: "define의 약자인 def를 사용합니다."
            }
        ]
    },
    {
        id: '17',
        title: "Lv.17: Return 값",
        description: "함수의 결과를 밖으로 내보내는 return을 이해합니다.",
        concept: {
            title: "결과 돌려주기",
            content: `[Lv.17: Return]

함수 안에서 \`return\`을 만나면:
1. 값을 반환합니다.
2. 함수가 즉시 종료됩니다.

반환된 값은 변수에 저장할 수 있습니다.
`
        },
        missionCode: `def square(x):
    return x * x

result = square(5)
print(result) # 25`,
        quizzes: [
            {
                id: '17-1',
                question: "return이 없는 함수는 무엇을 반환하나요?",
                options: ["0", "None", "Error", "False"],
                answer: "None",
                explanation: "파이썬에서는 return이 없으면 기본적으로 None을 반환합니다."
            }
        ]
    },
    {
        id: '18',
        title: "Lv.18: 변수의 범위(Scope)",
        description: "지역 변수와 전역 변수의 차이를 이해합니다.",
        concept: {
            title: "변수의 유효 범위",
            content: `[Lv.18: Scope]

- **전역 변수:** 함수 밖에서 선언, 어디서든 사용 가능
- **지역 변수:** 함수 안에서 선언, 함수 안에서만 사용 가능

함수 안에서 만든 변수는 밖에서 보이지 않습니다!
`
        },
        missionCode: `global_var = 100

def my_func():
    local_var = 10
    print(global_var + local_var)

my_func()
# print(local_var) # 이것은 에러가 납니다!`,
        quizzes: [
            {
                id: '18-1',
                question: "함수 내부 변수를 밖에서 출력하면?",
                options: ["출력된다", "NameError 발생", "None 출력", "0 출력"],
                answer: "NameError 발생",
                explanation: "지역 변수는 함수가 끝나면 사라집니다."
            }
        ]
    },
    {
        id: '19',
        title: "Lv.19: 중첩 구조",
        description: "if문 안에 for문, for문 안에 for문 등을 사용해 봅니다.",
        concept: {
            title: "상자 속의 상자",
            content: `[Lv.19: 중첩 구조]

코드 블록 안에 또 다른 코드 블록을 넣을 수 있습니다.
구구단 출력 같은 경우 반복문을 2번 중첩해서 사용합니다.
`
        },
        missionCode: `for i in range(2, 4):
    for j in range(1, 4):
        print(i, "*", j, "=", i*j)`,
        quizzes: [
            {
                id: '19-1',
                question: "2중 반복문은 총 몇 번 실행되나요?",
                options: ["바깥 횟수 + 안쪽 횟수", "바깥 횟수 * 안쪽 횟수", "안쪽 횟수만", "바깥 횟수만"],
                answer: "바깥 횟수 * 안쪽 횟수",
                explanation: "곱하기 형태로 전체 반복 횟수가 늘어납니다."
            }
        ]
    },
    {
        id: '20',
        title: "Lv.20: 중급 프로젝트",
        description: "함수와 리스트를 활용해 평균 계산기를 만듭니다.",
        concept: {
            title: "평균 구하기",
            content: `[Lv.20: 미니 프로젝트]

숫자 리스트를 받아서 평균을 구해주는 함수를 만들어보세요.
평균 = 합계 / 개수
`
        },
        missionCode: `def get_average(nums):
    return sum(nums) / len(nums)

data = [70, 80, 90]
print(get_average(data))`,
        quizzes: [
            {
                id: '20-1',
                question: "리스트가 비어있을 때 len()은?",
                options: ["None", "0", "1", "에러"],
                answer: "0",
                explanation: "빈 리스트의 길이는 0입니다. 나눗셈 시 0으로 나누기 에러(ZeroDivisionError)를 조심해야 합니다."
            }
        ]
    },

    // --- Intermediate Advanced (Lv.21 ~ Lv.25) ---
    {
        id: '21',
        title: "Lv.21: 튜플(Tuple)",
        description: "수정할 수 없는 리스트인 튜플을 배웁니다.",
        concept: {
            title: "잠긴 리스트",
            content: `[Lv.21: 튜플]

**문법:**
- t = (1, 2, 3)
- 값을 바꿀 수 없습니다 (Immutable).
- 읽기 전용 데이터에 적합합니다.
`
        },
        missionCode: `t = (1, 2, 3)
print(t[0])
# t[0] = 5  # 에러 발생!`,
        quizzes: [
            {
                id: '21-1',
                question: "튜플을 사용하는 이유는?",
                options: ["값이 바뀌면 안 되는 데이터를 보호하기 위해", "더 빨라서", "쓰기 귀찮아서", "메모리를 많이 쓰려고"],
                answer: "값이 바뀌면 안 되는 데이터를 보호하기 위해",
                explanation: "데이터 불변성을 보장해야 할 때 튜플(Tuple)을 사용합니다."
            }
        ]
    },
    {
        id: '22',
        title: "Lv.22: 딕셔너리(Dict)",
        description: "키(Key)와 값(Value) 쌍으로 데이터를 저장합니다.",
        concept: {
            title: "이름표가 있는 상자",
            content: `[Lv.22: 딕셔너리]

**문법:**
- d = {"name": "Kim", "age": 20}
- d["name"]: "Kim" 값을 가져옵니다.
- 순서가 아니라 '키'로 찾습니다.
`
        },
        missionCode: `info = {
    "name": "Tom",
    "level": 5
}
print(info["name"])
info["score"] = 100 # 추가`,
        quizzes: [
            {
                id: '22-1',
                question: "딕셔너리에서 값을 찾을 때 필요한 것은?",
                options: ["인덱스 번호", "Key (키)", "비밀번호", "함수"],
                answer: "Key (키)",
                explanation: "인덱스 대신 Key를 사용하여 Value에 접근합니다."
            }
        ]
    },
    {
        id: '23',
        title: "Lv.23: 딕셔너리 반복",
        description: "딕셔너리의 키와 값을 순회하는 방법을 배웁니다.",
        concept: {
            title: "Key와 Value 꺼내기",
            content: `[Lv.23: 딕셔너리 반복]

- .keys(): 키 목록
- .values(): 값 목록
- .items(): (키, 값) 쌍 목록
`
        },
        missionCode: `d = {"a": 1, "b": 2}
for k, v in d.items():
    print(k, v)`,
        quizzes: [
            {
                id: '23-1',
                question: ".items()가 반환하는 형태는?",
                options: ["리스트", "정수", "키와 값의 튜플", "문자열"],
                answer: "키와 값의 튜플",
                explanation: "(key, value) 형태의 튜플을 하나씩 반환합니다."
            }
        ]
    },
    {
        id: '24',
        title: "Lv.24: 집합(Set)",
        description: "중복을 허용하지 않는 집합 자료형을 배웁니다.",
        concept: {
            title: "중복 없는 모임",
            content: `[Lv.24: Set]

**특징:**
- 중복된 값이 들어갈 수 없습니다.
- 순서가 없습니다.
- {1, 2, 3} 중괄호를 씁니다 (키가 없으면 Set, 있으면 Dict).
`
        },
        missionCode: `s = {1, 1, 2, 3}
print(s) # {1, 2, 3} 중복 제거됨
s.add(4)`,
        quizzes: [
            {
                id: '24-1',
                question: "Set의 가장 큰 특징은?",
                options: ["중복 허용 안 함", "순서가 있음", "키-값 쌍", "수정 불가능"],
                answer: "중복 허용 안 함",
                explanation: "자동으로 중복을 제거해주기 때문에 고유값 찾기에 유용합니다."
            }
        ]
    },
    {
        id: '25',
        title: "Lv.25: 파일 입출력",
        description: "파일을 열고 쓰고 읽는 방법을 배웁니다.",
        concept: {
            title: "파일 다루기",
            content: `[Lv.25: 파일 I/O]

**문법:**
with open("파일", "w") as f:
    f.write("내용")

**'w'**: 쓰기 모드 (덮어쓰기)
**'r'**: 읽기 모드
with 문을 쓰면 파일을 다 쓰고 자동으로 닫아줍니다(close).
`
        },
        missionCode: `with open("data.txt", "w") as f:
    f.write("Hello File")

# 참고: 브라우저에서는 실제 파일 생성이 제한될 수 있습니다.`,
        quizzes: [
            {
                id: '25-1',
                question: "with open(...) 구문의 장점은?",
                options: ["코드가 길어진다", "파일을 자동으로 닫아준다(close)", "파일이 빨리 열린다", "아무 장점 없다"],
                answer: "파일을 자동으로 닫아준다(close)",
                explanation: "블록을 빠져나갈 때 자동으로 close()가 호출되어 안전합니다."
            }
        ]
    },

    // --- Advanced (Lv.26 ~ Lv.30) ---
    {
        id: '26',
        title: "Lv.26: 예외 처리",
        description: "에러가 발생했을 때 프로그램이 멈추지 않게 처리합니다.",
        concept: {
            title: "에러가 나도 괜찮아",
            content: `[Lv.26: try / except]

try:
    (에러가 날 수 있는 코드)
except:
    (에러 발생 시 실행할 코드)

프로그램이 강제 종료되지 않도록 방어하는 것입니다.
`
        },
        missionCode: `try:
    print(10 / 0)
except ZeroDivisionError:
    print("0으로 나눌 수 없습니다.")`,
        quizzes: [
            {
                id: '26-1',
                question: "예외 처리의 목적은?",
                options: ["에러를 숨기기 위해", "프로그램의 비정상 종료를 막기 위해", "속도를 높이기 위해", "컴퓨터를 끄기 위해"],
                answer: "프로그램의 비정상 종료를 막기 위해",
                explanation: "예상치 못한 상황에서도 프로그램이 계속 동작하도록 합니다."
            }
        ]
    },
    {
        id: '27',
        title: "Lv.27: 모듈 사용",
        description: "다른 사람들이 만든 코드를 가져와서 사용합니다.",
        concept: {
            title: "도구 상자 가져오기",
            content: `[Lv.27: import]

**import 모듈이름**

비슷한 기능(함수, 클래스)들을 모아놓은 파일입니다.
- random: 랜덤 기능
- math: 수학 기능
`
        },
        missionCode: `import math
import random

print(math.pi)
print(random.randint(1, 10))`,
        quizzes: [
            {
                id: '27-1',
                question: "수학 관련 함수를 쓰려면 어떤 모듈을 import 하나요?",
                options: ["math", "calc", "number", "random"],
                answer: "math",
                explanation: "파이썬 표준 라이브러리인 math 모듈을 사용합니다."
            }
        ]
    },
    {
        id: '28',
        title: "Lv.28: 클래스 기초",
        description: "객체 지향 프로그래밍의 기초인 클래스를 정의합니다.",
        concept: {
            title: "붕어빵 틀, 클래스",
            content: `[Lv.28: Class]

**구조:**
class 이름:
    def __init__(self):
        ...

클래스는 객체(Object)를 찍어내는 틀(설계도)입니다.
`
        },
        missionCode: `class Dog:
    def __init__(self, name):
        self.name = name

d = Dog("Buddy")
print(d.name)`,
        quizzes: [
            {
                id: '28-1',
                question: "__init__ 메소드는 언제 실행되나요?",
                options: ["객체가 생성될 때", "객체가 사라질 때", "함수를 호출할 때", "영원히 실행 안 됨"],
                answer: "객체가 생성될 때",
                explanation: "생성자(Constructor)라고 하며, 인스턴스 초기화를 담당합니다."
            }
        ]
    },
    {
        id: '29',
        title: "Lv.29: 클래스 메서드",
        description: "클래스 안에 동작(함수)을 추가합니다.",
        concept: {
            title: "행동 정의하기",
            content: `[Lv.29: Method]

클래스 안의 함수를 '메서드'라고 부릅니다.
첫 번째 매개변수 **self**는 '내 자신'을 가리킵니다.
`
        },
        missionCode: `class Counter:
    def __init__(self):
        self.count = 0
    
    def up(self):
        self.count += 1

c = Counter()
c.up()
print(c.count)`,
        quizzes: [
            {
                id: '29-1',
                question: "메서드의 첫 번째 인자 self의 의미는?",
                options: ["자기 자신(인스턴스)", "부모 클래스", "전역 변수", "아무 의미 없음"],
                answer: "자기 자신(인스턴스)",
                explanation: "메서드가 호출된 해당 객체(인스턴스) 자신을 참조합니다."
            }
        ]
    },
    {
        id: '30',
        title: "Lv.30: 최종 프로젝트",
        description: "클래스와 리스트를 활용해 학생 관리 시스템을 만듭니다.",
        concept: {
            title: "학생 관리 시스템",
            content: `[Lv.30: Final Project]

학생 객체를 만들고, 합격 여부를 판단하는 메서드를 작성해보세요.
지금까지 배운 내용의 집합체입니다.
`
        },
        missionCode: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def is_pass(self):
        return self.score >= 60

s = Student("Kim", 80)
print(s.name, s.is_pass())`,
        quizzes: [
            {
                id: '30-1',
                question: "이 과정을 모두 마친 당신의 상태는?",
                options: ["파이썬 마스터 입문", "아직 아무것도 모름", "포기", "처음부터 다시"],
                answer: "파이썬 마스터 입문",
                explanation: "축하합니다! 파이썬의 기초부터 심화까지 전 과정을 완료하셨습니다."
            }
        ]
    }
];

export const HTML_LEVELS: LevelData[] = [
    {
        id: 'html-0',
        title: "Lv.0: HTML 시작",
        description: "웹 페이지의 뼈대를 만드는 HTML의 기본 구조를 익힙니다.",
        concept: {
            title: "웹의 기본, 전설의 시작",
            content: `[Lv.0: HTML 시작]

**HTML (HyperText Markup Language)**
웹 페이지를 만들기 위한 가장 기본적인 언어입니다.

**기본 태그:**
- <html>: HTML 문서의 시작과 끝
- <head>: 제목이나 스타일 등 설정 정보
- <body>: 실제 화면에 보여지는 내용

**목표:**
HTML 기본 구조를 오타 없이 입력해보세요.
`
        },
        missionCode: `<html>
  <head>
  </head>
  <body>
    Hello HTML
  </body>
</html>`,
        quizzes: [
            {
                id: 'html-0-1',
                question: "실제 화면에 표시되는 내용은 어디에 작성하나요?",
                options: ["<head>", "<body>", "<title>", "<html>"],
                answer: "<body>",
                explanation: "<body> 태그 안에 작성된 내용만 웹 브라우저 화면에 보입니다."
            }
        ]
    },
    {
        id: 'html-1',
        title: "Lv.1: 제목과 본문",
        description: "제목(h1)과 문단(p) 태그를 사용하여 글을 작성합니다.",
        concept: {
            title: "글쓰기 태그",
            content: `[Lv.1: 제목과 본문]

**주요 태그:**
- h1 ~ h6: 제목 (Heading). 숫자가 작을수록 큽니다.
- p: 문단 (Paragraph). 일반적인 글을 쓸 때 사용합니다.

태그는 항상 <태그>로 열고 </태그>로 닫아야 합니다 (대부분).
`
        },
        missionCode: `<h1>나의 첫 웹사이트</h1>
<p>안녕하세요!</p>
<h2>자기소개</h2>
<p>HTML 배우는 중입니다.</p>`,
        quizzes: [
            {
                id: 'html-1-1',
                question: "가장 큰 제목을 나타내는 태그는?",
                options: ["<h6>", "<h0>", "<h1>", "<title>"],
                answer: "<h1>",
                explanation: "h1이 가장 크고 중요한 제목이며, h6까지 작아집니다."
            }
        ]
    },
    {
        id: 'html-2',
        title: "Lv.2: 링크와 이미지",
        description: "다른 페이지로 이동하거나 이미지를 넣는 법을 배웁니다.",
        concept: {
            title: "연결고리와 그림",
            content: `[Lv.2: a 태그와 img 태그]

**문법:**
- <a href="주소">링크 텍스트</a>: 클릭하면 이동합니다.
- <img src="이미지주소">: 이미지를 표시합니다.

img 태그는 닫는 태그(</img>)가 따로 없습니다!
`
        },
        missionCode: `<a href="https://google.com">구글로 가기</a>
<img src="logo.png">`,
        quizzes: [
            {
                id: 'html-2-1',
                question: "링크를 만들 때 사용하는 속성은?",
                options: ["src", "link", "href", "url"],
                answer: "href",
                explanation: "Hyper Reference의 약자로 href 속성에 주소를 적습니다."
            }
        ]
    },
    {
        id: 'html-3',
        title: "Lv.3: 리스트 만들기",
        description: "목록을 만드는 ul, ol, li 태그를 배웁니다.",
        concept: {
            title: "목록 정리",
            content: `[Lv.3: 리스트]

**종류:**
- ul (Unordered List): 순서 없는 목록 (점)
- ol (Ordered List): 순서 있는 목록 (1, 2, 3...)
- li (List Item): 각 항목

ul 안에 li를 여러 개 넣어서 사용합니다.
`
        },
        missionCode: `<ul>
  <li>사과</li>
  <li>바나나</li>
</ul>
<ol>
  <li>준비</li>
  <li>시작</li>
</ol>`,
        quizzes: [
            {
                id: 'html-3-1',
                question: "순서가 있는(번호가 매겨지는) 목록은?",
                options: ["<ul>", "<dl>", "<ol>", "<li>"],
                answer: "<ol>",
                explanation: "Ordered List의 약자인 <ol>을 사용합니다."
            }
        ]
    },
    {
        id: 'html-4',
        title: "Lv.4: 입력 양식 (Input)",
        description: "사용자 입력을 받는 input 태그를 알아봅니다.",
        concept: {
            title: "사용자 입력 받기",
            content: `[Lv.4: Input]

**다양한 타입:**
- <input type="text">: 글자 입력
- <input type="password">: 비밀번호 (안 보임)
- <input type="checkbox">: 체크박스
- <button>: 클릭 가능한 버튼

`
        },
        missionCode: `<input type="text" placeholder="이름">
<input type="password">
<button>로그인</button>`,
        quizzes: [
            {
                id: 'html-4-1',
                question: "비밀번호 입력 창을 만들 때 type은?",
                options: ["secret", "hide", "password", "text"],
                answer: "password",
                explanation: "type='password'로 설정하면 입력한 글자가 별표나 점으로 가려집니다."
            }
        ]
    }
];
