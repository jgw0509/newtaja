// 레벨 완료 상태 관리 유틸리티

const COMPLETED_LEVELS_KEY = 'tajahs_completed_levels';

// 완료된 레벨 목록 가져오기
export function getCompletedLevels(): string[] {
    try {
        const saved = localStorage.getItem(COMPLETED_LEVELS_KEY);
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.error('Failed to load completed levels:', e);
    }
    return [];
}

// 레벨 완료 표시
export function markLevelCompleted(levelId: string): void {
    try {
        const completed = getCompletedLevels();
        if (!completed.includes(levelId)) {
            completed.push(levelId);
            localStorage.setItem(COMPLETED_LEVELS_KEY, JSON.stringify(completed));
        }
    } catch (e) {
        console.error('Failed to save completed level:', e);
    }
}

// 레벨이 완료되었는지 확인
export function isLevelCompleted(levelId: string): boolean {
    return getCompletedLevels().includes(levelId);
}

// 완료된 레벨 개수
export function getCompletedCount(): number {
    return getCompletedLevels().length;
}
