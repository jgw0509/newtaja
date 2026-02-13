import { Link, useParams } from 'react-router-dom';
import { PYTHON_LEVELS, HTML_LEVELS } from '../data/levels';
import { LANGUAGES } from '../data/languages';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { useState, useEffect } from 'react';
import { isLevelCompleted, syncLevelsWithApi } from '../utils/levelProgress';

export const LevelSelect = () => {
    const { languageId } = useParams();
    const [, setForceUpdate] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);

    useEffect(() => {
        setIsSyncing(true);
        syncLevelsWithApi().then(() => {
            setIsSyncing(false);
            setForceUpdate(prev => !prev);
        });
    }, []);

    const levels = languageId === 'html' ? HTML_LEVELS : PYTHON_LEVELS;
    const language = LANGUAGES.find(l => l.id === languageId) || LANGUAGES[0];

    // 완료된 레벨 개수 (해당 언어만)
    const completedInLanguage = levels.filter(l => isLevelCompleted(l.id)).length;

    return (
        <div className="min-h-screen p-8 bg-gray-950 text-white">
            <div className={`flex justify-between items-center mb-8 bg-clip-text text-transparent bg-gradient-to-r ${language.color}`}>
                <div className="w-10">
                    <Link to="/" className="text-gray-400 hover:text-white text-sm flex items-center gap-1">
                        &larr; 홈으로
                    </Link>
                </div>
                <div className="text-center">
                    <h2 className="text-3xl font-bold">
                        {language.name} 레벨 선택
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                        {isSyncing ? '기록 동기화 중...' : `진행률: ${completedInLanguage} / ${levels.length} 완료`}
                    </p>
                </div>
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
                {levels.map((level) => {
                    const completed = isLevelCompleted(level.id);

                    return (
                        <Link
                            key={level.id}
                            to={`/practice/${level.id}`}
                            className={`block p-6 bg-gray-900 border rounded-xl hover:shadow-lg transition-all group ${completed
                                ? 'border-green-500/50 hover:border-green-400 hover:shadow-green-500/20'
                                : 'border-gray-800 hover:border-purple-500 hover:shadow-purple-500/20'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className={`text-2xl font-bold transition-colors ${completed ? 'text-green-400' : 'text-gray-500 group-hover:text-purple-400'
                                    }`}>
                                    {level.id.replace('html-', '').padStart(2, '0')}
                                </span>
                                {completed ? (
                                    <span className="px-2 py-1 text-xs bg-green-900/50 rounded text-green-400 border border-green-500/50 flex items-center gap-1">
                                        ✓ 완료
                                    </span>
                                ) : (
                                    <span className="px-2 py-1 text-xs bg-gray-800 rounded text-gray-400 border border-gray-700">
                                        미완료
                                    </span>
                                )}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{level.title}</h3>
                            <p className="text-gray-400 text-sm">{level.description}</p>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
};
