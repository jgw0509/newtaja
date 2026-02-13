import type { Badge } from '../types';

export const BADGES: Badge[] = [
    {
        id: 'typing_king',
        title: '타자왕',
        description: '오타 없이 10줄을 완벽하게 입력했습니다.',
        icon: '👑',
        conditionType: 'typing_lines',
        threshold: 10,
    },
    {
        id: 'quiz_master',
        title: '퀴즈 마스터',
        description: '퀴즈를 5문제 연속으로 맞혔습니다.',
        icon: '🎓',
        conditionType: 'quiz_streak',
        threshold: 5,
    },
    {
        id: 'night_coder',
        title: '새벽 코더',
        description: '모두가 잠든 밤(22시~04시)에 코딩 열정을 불태웠습니다.',
        icon: '🌙',
        conditionType: 'time_range',
        threshold: 22, // 22시 이후 체크
        secret: true,
    },
    {
        id: 'daily_habit',
        title: '성실함의 증명',
        description: '3일 연속으로 학습을 진행했습니다.',
        icon: '🔥',
        conditionType: 'login_streak',
        threshold: 3,
    },
    {
        id: 'speed_demon',
        title: '질주 본능',
        description: '타자 속도 300타를 돌파했습니다.',
        icon: '⚡',
        conditionType: 'wpm',
        threshold: 300,
        secret: true,
    },
    {
        id: 'first_greeting',
        title: '첫 만남',
        description: '펫에게 처음으로 먹이를 주었습니다. 환영해요!',
        icon: '🥚',
        conditionType: 'total_feedings',
        threshold: 1,
    }
];
