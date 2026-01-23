'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import TheoryScreen from './TheoryScreen';
import DrillEngine from './DrillEngine';
import SuccessScreen from './SuccessScreen';
import lesson1Data from '@/lib/data/lesson_1.json'; // Temporary import for testing

// Types (move to a shared types file later)
export interface Drill {
    id: string;
    type: 'multiple-choice' | 'fill-in-the-blank'; // Add more types as needed
    question: string;
    options?: string[];
    correctAnswer: string;
    explanation: string;
}

export interface LessonContent {
    id: string;
    title: string;
    theory: string;
    examples: any[];
    drills: Drill[];
}

interface LessonRunnerProps {
    lessonId: string;
    onClose?: () => void;
}

type Step = 'intro' | 'drill' | 'outro';

export default function LessonRunner({ lessonId, onClose }: LessonRunnerProps) {
    const router = useRouter();
    const [step, setStep] = useState<Step>('intro');
    const [score, setScore] = useState(0);
    const [lessonData, setLessonData] = useState<LessonContent | null>(null);

    // Mock fetch for now
    useEffect(() => {
        // In a real app, fetch based on lessonId
        // const data = await fetchLesson(lessonId);
        setLessonData(lesson1Data as any);
    }, [lessonId]);

    const handleClose = () => {
        if (confirm("Are you sure? Your progress in this lesson won't be saved.")) {
            if (onClose) {
                onClose();
            } else {
                router.back();
            }
        }
    };

    const handleStartPractice = () => {
        setStep('drill');
    };

    const handleDrillComplete = (finalScore: number) => {
        setScore(finalScore);
        setStep('outro');
    };

    const handleFinish = async () => {
        // TODO: Update DB
        console.log('Lesson finished, score:', score);
        if (onClose) {
            onClose();
        } else {
            router.push('/dashboard'); // Or wherever
        }
    };

    if (!lessonData) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="fixed inset-0 bg-white z-50 flex flex-col">
            {/* Header / Progress Bar */}
            <div className="h-16 border-b border-gray-200 flex items-center justify-between px-4 bg-white relative">
                <div className="flex-1 mr-4">
                    {/* Simple Progress Bar Placeholder - DrillEngine will handle detailed progress if needed, 
               or we lift state up. For now, let's keep it simple. */}
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#1B4332] transition-all duration-500"
                            style={{ width: step === 'intro' ? '10%' : step === 'outro' ? '100%' : '50%' }}
                        />
                    </div>
                </div>
                <button
                    onClick={handleClose}
                    className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto bg-[#F8F9FA]">
                <AnimatePresence mode="wait">
                    {step === 'intro' && (
                        <TheoryScreen
                            key="intro"
                            content={lessonData.theory}
                            title={lessonData.title}
                            onStart={handleStartPractice}
                        />
                    )}
                    {step === 'drill' && (
                        <DrillEngine
                            key="drill"
                            drills={lessonData.drills}
                            onComplete={handleDrillComplete}
                        />
                    )}
                    {step === 'outro' && (
                        <SuccessScreen
                            key="outro"
                            score={score}
                            total={lessonData.drills.length}
                            onFinish={handleFinish}
                        />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
