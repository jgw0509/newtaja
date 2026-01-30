import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LANGUAGES } from '../data/languages';

export const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-gray-950 text-white">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 mb-6 font-sans">
                    타자스 (Tajahs)
                </h1>
                <p className="text-xl text-gray-400 mb-8 max-w-lg mx-auto leading-relaxed">
                    손으로 치고, 눈으로 확인하고, 머리로 이해하는<br />
                    <strong>신개념 파이썬 학습 플랫폼</strong>
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl px-4">
                    {LANGUAGES.map((lang) => (
                        <Link
                            key={lang.id}
                            to={`/levels/${lang.id}`}
                            className={`group relative p-8 rounded-2xl bg-gray-900 border border-gray-800 hover:border-transparent transition-all overflow-hidden`}
                        >
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-br ${lang.color}`} />
                            <div className="relative z-10 text-left">
                                <h3 className={`text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r ${lang.color}`}>
                                    {lang.name}
                                </h3>
                                <p className="text-gray-400 mb-6 min-h-[3rem]">
                                    {lang.description}
                                </p>
                                <span className={`inline-flex items-center text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r ${lang.color}`}>
                                    학습하기 &rarr;
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* 게임 모드 버튼 */}
                <Link
                    to="/game"
                    className="group relative mt-8 w-full max-w-4xl mx-4 p-6 rounded-2xl bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 hover:border-purple-400/50 transition-all overflow-hidden"
                >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity bg-gradient-to-br from-purple-500 to-pink-500" />
                    <div className="relative z-10 flex items-center justify-center gap-4">
                        <span className="text-4xl">🎮</span>
                        <div className="text-left">
                            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                                게임 모드
                            </h3>
                            <p className="text-gray-400 text-sm">
                                코딩 용어를 타이핑하여 적을 물리치세요! 펫과 함께 도전!
                            </p>
                        </div>
                        <span className="text-purple-400 font-semibold ml-4">
                            시작하기 &rarr;
                        </span>
                    </div>
                </Link>
            </motion.div>
        </div>
    );
};
