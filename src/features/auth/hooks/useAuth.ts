import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3000/api';

interface User {
    userId: number;
    username: string;
    token: string;
}

export function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('tajahs_user');
        if (savedUser) {
            try {
                const parsed = JSON.parse(savedUser);
                setUser(parsed);
            } catch (e) {
                console.error('Failed to parse saved user:', e);
            }
        }
        setIsLoading(false);
    }, []);

    const clearAppData = useCallback(() => {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('tajahs_') && key !== 'tajahs_user') {
                localStorage.removeItem(key);
            }
        });
    }, []);

    const register = useCallback(async (username: string, email: string, password: string) => {
        try {
            const response = await axios.post(`${API_BASE}/auth/register`, {
                username,
                email,
                password
            });

            const userData: User = {
                userId: response.data.userId,
                username: response.data.username,
                token: response.data.token
            };

            clearAppData();
            // DO NOT setUser(userData) here. 
            // It triggers re-renders and causes hooks to save stale guest data to the new user.
            localStorage.setItem('tajahs_user', JSON.stringify(userData));

            // Reload will initialize the app with the NEW user identity and CLEAN LocalStorage
            window.location.href = '/';

            return { success: true };
        } catch (error: any) {
            const message = error.response?.data?.error || 'Registration failed';
            return { success: false, error: message };
        }
    }, []);

    const login = useCallback(async (username: string, password: string) => {
        try {
            const response = await axios.post(`${API_BASE}/auth/login`, {
                username,
                password
            });

            const userData: User = {
                userId: response.data.userId,
                username: response.data.username,
                token: response.data.token
            };

            clearAppData();
            // DO NOT setUser(userData) here to prevent race conditions.
            localStorage.setItem('tajahs_user', JSON.stringify(userData));

            // Reload to ensure all hooks reset their internal state with fresh data
            window.location.href = '/';

            return { success: true };
        } catch (error: any) {
            const message = error.response?.data?.error || 'Login failed';
            return { success: false, error: message };
        }
    }, []);

    const logout = useCallback(() => {
        // DO NOT setUser(null) here to prevent stale state saving back to LocalStorage
        clearAppData();
        localStorage.removeItem('tajahs_user');
        window.location.href = '/';
    }, [clearAppData]);

    const getAuthHeaders = useCallback(() => {
        if (!user?.token) return {};
        return {
            'Authorization': `Bearer ${user.token}`
        };
    }, [user]);

    return {
        user,
        isLoading,
        isAuthenticated: !!user,
        register,
        login,
        logout,
        getAuthHeaders
    };
}
