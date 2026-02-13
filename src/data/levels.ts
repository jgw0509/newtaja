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
        title: "Lv.0: HTML 시작하기",
        description: "웹페이지의 기본 뼈대를 만드는 법을 배웁니다.",
        concept: {
            title: "HTML이란?",
            content: `[Lv.0: HTML 시작하기]

**핵심 개념:**
- **HTML**: 웹페이지의 뼈대를 만드는 언어입니다.
- **태그(<tag>)**: 꺽쇠 괄호를 사용하여 정보를 감쌉니다.
- 대부분의 태그는 시작 태그(<tag>)와 종료 태그(</tag>)로 이루어집니다.

**목표:**
HTML의 기본 형태를 입력해보세요.`
        },
        missionCode: `<html>
  <body>
    Hello HTML
  </body>
</html>`,
        quizzes: [
            {
                id: 'html-0-1',
                question: "HTML에서 정보를 감싸는 기본 단위를 뭐라고 하나요?",
                options: ["박스", "태그", "링크", "괄호"],
                answer: "태그",
                explanation: "< > 기호를 사용하는 태그가 HTML의 기본 단위입니다."
            }
        ]
    },
    // 🟡 Lv 1 ~ 5 : 텍스트와 기본 태그
    {
        id: 'html-1',
        title: "Lv.1: 텍스트 출력과 줄바꿈",
        description: "제목(h1~h6), 본문(p), 줄바꿈(br), 구분선(hr)을 배웁니다.",
        concept: {
            title: "글쓰기의 기본",
            content: `[Lv.1: 텍스트 태그]

**주요 태그:**
- <h1> ~ <h6>: 제목 (Heading). 1이 가장 중요하고 큼.
- <p>: 문단 (Paragraph).
- <br>: 줄바꿈 (Break). 닫는 태그 없음.
- <hr>: 가로 구분선 (Horizontal Rule). 닫는 태그 없음.`
        },
        missionCode: `<h1>나의 첫 웹페이지</h1>
<hr>
<p>안녕하세요.<br>HTML을 배웁니다.</p>
<h2>소제목입니다</h2>`,
        quizzes: [
            {
                id: 'html-1-1',
                question: "줄바꿈을 할 때 사용하는 태그는?",
                options: ["<lb>", "<br>", "<p>", "<enter>"],
                answer: "<br>",
                explanation: "Line Break의 약자인 <br>을 사용합니다."
            }
        ]
    },
    {
        id: 'html-2',
        title: "Lv.2: 텍스트 강조",
        description: "글자를 굵게(strong) 하거나 기울여(em) 강조합니다.",
        concept: {
            title: "중요한 부분 표시하기",
            content: `[Lv.2: 강조 태그]

**태그:**
- <strong>: 굵게 강조 (중요한 내용)
- <em>: 기울임 강조 (강조하고 싶은 어조)
- <span>: 특별한 의미 없이 스타일을 줄 때 사용`
        },
        missionCode: `<p>이것은 <strong>매우 중요한</strong> 내용입니다.</p>
<p>이것은 <em>강조하고 싶은</em> 내용입니다.</p>
<p><span>스타일 적용</span></p>`,
        quizzes: [
            {
                id: 'html-2-1',
                question: "텍스트를 굵게 표시하고 싶을 때 사용하는 태그는?",
                options: ["<b>", "<strong>", "<bold>", "<heavy>"],
                answer: "<strong>",
                explanation: "<b>도 굵게 만들지만, <strong>은 '중요하다'는 의미를 포함합니다."
            }
        ]
    },
    {
        id: 'html-3',
        title: "Lv.3: 리스트 만들기",
        description: "순서 있는 목록(ol)과 없는 목록(ul)을 만듭니다.",
        concept: {
            title: "목록 정리",
            content: `[Lv.3: 리스트]

**구조:**
- <ul>: 순서 없는 목록 (점)
- <ol>: 순서 있는 목록 (숫자)
- <li>: 목록의 각 항목 (List Item)`
        },
        missionCode: `<h4>장보기 목록</h4>
<ul>
  <li>우유</li>
  <li>빵</li>
</ul>
<h4>할 일 순서</h4>
<ol>
  <li>씻기</li>
  <li>밥 먹기</li>
</ol>`,
        quizzes: [
            {
                id: 'html-3-1',
                question: "목록의 항목을 나타내는 태그는?",
                options: ["<list>", "<li>", "<ul>", "<item>"],
                answer: "<li>",
                explanation: "List Item의 약자인 <li>를 사용합니다."
            }
        ]
    },
    {
        id: 'html-4',
        title: "Lv.4: 링크와 이미지",
        description: "다른 페이지로 연결(a)하고 이미지(img)를 넣습니다.",
        concept: {
            title: "연결과 시각화",
            content: `[Lv.4: 미디어와 링크]

**핵심 속성:**
- <a href="주소">: 링크 이동 경로
- <img src="주소" alt="설명">: 이미지 경로와 대체 텍스트
- alt 속성은 이미지가 안 보일 때 대신 글자를 보여줍니다.`
        },
        missionCode: `<a href="https://google.com">구글로 이동</a>
<br>
<img src="https://via.placeholder.com/150" alt="예시 이미지">`,
        quizzes: [
            {
                id: 'html-4-1',
                question: "이미지 태그에서 이미지를 설명하는 속성은?",
                options: ["title", "info", "alt", "desc"],
                answer: "alt",
                explanation: "alternative text(대체 텍스트)의 약자인 alt를 사용합니다."
            }
        ]
    },
    {
        id: 'html-5',
        title: "Lv.5: 자기소개 페이지",
        description: "지금까지 배운 태그들로 간단한 자기소개를 만듭니다.",
        concept: {
            title: "미니 프로젝트",
            content: `[Lv.5: 자기소개]

제목, 이미지, 리스트를 조합하여
나만의 페이지를 구성해보세요.`
        },
        missionCode: `<h1>홍길동</h1>
<p>안녕하세요, <strong>웹 개발자</strong>를 꿈꾸는 홍길동입니다.</p>
<hr>
<h3>취미</h3>
<ul>
  <li>코딩</li>
  <li>독서</li>
</ul>`,
        quizzes: [
            {
                id: 'html-5-1',
                question: "여러 태그를 함께 사용할 수 있나요?",
                options: ["아니오", "네, 얼마든지 가능합니다", "3개까지만 가능", "같은 태그만 가능"],
                answer: "네, 얼마든지 가능합니다",
                explanation: "HTML 태그들은 서로 중첩되거나 나열되어 복잡한 문서를 만듭니다."
            }
        ]
    },

    // 🟡 Lv 6 ~ 10 : 웹 문서 구조 이해
    {
        id: 'html-6',
        title: "Lv.6: 구역 나누기",
        description: "div와 section으로 의미 있는 구역을 나눕니다.",
        concept: {
            title: "영역 분할",
            content: `[Lv.6: div와 section]

- <div>: 의미 없는 단순 구역 (Division)
- <section>: 주제별 구역
- 구역을 묶어서 스타일을 주거나 관리하기 편하게 합니다.`
        },
        missionCode: `<section>
  <h2>소식</h2>
  <div>첫 번째 소식입니다.</div>
  <div>두 번째 소식입니다.</div>
</section>`,
        quizzes: [
            {
                id: 'html-6-1',
                question: "특별한 의미 없이 묶을 때 쓰는 태그는?",
                options: ["<section>", "<div>", "<p>", "<br>"],
                answer: "<div>",
                explanation: "가장 많이 쓰이는 범용 컨테이너 태그입니다."
            }
        ]
    },
    {
        id: 'html-7',
        title: "Lv.7: 시맨틱 태그",
        description: "header, nav, main, footer 등 의미 있는 태그를 사용합니다.",
        concept: {
            title: "의미 있는 구조",
            content: `[Lv.7: 시맨틱 태그]

검색 엔진과 개발자가 이해하기 쉬운 태그들:
- <header>: 머리말 (로고, 메뉴)
- <nav>: 네비게이션 (링크 모음)
- <main>: 본문 핵심 내용
- <footer>: 꼬리말 (저작권, 연락처)`
        },
        missionCode: `<header>
  <h1>우리 사이트</h1>
</header>
<main>
  <p>환영합니다!</p>
</main>
<footer>
  CopyRight 2026
</footer>`,
        quizzes: [
            {
                id: 'html-7-1',
                question: "페이지의 바닥글(저작권 등)을 넣는 태그는?",
                options: ["<bottom>", "<footer>", "<end>", "<tail>"],
                answer: "<footer>",
                explanation: "footer 태그가 바닥글 영역을 의미합니다."
            }
        ]
    },
    {
        id: 'html-8',
        title: "Lv.8: 표 만들기",
        description: "table, tr, th, td로 데이터를 표로 정리합니다.",
        concept: {
            title: "데이터 테이블",
            content: `[Lv.8: 테이블]

- <table>: 표 시작
- <tr>: 행 (Table Row)
- <th>: 제목 칸 (Table Header)
- <td>: 데이터 칸 (Table Data)`
        },
        missionCode: `<table border="1">
  <tr>
    <th>이름</th> <th>나이</th>
  </tr>
  <tr>
    <td>철수</td> <td>20</td>
  </tr>
  <tr>
    <td>영희</td> <td>22</td>
  </tr>
</table>`,
        quizzes: [
            {
                id: 'html-8-1',
                question: "표의 가로 한 줄(행)을 만드는 태그는?",
                options: ["<td>", "<th>", "<tr>", "<rw>"],
                answer: "<tr>",
                explanation: "Table Row의 약자입니다."
            }
        ]
    },
    {
        id: 'html-9',
        title: "Lv.9: 폼 만들기",
        description: "input, button, textarea로 사용자 입력을 받습니다.",
        concept: {
            title: "입력 양식",
            content: `[Lv.9: Form]

- <form>: 입력 양식 전체 감싸기
- <input>: 한 줄 입력 (텍스트, 비번)
- <textarea>: 여러 줄 입력 (메시지 등)
- <button>: 제출 버튼`
        },
        missionCode: `<form>
  <label>이름: <input type="text"></label>
  <br>
  <textarea placeholder="메시지를 남겨주세요"></textarea>
  <button type="submit">전송</button>
</form>`,
        quizzes: [
            {
                id: 'html-9-1',
                question: "여러 줄의 긴 글을 입력받을 때 쓰는 태그는?",
                options: ["<input>", "<textarea>", "<text>", "<long>"],
                answer: "<textarea>",
                explanation: "게시글 본문이나 댓글처럼 긴 텍스트를 입력받을 때 사용합니다."
            }
        ]
    },
    {
        id: 'html-10',
        title: "Lv.10: 로그인 페이지",
        description: "구조 태그와 폼을 이용하여 로그인 화면을 완성합니다.",
        concept: {
            title: "구조 종합 실습 + CSS 맛보기",
            content: `[Lv.10: 로그인 미션]

header, main, footer 구조 안에
로그인 폼을 예쁘게(?) 배치해봅시다.
style 속성을 써서 버튼 색도 살짝 바꿔볼까요?`
        },
        missionCode: `<header><h1>로그인</h1></header>
<main>
  <form>
    <div><input placeholder="ID"></div>
    <div><input type="password" placeholder="PW"></div>
    <button style="color: blue">LOGIN</button>
  </form>
</main>
<footer>서비스 이용약관</footer>`,
        quizzes: [
            {
                id: 'html-10-1',
                question: "태그에 직접 스타일(색상 등)을 줄 때 쓰는 속성은?",
                options: ["css", "style", "design", "color"],
                answer: "style",
                explanation: "인라인 스타일이라고 하며, style 속성에 CSS 코드를 적을 수 있습니다."
            }
        ]
    },

    // 🟠 Lv 11 ~ 15 : 실전 웹 구조 제작
    {
        id: 'html-11',
        title: "Lv.11: 블로그 글 구조",
        description: "블로그 포스트의 시맨틱한 구조를 작성합니다.",
        concept: {
            title: "Article과 Header",
            content: `[Lv.11: 블로그 구조]

- <article>: 독립적인 글 컨텐츠
- 내부에 <header>(제목, 날짜), <section>(본문), <footer>(태그) 등을 가질 수 있습니다.`
        },
        missionCode: `<article>
  <header>
    <h2>여행 일기</h2>
    <span>2026.02.06</span>
  </header>
  <p>오늘은 바다에 갔다.</p>
  <footer>#여행 #바다</footer>
</article>`,
        quizzes: [
            {
                id: 'html-11-1',
                question: "독립적으로 배포 가능한 콘텐츠(뉴스, 블로그 글) 태그는?",
                options: ["<section>", "<article>", "<div>", "<main>"],
                answer: "<article>",
                explanation: "독립적인 의미를 가지는 글 덩어리는 article이 적합합니다."
            }
        ]
    },
    {
        id: 'html-12',
        title: "Lv.12: 상품 상세 페이지",
        description: "쇼핑몰 상품 페이지의 뼈대를 만듭니다.",
        concept: {
            title: "상품 정보 구조화",
            content: `[Lv.12: 상품 페이지]

이미지 영역과 정보 영역(상품명, 가격, 버튼)을 나눕니다.
시각정보와 텍스트 정보를 구조적으로 분리하는 것이 좋습니다.`
        },
        missionCode: `<section>
  <div class="image">
    <img src="shirt.jpg" alt="파란 셔츠">
  </div>
  <div class="info">
    <h2>파란색 여름 셔츠</h2>
    <strong>29,000원</strong>
    <button>장바구니 담기</button>
  </div>
</section>`,
        quizzes: [
            {
                id: 'html-12-1',
                question: "가격 정보를 강조하고 싶을 때 적절한 태그는?",
                options: ["<strong>", "<em>", "<mark>", "모두 가능"],
                answer: "모두 가능",
                explanation: "의미에 따라 strong(중요), em(강조), mark(하이라이트) 등을 쓸 수 있습니다."
            }
        ]
    },
    {
        id: 'html-13',
        title: "Lv.13: 뉴스 레이아웃",
        description: "다양한 뉴스 기사가 배치된 레이아웃을 잡습니다.",
        concept: {
            title: "그리드형 리스트",
            content: `[Lv.13: 뉴스 리스트]

여러 개의 <article>을 <section>으로 묶어서 '최신 뉴스' 섹션을 만듭니다.
작은 기사 여러 개를 나열하는 구조입니다.`
        },
        missionCode: `<section>
  <h3>Latest News</h3>
  <article>
    <h4>속보: HTML 너무 재밌어</h4>
  </article>
  <article>
    <h4>날씨: 내일도 맑음</h4>
  </article>
</section>`,
        quizzes: [
            {
                id: 'html-13-1',
                question: "여러 소제목(h3, h4)은 h1, h2 하위에 있어야 하나요?",
                options: ["네, 계층 구조를 지켜야 합니다", "아니오, 마음대로 써도 됩니다", "크기만 맞으면 됩니다"],
                answer: "네, 계층 구조를 지켜야 합니다",
                explanation: "문서의 논리적 구조를 위해 제목 태그의 순서를 지키는 것이 좋습니다."
            }
        ]
    },
    {
        id: 'html-14',
        title: "Lv.14: 영상/오디오 미디어",
        description: "video, audio 태그로 멀티미디어를 삽입합니다.",
        concept: {
            title: "Multimedia",
            content: `[Lv.14: 비디오/오디오]

- <video src="..." controls>: 비디오 플레이어
- <audio src="..." controls>: 오디오 플레이어
- controls 속성이 있어야 재생 버튼이 보입니다.`
        },
        missionCode: `<video controls width="400">
  <source src="movie.mp4" type="video/mp4">
  비디오를 지원하지 않는 브라우저입니다.
</video>`,
        quizzes: [
            {
                id: 'html-14-1',
                question: "비디오에 재생/정지 버튼을 보이게 하는 속성은?",
                options: ["play", "show", "buttons", "controls"],
                answer: "controls",
                explanation: "이 속성이 있어야 사용자가 제어할 수 있는 UI가 나타납니다."
            }
        ]
    },
    {
        id: 'html-15',
        title: "Lv.15: 종합 구조 설계",
        description: "헤더, 사이드바, 본문, 푸터를 모두 포함한 페이지를 만듭니다.",
        concept: {
            title: "전체 레이아웃",
            content: `[Lv.15: 종합 실습]

지금까지 배운 시맨틱 태그를 총동원하여
완벽한 구조의 웹 페이지 뼈대를 작성합니다.`
        },
        missionCode: `<header>로고</header>
<div class="row">
  <nav>메뉴 목록</nav>
  <main>
    <section>컨텐츠 A</section>
    <section>컨텐츠 B</section>
  </main>
  <aside>광고</aside>
</div>
<footer>바닥글</footer>`,
        quizzes: [
            {
                id: 'html-15-1',
                question: "시맨틱 태그를 사용하는 주된 이유는?",
                options: ["코드가 짧아져서", "검색엔진 최적화(SEO)와 접근성", "브라우저 속도 향상", "멋있어서"],
                answer: "검색엔진 최적화(SEO)와 접근성",
                explanation: "기계(검색엔진, 스크린리더)가 문서 내용을 잘 이해하도록 돕습니다."
            }
        ]
    },

    // 🔴 Lv 16 ~ 20 : SEO & 접근성 & 시맨틱 설계
    {
        id: 'html-16',
        title: "Lv.16: SEO 기초",
        description: "검색 엔진 최적화를 위한 title, meta 태그를 배웁니다.",
        concept: {
            title: "검색에 잘 걸리는 법",
            content: `[Lv.16: Head 태그]

<head> 안에 들어가는 정보들:
- <title>: 브라우저 탭 제목, 검색 결과 제목
- <meta name="description">: 페이지 설명 (검색 결과 미리보기)`
        },
        missionCode: `<html>
<head>
  <title>최고의 HTML 강의</title>
  <meta name="description" content="HTML 기초부터 실전까지">
</head>
<body>
  <h1>내용...</h1>
</body>
</html>`,
        quizzes: [
            {
                id: 'html-16-1',
                question: "검색 결과에 나오는 페이지 설명은 어느 태그에?",
                options: ["<title>", "<meta name='description'>", "<h1>", "<body>"],
                answer: "<meta name='description'>",
                explanation: "메타 데이터를 통해 페이지 요약 정보를 제공합니다."
            }
        ]
    },
    {
        id: 'html-17',
        title: "Lv.17: 웹 접근성",
        description: "모두를 위한 웹을 만드는 alt, aria 속성을 알아봅니다.",
        concept: {
            title: "누구나 사용할 수 있게",
            content: `[Lv.17: 접근성(Accessibility)]

- 이미지에는 반드시 alt 속성 제공
- 스크린 리더 사용자를 위한 배려
- aria-label 등의 속성으로 추가 정보 제공`
        },
        missionCode: `<button aria-label="닫기">X</button>
<img src="chart.png" alt="2026년 매출 성장 그래프">`,
        quizzes: [
            {
                id: 'html-17-1',
                question: "'X'라고만 적힌 닫기 버튼을 스크린리더가 잘 읽게 하려면?",
                options: ["제목을 단다", "aria-label 속성 사용", "alt 속성 사용", "그냥 둔다"],
                answer: "aria-label 속성 사용",
                explanation: "화면 텍스트(X) 대신 의미(닫기)를 전달하기 위해 aria-label을 씁니다."
            }
        ]
    },
    {
        id: 'html-18',
        title: "Lv.18: 문서 구조 최적화",
        description: "Heading 태그의 계층 구조를 올바르게 잡습니다.",
        concept: {
            title: "제목의 위계 질서",
            content: `[Lv.18: Heading Hierarchy]

- h1은 페이지당 1개만 쓰는 것이 정석
- h2 안에 h3, 그 안에 h4...
- 순서를 건너뛰지 않는 것이 중요합니다 (h2 다음에 바로 h4 X)`
        },
        missionCode: `<h1>사이트 제목</h1>
<section>
  <h2>섹션 제목</h2>
  <article>
    <h3>기사 제목</h3>
  </article>
</section>`,
        quizzes: [
            {
                id: 'html-18-1',
                question: "h1 태그는 페이지에 몇 개가 적당한가요?",
                options: ["1개", "많을수록 좋다", "없어도 된다", "섹션마다 1개씩"],
                answer: "1개",
                explanation: "핵심 주제 1개를 h1으로 잡는 것이 SEO와 구조상 가장 좋습니다."
            }
        ]
    },
    {
        id: 'html-19',
        title: "Lv.19: 유지보수 설계",
        description: "주석과 깔끔한 들여쓰기로 읽기 좋은 코드를 만듭니다.",
        concept: {
            title: "미래의 나를 위한 배려",
            content: `[Lv.19: Clean Code]

- <!-- 주석 -->: 설명 달기
- 들여쓰기(Indent): 구조 파악 쉽게 하기
- 의미 있는 클래스 이름 짓기`
        },
        missionCode: `<!-- 메인 네비게이션 -->
<nav class="main-menu">
  <ul>
    <li>홈</li>
    <li>소개</li>
  </ul>
</nav>`,
        quizzes: [
            {
                id: 'html-19-1',
                question: "HTML 주석을 쓰는 방법은?",
                options: ["// 주석", "/* 주석 */", "<!-- 주석 -->", "# 주석"],
                answer: "<!-- 주석 -->",
                explanation: "HTML의 주석은 <!-- 내용 --> 형태입니다."
            }
        ]
    },
    {
        id: 'html-20',
        title: "Lv.20: 전문가 미션",
        description: "접근성과 SEO를 모두 갖춘 완벽한 아티클 마크업입니다.",
        concept: {
            title: "Expert Mission",
            content: `[Lv.20: 마스터 피스]

단순히 화면에 나오는 게 아니라,
구조와 의미, 접근성을 모두 챙긴
'진짜' 코드를 작성해봅시다.`
        },
        missionCode: `<article>
  <h1 class="title">웹 표준의 중요성</h1>
  <img src="std.png" alt="웹 표준 로고">
  <p>모두가 평등한 웹을 위하여...</p>
  <a href="#" aria-label="웹 표준 더 알아보기">더보기 &rarr;</a>
</article>`,
        quizzes: [
            {
                id: 'html-20-1',
                question: "좋은 HTML 마크업이란?",
                options: ["화면에 예쁘게 나오는 것", "태그를 많이 쓰는 것", "구조와 의미가 명확한 것", "짧은 것"],
                answer: "구조와 의미가 명확한 것",
                explanation: "CSS 없이도 내용을 이해할 수 있는 구조적 마크업이 핵심입니다."
            }
        ]
    },

    // 🟣 Lv 21 ~ 30 : 실무형 프로젝트
    {
        id: 'html-21',
        title: "Lv.21: 랜딩 페이지",
        description: "제품을 소개하는 랜딩 페이지의 긴 스크롤 구조를 짭니다.",
        concept: {
            title: "랜딩 페이지 구조",
            content: `[Lv.21: Landing Page]

Hero 섹션(대문) -> 특징 소개 -> 후기 -> CTA(행동 유도)
순서로 이어지는 흐름을 섹션별로 나눕니다.`
        },
        missionCode: `<header class="hero">
  <h1>우리 제품 짱</h1>
  <button>구매하기</button>
</header>
<section class="features">
  <h2>특징 3가지</h2>
</section>
<section class="reviews">
  <h2>사용자 후기</h2>
</section>`,
        quizzes: [
            {
                id: 'html-21-1',
                question: "가장 상단에서 시선을 끄는 큰 섹션을 보통 뭐라고 하나요?",
                options: ["Footer", "Hero Section", "Sidebar", "Nav"],
                answer: "Hero Section",
                explanation: "랜딩 페이지의 얼굴이 되는 대형 배너 영역을 Hero라고 부릅니다."
            }
        ]
    },
    {
        id: 'html-22',
        title: "Lv.22: 블로그 메인",
        description: "헤더, 추천 글, 글 목록, 사이드바가 있는 복합 레이아웃입니다.",
        concept: {
            title: "블로그 메인",
            content: `[Lv.22: Blog Home]

복잡한 정보를 카드 형태로 나열하거나
사이드바를 배치하는 전형적인 블로그 구조입니다.`
        },
        missionCode: `<div class="wrapper">
  <main>
    <article class="card">글 1</article>
    <article class="card">글 2</article>
  </main>
  <aside>
    <div class="profile">프로필</div>
    <div class="category">카테고리</div>
  </aside>
</div>`,
        quizzes: [
            {
                id: 'html-22-1',
                question: "블로그 글 목록의 각 카드를 감싸기에 좋은 태그는?",
                options: ["<span>", "<article>", "<form>", "<input>"],
                answer: "<article>",
                explanation: "각 카드가 하나의 요약된 글 컨텐츠이므로 article이 적합합니다."
            }
        ]
    },
    {
        id: 'html-23',
        title: "Lv.23: 관리자 페이지",
        description: "데이터 테이블 표와 컨트롤 패널이 있는 복잡한 화면입니다.",
        concept: {
            title: "Admin Panel",
            content: `[Lv.23: 관리자 화면]

데이터를 보여주는 Table과
검색 필터 Form이 조합된 업무용 화면 구조입니다.`
        },
        missionCode: `<section class="search">
  <form><input placeholder="검색"></form>
</section>
<section class="data">
  <table>
    <thead><tr><th>ID</th><th>상태</th></tr></thead>
    <tbody><tr><td>1</td><td>활성</td></tr></tbody>
  </table>
</section>`,
        quizzes: [
            {
                id: 'html-23-1',
                question: "테이블의 머리글(헤더 그룹)을 감싸는 태그는?",
                options: ["<thead>", "<header>", "<th>", "Top"],
                answer: "<thead>",
                explanation: "Table Head의 약자로, 본문(tbody)과 구분하기 위해 사용합니다."
            }
        ]
    },
    {
        id: 'html-24',
        title: "Lv.24: 커뮤니티 게시판",
        description: "게시글 목록과 페이지네이션(번호 이동) 구조를 만듭니다.",
        concept: {
            title: "게시판 목록",
            content: `[Lv.24: Board]

게시글 리스트 밑에
[1] [2] [3] 과 같은 페이지 이동 네비게이션이 필요합니다.`
        },
        missionCode: `<div class="board-list">
  <ul>
    <li>10. 공지사항</li>
    <li>9. 가입인사</li>
  </ul>
</div>
<nav class="pagination">
  <a href="#">&lt;</a>
  <a href="#" class="active">1</a>
  <a href="#">2</a>
  <a href="#">&gt;</a>
</nav>`,
        quizzes: [
            {
                id: 'html-24-1',
                question: "페이지 번호 이동 링크들을 감싸는 태그로 적절한 것은?",
                options: ["<div>", "<nav>", "<section>", "<aside>"],
                answer: "<nav>",
                explanation: "사이트 탐색을 위한 링크 모음이므로 nav가 가장 시맨틱합니다."
            }
        ]
    },
    {
        id: 'html-25',
        title: "Lv.25: 반응형 구조 준비",
        description: "모바일과 데스크탑을 모두 고려한 유연한 컨테이너 구조를 잡습니다.",
        concept: {
            title: "Responsive Ready",
            content: `[Lv.25: 유연한 구조]

화면 크기에 따라 배치가 바뀔 수 있도록
논리적인 그룹핑(Grouping)을 잘 해두어야 합니다.`
        },
        missionCode: `<div class="responsive-wrapper">
  <header class="mobile-header">...</header>
  <div class="contentgrid">
    <div class="box">A</div>
    <div class="box">B</div>
    <div class="box">C</div>
  </div>
</div>`,
        quizzes: [
            {
                id: 'html-25-1',
                question: "반응형 웹을 위해 HTML에서 준비할 것은?",
                options: ["CSS를 다 쓴다", "구조적 그룹핑을 잘한다", "img 태그를 안 쓴다", "table로 레이아웃 잡기"],
                answer: "구조적 그룹핑을 잘한다",
                explanation: "CSS로 레이아웃을 변경하기 쉽도록 div 등으로 그룹을 잘 지어놔야 합니다."
            }
        ]
    },
    {
        id: 'html-26',
        title: "Lv.26: 로그인/가입 폼 심화",
        description: "유효성 검사, 드롭다운, 약관 동의 등 실제 서비스 수준의 폼을 구현합니다.",
        concept: {
            title: "Complex Form",
            content: `[Lv.26: 고급 폼]

- <select>: 드롭다운 메뉴 (옵션 선택)
- <input type="checkbox">: 체크박스
- required: 필수 입력 속성`
        },
        missionCode: `<form>
  <select>
    <option>Email 선택</option>
    <option>gmail.com</option>
  </select>
  <label>
    <input type="checkbox" required> 약관 동의
  </label>
</form>`,
        quizzes: [
            {
                id: 'html-26-1',
                question: "여러 옵션 중 하나를 선택하는 드롭다운 메뉴 태그는?",
                options: ["<input>", "<select>", "<option>", "<list>"],
                answer: "<select>",
                explanation: "select 태그 안에 여러 option을 넣어 만듭니다."
            }
        ]
    },
    {
        id: 'html-27',
        title: "Lv.27: 대시보드 구조 (Advanced)",
        description: "사이드바와 메인 컨텐츠가 있는 관리자 화면 구조입니다.",
        concept: {
            title: "사이드바와 메인",
            content: `[Lv.27: 2단 레이아웃]

- <aside>: 옆쪽의 별도 컨텐츠 (사이드바, 광고 등)
- <main>: 주요 컨텐츠
이 둘을 나란히 배치하는 구조를 잡아봅니다.`
        },
        missionCode: `<div class="container">
  <aside>
    <ul>
      <li>메뉴 1</li>
      <li>메뉴 2</li>
    </ul>
  </aside>
  <main>
    <h2>통계 차트 영역</h2>
    <p>그래프가 들어갈 자리</p>
  </main>
</div>`,
        quizzes: [
            {
                id: 'html-27-1',
                question: "본문 과는 별개인 사이드 컨텐츠 태그는?",
                options: ["<side>", "<aside>", "<nav>", "<section>"],
                answer: "<aside>",
                explanation: "페이지의 주 내용과 간접적으로 연관된 부분(사이드바 등)을 나타냅니다."
            }
        ]
    },
    {
        id: 'html-28',
        title: "Lv.28: iframe 임베딩",
        description: "유튜브나 지도를 내 페이지에 삽입하는 iframe을 사용합니다.",
        concept: {
            title: "창 속의 창",
            content: `[Lv.28: iframe]

외부 웹페이지나 컨텐츠를 내 페이지 안의
작은 창으로 보여줄 때 사용합니다.`
        },
        missionCode: `<iframe 
  src="https://www.google.com/maps/embed..." 
  width="600" 
  height="450">
</iframe>`,
        quizzes: [
            {
                id: 'html-28-1',
                question: "iframe 사용 시 보안을 위해 권장되는 속성은?",
                options: ["sandbox", "secure", "lock", "safe"],
                answer: "sandbox",
                explanation: "iframe 내부의 스크립트 실행 등을 제한하여 보안을 강화합니다."
            }
        ]
    },
    {
        id: 'html-29',
        title: "Lv.29: HTML + CSS 연계",
        description: "디자인 입히기 좋은 구조로 HTML 클래스 네이밍을 설계합니다.",
        concept: {
            title: "스타일링을 위한 마크업",
            content: `[Lv.29: Class Naming]

div.div.div 처럼 막 쓰지 않고
<div class="card-list">
  <div class="card-item">
처럼 의미 있는 이름을 붙입니다.`
        },
        missionCode: `<nav class="navbar">
  <a href="#" class="nav-brand">Logo</a>
  <ul class="nav-menu">
    <li class="nav-item">Menu</li>
  </ul>
</nav>`,
        quizzes: [
            {
                id: 'html-29-1',
                question: "class 속성의 주된 용도는?",
                options: ["CSS 스타일링 및 JS 선택자", "서버 전송용", "검색엔진용", "아무 의미 없음"],
                answer: "CSS 스타일링 및 JS 선택자",
                explanation: "특정 요소들을 그룹화하여 디자인하거나 동작을 줄 때 사용합니다."
            }
        ]
    },
    {
        id: 'html-30',
        title: "Lv.30: 마스터 프로젝트",
        description: "HTML의 모든 요소를 활용하여 실제 서비스 메인 페이지 구조를 잡습니다.",
        concept: {
            title: "Real World HTML",
            content: `[Lv.30: 최종 졸업]

헤더, 히어로, 기능 소개, 추천, 푸터까지...
가어 보이는 완벽한 웹페이지 구조를
직접 완성해보세요!`
        },
        missionCode: `<header>...</header>
<main>
  <section class="hero">...</section>
  <section class="features">...</section>
  <section class="pricing">...</section>
</main>
<footer>...</footer>`,
        quizzes: [
            {
                id: 'html-30-1',
                question: "HTML 학습을 마치며, 가장 중요한 것은?",
                options: ["모든 태그 외우기", "시맨틱(의미)에 맞는 올바른 구조 짜기", "빨리 치기", "영어 잘하기"],
                answer: "시맨틱(의미)에 맞는 올바른 구조 짜기",
                explanation: "태그는 찾아보면 됩니다. 중요한 것은 컨텐츠의 의미에 맞는 '구조'를 설계하는 능력입니다."
            }
        ]
    }
];
