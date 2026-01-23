'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Drill } from './LessonRunner';

interface DrillCardProps {
    drill: Drill;
    onAnswer: (isCorrect: boolean) => void;
}

export default function DrillCard({ drill, onAnswer }: DrillCardProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

    const handleSubmit = () => {
        if (!selectedOption) return;

        const isCorrect = selectedOption === drill.correctAnswer;
        setIsSubmitted(true);
        setFeedback(isCorrect ? 'correct' : 'incorrect');
        onAnswer(isCorrect);
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            <h2 className="text-2xl font-bold text-[#1B4332] mb-8">{drill.question}</h2>

            <div className="space-y-4">
                {drill.options?.map((option) => (
                    <button
                        key={option}
                        onClick={() => !isSubmitted && setSelectedOption(option)}
                        disabled={isSubmitted}
                        className={twMerge(
                            "w-full p-4 rounded-xl border-2 text-left transition-all duration-200 text-lg font-medium",
                            selectedOption === option
                                ? "border-[#1B4332] bg-[#E8F5E9] text-[#1B4332]"
                                : "border-gray-200 bg-white hover:border-[#B7E4C7] text-gray-700",
                            isSubmitted && option === drill.correctAnswer && "border-[#1B4332] bg-[#B7E4C7] text-[#1B4332]",
                            isSubmitted && selectedOption === option && selectedOption !== drill.correctAnswer && "border-red-500 bg-red-50 text-red-700"
                        )}
                    >
                        <div className="flex items-center justify-between">
                            <span>{option}</span>
                            {isSubmitted && option === drill.correctAnswer && <Check size={20} />}
                            {isSubmitted && selectedOption === option && selectedOption !== drill.correctAnswer && <X size={20} />}
                        </div>
                    </button>
                ))}
            </div>

            {!isSubmitted && (
                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleSubmit}
                        disabled={!selectedOption}
                        className="bg-[#1B4332] text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-[#143326] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Check Answer
                    </button>
                </div>
            )}

            {isSubmitted && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={twMerge(
                        "mt-8 p-6 rounded-xl border-2",
                        feedback === 'correct' ? "bg-[#B7E4C7]/20 border-[#B7E4C7]" : "bg-red-50 border-red-100"
                    )}
                >
                    <div className="flex items-start gap-4">
                        <div className={twMerge(
                            "p-2 rounded-full",
                            feedback === 'correct' ? "bg-[#B7E4C7] text-[#1B4332]" : "bg-red-100 text-red-600"
                        )}>
                            {feedback === 'correct' ? <Check size={24} /> : <X size={24} />}
                        </div>
                        <div>
                            <h3 className={twMerge(
                                "text-lg font-bold mb-1",
                                feedback === 'correct' ? "text-[#1B4332]" : "text-red-700"
                            )}>
                                {feedback === 'correct' ? 'Correct!' : 'Incorrect'}
                            </h3>
                            <p className="text-gray-700">{drill.explanation}</p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
