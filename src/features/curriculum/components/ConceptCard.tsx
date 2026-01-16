import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

interface ConceptCardProps {
    title: string;
    content: string;
}

export const ConceptCard: React.FC<ConceptCardProps> = ({ title, content }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-xl p-8 border border-gray-700 shadow-xl w-full max-w-4xl"
        >
            <h2 className="text-2xl font-bold mb-4 text-purple-400">{title}</h2>
            <div className="prose prose-invert max-w-none text-gray-300">
                <ReactMarkdown>{content}</ReactMarkdown>
            </div>
        </motion.div>
    );
};
