import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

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

                <Link
                    to="/levels"
                    className="px-8 py-4 text-lg font-bold bg-blue-600 rounded-lg hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/25"
                >
                    학습 시작하기
                </Link>
            </motion.div>
        </div>
    );
};
