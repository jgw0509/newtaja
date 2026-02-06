import React, { useState } from 'react';
import { usePython } from '../../runner/hooks/usePython';
import { RotateCw, Play } from 'lucide-react';

interface PlaygroundProps {
    initialCode: string;
    language?: 'python' | 'html';
}

export const Playground: React.FC<PlaygroundProps> = ({ initialCode, language = 'python' }) => {
    const [code, setCode] = useState(initialCode);
    const { runCode, output, error, isRunning, isLoading } = usePython();
    const [htmlPreview, setHtmlPreview] = useState<string | null>(null);

    const handleRun = () => {
        if (language === 'html') {
            setHtmlPreview(code);
        } else {
            runCode(code);
        }
    };

    const handleReset = () => {
        setCode(initialCode);
        setHtmlPreview(null);
    };

    return (
        <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-6 h-[600px]">
            {/* Editor Section */}
            <div className="flex-1 flex flex-col bg-gray-900 rounded-xl border border-gray-700 overflow-hidden shadow-2xl">
                <div className="bg-gray-800 p-3 flex justify-between items-center border-b border-gray-700">
                    <span className="text-gray-400 font-mono text-sm">
                        {language === 'html' ? 'index.html' : 'playground.py'}
                    </span>
                    <div className="flex gap-2">
                        <button
                            onClick={handleReset}
                            className="p-1.5 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors"
                            title="Reset Code"
                        >
                            <RotateCw size={16} />
                        </button>
                        <button
                            onClick={handleRun}
                            disabled={language === 'python' && (isRunning || isLoading)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded text-sm font-bold transition-colors disabled:opacity-50"
                        >
                            <Play size={16} /> Run
                        </button>
                    </div>
                </div>
                <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 w-full bg-[#1e1e1e] text-gray-100 font-mono p-4 resize-none focus:outline-none text-base leading-relaxed"
                    spellCheck={false}
                />
            </div>

            {/* Output Section */}
            <div className="flex-1 md:w-1/3 flex flex-col bg-black rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
                <div className="bg-gray-900 p-3 border-b border-gray-800">
                    <span className="text-gray-400 font-mono text-sm">
                        {language === 'html' ? 'Preview' : 'Terminal'}
                    </span>
                </div>

                {language === 'html' ? (
                    <div className="flex-1 bg-white w-full h-full relative">
                        {htmlPreview ? (
                            <iframe
                                title="Playground Preview"
                                srcDoc={htmlPreview}
                                className="w-full h-full border-none"
                                sandbox="allow-scripts"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400 p-4 text-center">
                                Click Run to see HTML preview
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex-1 p-4 font-mono text-sm overflow-auto">
                        {output.length === 0 && !error && (
                            <span className="text-gray-600 italic">Run code to see output...</span>
                        )}
                        {output.map((line, i) => (
                            <div key={i} className="text-gray-100">{line}</div>
                        ))}
                        {error && (
                            <div className="text-red-400 whitespace-pre-wrap mt-2">{error}</div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
