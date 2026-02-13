// 레벨 완료 상태 관리 유틸리티
import { api } from '../services/api';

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

// 서버와 레벨 완료 기록 동기화
export async function syncLevelsWithApi(): Promise<void> {
    const user = localStorage.getItem('tajahs_user');
    if (!user) return;

    try {
        const response = await api.getCompletedLevels();
        const serverLevels = response.data;
        if (Array.isArray(serverLevels)) {
            localStorage.setItem(COMPLETED_LEVELS_KEY, JSON.stringify(serverLevels));
        }
    } catch (e) {
        console.error('Failed to sync levels with API:', e);
    }
}

// 레벨 완료 표시
export function markLevelCompleted(levelId: string): void {
    try {
        const completed = getCompletedLevels();
        if (!completed.includes(levelId)) {
            completed.push(levelId);
            localStorage.setItem(COMPLETED_LEVELS_KEY, JSON.stringify(completed));

            // Sync to API if authenticated
            const user = localStorage.getItem('tajahs_user');
            if (user) {
                api.completeLevel(levelId).catch(err =>
                    console.error(`Failed to sync completed level ${levelId}:`, err)
                );
            }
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

// 진행 상황 초기화
export function clearProgress(): void {
    localStorage.removeItem(COMPLETED_LEVELS_KEY);
}
