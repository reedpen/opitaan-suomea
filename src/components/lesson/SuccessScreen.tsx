'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, ArrowRight } from 'lucide-react';

interface SuccessScreenProps {
    score: number;
    total: number;
    onFinish: () => void;
}

export default function SuccessScreen({ score, total, onFinish }: SuccessScreenProps) {
    const percentage = Math.round((score / total) * 100);
    const xpGained = score * 10; // Simple XP formula

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center"
        >
            <div className="mb-8 relative">
                <motion.div
                    initial={{ rotate: -10, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                    className="text-[#D9480F]"
                >
                    <Trophy size={80} />
                </motion.div>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="absolute -top-2 -right-2 text-yellow-400"
                >
                    <Star size={32} fill="currentColor" />
                </motion.div>
            </div>

            <h1 className="text-4xl font-bold text-[#1B4332] mb-4">Hyvää työtä!</h1>
            <p className="text-xl text-gray-600 mb-8">Great job!</p>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 w-full max-w-sm mb-8">
                <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                    <span className="text-gray-600">Score</span>
                    <span className="text-2xl font-bold text-[#1B4332]">{score}/{total}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-gray-600">XP Gained</span>
                    <span className="text-2xl font-bold text-[#D9480F]">+{xpGained} XP</span>
                </div>
            </div>

            <button
                onClick={onFinish}
                className="bg-[#1B4332] text-white px-12 py-4 rounded-xl font-semibold text-lg hover:bg-[#143326] transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
            >
                Finish Lesson
                <ArrowRight size={20} />
            </button>
        </motion.div>
    );
}
