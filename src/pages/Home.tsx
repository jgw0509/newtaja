import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LANGUAGES } from '../data/languages';
import { useStreak } from '../features/gamification/hooks/useStreak';
import { useState } from 'react';
import { useAchievements } from '../features/gamification/hooks/useAchievements';
import { AchievementsModal } from '../features/gamification/components/AchievementsModal';
import { useAuth, LoginModal } from '../features/auth';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Rocket, Code, Gamepad2, Trophy, Flame } from 'lucide-react';

export const Home = () => {
    const { streak } = useStreak();
    const { achievements } = useAchievements();
    const { user, isAuthenticated, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [showAchievements, setShowAchievements] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-bg-main text-text-primary transition-colors duration-500 overflow-x-hidden p-6 relative">
            {/* Background Decorative Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/10 blur-[100px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/10 blur-[100px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            {/* Premium Header/Navigation */}
            <div className="fixed top-6 left-6 right-6 flex items-center justify-between z-50">
                <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
                        <Code className="text-white" size={24} />
                    </div>
                    <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
                        CODE TYPER
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    {/* Compact Stats */}
                    <div className="hidden md:flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-card border border-border-main rounded-xl shadow-sm">
                            <Flame className="text-orange-500" size={16} />
                            <span className="text-sm font-black text-orange-500">{streak.currentStreak}일</span>
                        </div>
                        <div
                            onClick={() => setShowAchievements(true)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-card border border-border-main rounded-xl shadow-sm cursor-pointer hover:bg-bg-main transition-colors"
                        >
                            <Trophy className="text-yellow-500" size={16} />
                            <span className="text-sm font-black text-yellow-500">{achievements.unlockedBadges.length}</span>
                        </div>
                    </div>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2.5 bg-bg-card border border-border-main rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-all text-text-secondary"
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>

                    {/* User Profile */}
                    {isAuthenticated ? (
                        <div className="flex items-center gap-2 bg-bg-card border border-border-main rounded-xl p-1 pl-3 shadow-sm">
                            <span className="text-xs font-bold text-text-secondary">{user?.username}님</span>
                            <button
                                onClick={logout}
                                className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-tighter"
                            >
                                OUT
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setShowLoginModal(true)}
                            className="px-4 py-2 bg-brand-primary text-white rounded-xl font-black text-xs shadow-lg shadow-brand-primary/20 hover:scale-105 active:scale-95 transition-all"
                        >
                            로그인
                        </button>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-6xl mt-20">
                {/* Hero Section */}
                <header className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-black mb-6 uppercase tracking-widest">
                            <Rocket size={14} />
                            CODE TYPER OS
                        </div>
                        <h1 className="text-6xl font-black tracking-tighter mb-6 leading-tight">
                            코딩을 <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary italic">리듬</span>감 있게,<br />
                            타이핑으로 지배하라
                        </h1>
                        <p className="text-lg text-text-secondary max-w-xl mx-auto leading-relaxed mb-10 opacity-90">
                            손과 눈으로 익히는 혁신적인 코딩 학습.<br />
                            언어를 정복하고 수호신을 성장시키세요.
                        </p>
                    </motion.div>
                </header>

                {/* Learning & Game Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 px-4">
                    {/* Language Cards */}
                    {LANGUAGES.map((lang) => (
                        <Link
                            key={lang.id}
                            to={`/levels/${lang.id}`}
                            className="group p-8 pt-10 rounded-3xl bg-bg-card border border-border-main hover:border-brand-primary/40 shadow-sm transition-all hover:shadow-2xl hover:shadow-brand-primary/5 flex flex-col items-start text-left"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lang.color} flex items-center justify-center text-white text-3xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}>
                                {lang.id === 'python' ? '🐍' : '🌐'}
                            </div>
                            <h3 className={`text-2xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r ${lang.color}`}>
                                {lang.name}
                            </h3>
                            <p className="text-text-secondary leading-relaxed mb-auto opacity-80 text-sm">
                                {lang.id === 'python'
                                    ? "기초 문법과 알고리즘을 학습합니다."
                                    : "웹 구조와 디자인의 핵심을 익힙니다."}
                            </p>
                            <div className={`mt-8 flex items-center gap-2 font-black text-xs uppercase tracking-tighter bg-clip-text text-transparent bg-gradient-to-r ${lang.color}`}>
                                시작하기 ➔
                            </div>
                        </Link>
                    ))}

                    {/* Game Mode Card */}
                    <Link
                        to="/game"
                        className="group p-8 pt-10 rounded-3xl bg-bg-card border border-brand-primary/20 hover:border-brand-primary/50 shadow-sm transition-all hover:shadow-2xl hover:shadow-brand-primary/10 flex flex-col items-start text-left relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white text-3xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg shadow-brand-primary/20">
                            <Gamepad2 size={28} />
                        </div>
                        <h3 className="text-2xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">
                            게임 모드 (Battle)
                        </h3>
                        <p className="text-text-secondary leading-relaxed mb-auto opacity-80 text-sm">
                            전투로 코딩 실전 감각을 키우세요.
                        </p>
                        <div className="mt-8 flex items-center gap-2 font-black text-xs uppercase tracking-tighter text-brand-primary">
                            배틀 시작 ➔
                        </div>
                    </Link>

                    {/* Pending Course Card */}
                    <div className="hidden lg:flex p-8 rounded-3xl bg-bg-card border border-border-main border-dashed flex flex-col items-center justify-center text-center opacity-40">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-4 italic text-xl font-black">
                            ?
                        </div>
                        <h3 className="text-base font-black mb-1">NEW</h3>
                        <p className="text-xs">신규 코스 준비 중</p>
                    </div>
                </div>

                {/* Footer Style */}
                <footer className="w-full text-center pb-12 opacity-40">
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-border-main to-transparent mx-auto mb-8" />
                    <p className="text-sm font-bold">© 2026 CODE TYPER.</p>
                </footer>
            </div>

            {/* Modals */}
            <AchievementsModal
                isOpen={showAchievements}
                onClose={() => setShowAchievements(false)}
                userAchievements={achievements}
            />
            <LoginModal
                isOpen={showLoginModal}
                onClose={() => setShowLoginModal(false)}
            />
        </div>
    );
};
