import { Link, useParams } from 'react-router-dom';
import { PYTHON_LEVELS, HTML_LEVELS } from '../data/levels';
import { LANGUAGES } from '../data/languages';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { useState } from 'react';

export const LevelSelect = () => {
    const { languageId } = useParams();
    const [, setForceUpdate] = useState(false);

    const levels = languageId === 'html' ? HTML_LEVELS : PYTHON_LEVELS;
    const language = LANGUAGES.find(l => l.id === languageId) || LANGUAGES[0];

    return (
        <div className="min-h-screen p-8 bg-gray-950 text-white">
            <div className={`flex justify-between items-center mb-8 bg-clip-text text-transparent bg-gradient-to-r ${language.color}`}>
                <div className="w-10">
                    <Link to="/" className="text-gray-400 hover:text-white text-sm flex items-center gap-1">
                        &larr; 홈으로
                    </Link>
                </div>
                <h2 className="text-3xl font-bold text-center">
                    {language.name} 레벨 선택
                </h2>
                <button
                    onClick={() => {
                        const isMuted = soundEngine.getMuted();
                        soundEngine.setMuted(!isMuted);
                        setForceUpdate(prev => !prev);
                    }}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                    {soundEngine.getMuted() ? <VolumeX size={24} /> : <Volume2 size={24} />}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {levels.map((level) => (
                    <Link
                        key={level.id}
                        to={`/practice/${level.id}`}
                        className="block p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-purple-500 hover:shadow-purple-500/20 hover:shadow-lg transition-all group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-2xl font-bold text-gray-500 group-hover:text-purple-400 transition-colors">
                                {level.id.replace('html-', '').padStart(2, '0')}
                            </span>
                            <span className="px-2 py-1 text-xs bg-gray-800 rounded text-gray-400 border border-gray-700">
                                LOCKED
                            </span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{level.title}</h3>
                        <p className="text-gray-400 text-sm">{level.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
};
