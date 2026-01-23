'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import DrillCard from './DrillCard';
import { Drill } from './LessonRunner';

interface DrillEngineProps {
    drills: Drill[];
    onComplete: (score: number) => void;
}

export default function DrillEngine({ drills, onComplete }: DrillEngineProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showNext, setShowNext] = useState(false);

    const currentDrill = drills[currentIndex];

    const handleAnswer = (isCorrect: boolean) => {
        if (isCorrect) {
            setScore((prev) => prev + 1);
        }
        setShowNext(true);
    };

    const handleNext = () => {
        if (currentIndex < drills.length - 1) {
            setCurrentIndex((prev) => prev + 1);
            setShowNext(false);
        } else {
            onComplete(score);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 flex items-center justify-center p-4 pb-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full"
                    >
                        <DrillCard
                            drill={currentDrill}
                            onAnswer={handleAnswer}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            {showNext && (
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 flex justify-center z-10">
                    <button
                        onClick={handleNext}
                        className="bg-[#1B4332] text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-[#143326] transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        {currentIndex < drills.length - 1 ? 'Next Question' : 'Finish Lesson'}
                        <ArrowRight size={20} />
                    </button>
                </div>
            )}
        </div>
    );
}
