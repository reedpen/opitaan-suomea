'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface TheoryScreenProps {
    title: string;
    content: string;
    onStart: () => void;
}

export default function TheoryScreen({ title, content, onStart }: TheoryScreenProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto p-6 pb-24"
        >
            <h1 className="text-3xl font-bold text-[#1B4332] mb-6">{title}</h1>

            <div className="prose prose-lg prose-headings:text-[#1B4332] prose-p:text-gray-700 prose-strong:text-[#D9480F]">
                <ReactMarkdown>{content}</ReactMarkdown>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 flex justify-center">
                <button
                    onClick={onStart}
                    className="bg-[#1B4332] text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-[#143326] transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
                >
                    Start Practice
                    <ArrowRight size={20} />
                </button>
            </div>
        </motion.div>
    );
}
