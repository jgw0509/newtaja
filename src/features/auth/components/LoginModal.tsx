import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const LoginModal = ({ isOpen, onClose }: LoginModalProps) => {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login, register } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        let result;
        if (mode === 'login') {
            result = await login(username, password);
        } else {
            if (password !== confirmPassword) {
                setError('비밀번호가 일치하지 않습니다.');
                setIsLoading(false);
                return;
            }
            result = await register(username, email, password);
        }

        setIsLoading(false);

        if (result.success) {
            onClose();
            // Reload page to sync data
            window.location.reload();
        } else {
            setError(result.error || 'An error occurred');
        }
    };

    const toggleMode = () => {
        setMode(mode === 'login' ? 'register' : 'login');
        setError('');
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-gray-900 border border-gray-700 rounded-2xl p-8 w-full max-w-md relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
                    >
                        <X size={24} />
                    </button>

                    <h2 className="text-2xl font-bold text-white mb-6">
                        {mode === 'login' ? '로그인' : '회원가입'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">아이디</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                                required
                            />
                        </div>

                        {mode === 'register' && (
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">이메일 (선택)</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm text-gray-400 mb-2">비밀번호</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-2 pr-10 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                                    required
                                    minLength={4}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                        {mode === 'register' && (
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">비밀번호 확인</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full px-4 py-2 pr-10 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                                        required
                                        minLength={4}
                                    />
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="text-red-400 text-sm bg-red-900/20 p-3 rounded-lg">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-bold transition disabled:opacity-50"
                        >
                            {isLoading ? '처리 중...' : mode === 'login' ? '로그인' : '회원가입'}
                        </button>
                    </form>

                    <div className="mt-4 text-center">
                        <button
                            onClick={toggleMode}
                            className="text-cyan-400 hover:text-cyan-300 text-sm transition"
                        >
                            {mode === 'login'
                                ? '계정이 없으신가요? 회원가입'
                                : '이미 계정이 있으신가요? 로그인'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
