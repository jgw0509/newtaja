import axios from 'axios';

const API_BASE = 'http://localhost:3000/api';

// Get auth token from localStorage
const getAuthToken = () => {
    const user = localStorage.getItem('tajahs_user');
    if (!user) return null;
    try {
        const parsed = JSON.parse(user);
        return parsed.token;
    } catch {
        return null;
    }
};

// Create axios instance with auth header
const createAuthRequest = () => {
    const token = getAuthToken();
    return axios.create({
        baseURL: API_BASE,
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });
};

export const api = {
    // Auth
    register: (username: string, email: string, password: string) =>
        axios.post(`${API_BASE}/auth/register`, { username, email, password }),

    login: (username: string, password: string) =>
        axios.post(`${API_BASE}/auth/login`, { username, password }),

    // Pet Progress
    getPets: async () => {
        const api = createAuthRequest();
        return api.get('/progress/pets');
    },

    updatePet: async (type: 'python' | 'html', data: any) => {
        const api = createAuthRequest();
        return api.put(`/progress/pets/${type}`, data);
    },

    // Learning Progress
    getCompletedLevels: async () => {
        const api = createAuthRequest();
        return api.get('/progress/levels');
    },

    completeLevel: async (levelId: string) => {
        const api = createAuthRequest();
        return api.post(`/progress/levels/${levelId}/complete`);
    },

    // Achievements
    getAchievements: async () => {
        const api = createAuthRequest();
        return api.get('/progress/achievements');
    },

    unlockAchievement: async (badgeId: string) => {
        const api = createAuthRequest();
        return api.post(`/progress/achievements/${badgeId}`);
    },

    // Daily Streak
    getStreak: async () => {
        const api = createAuthRequest();
        return api.get('/progress/streak');
    },

    updateStreak: async () => {
        const api = createAuthRequest();
        return api.post('/progress/streak');
    },

    // User Stats
    getStats: async () => {
        const api = createAuthRequest();
        return api.get('/progress/stats');
    },

    updateStats: async (data: any) => {
        const api = createAuthRequest();
        return api.put('/progress/stats', data);
    }
};
