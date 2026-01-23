export interface Language {
    id: 'python' | 'html';
    name: string;
    description: string;
    icon: string; // We'll use lucide-react icon names or just simple strings for now to map in UI
    color: string;
}

export const LANGUAGES: Language[] = [
    {
        id: 'python',
        name: 'Python',
        description: '가장 인기 있는 프로그래밍 언어. 기초 문법부터 시작해보세요.',
        icon: 'python',
        color: 'from-blue-400 to-yellow-300' // Python colors
    },
    {
        id: 'html',
        name: 'HTML',
        description: '웹 페이지를 만드는 기본 언어. 태그와 구조를 익힙니다.',
        icon: 'html',
        color: 'from-orange-400 to-red-500' // HTML colors
    }
];
