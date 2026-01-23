"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lock, Check, Star } from "lucide-react";
import { clsx } from "clsx";

interface NodeProps {
    title: string;
    status: "locked" | "current" | "completed";
    onClick?: () => void;
    index: number;
}

export const Node: React.FC<NodeProps> = ({ title, status, onClick, index }) => {
    const isLocked = status === "locked";
    const isCurrent = status === "current";
    const isCompleted = status === "completed";

    // Calculate horizontal offset for S-curve
    const xOffset = Math.sin(index * 0.8) * 60;

    return (
        <div
            className="relative flex justify-center py-4"
            style={{ transform: `translateX(${xOffset}px)` }}
        >
            <motion.div
                whileHover={!isLocked ? { scale: 1.1 } : {}}
                whileTap={!isLocked ? { scale: 0.95 } : {}}
                onClick={!isLocked ? onClick : undefined}
                className={clsx(
                    "relative flex items-center justify-center w-20 h-20 rounded-full border-b-4 cursor-pointer transition-all duration-300 z-10",
                    isLocked && "bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed",
                    isCurrent && "bg-primary border-secondary text-white shadow-lg shadow-primary/30 ring-4 ring-secondary/30",
                    isCompleted && "bg-secondary border-primary text-primary"
                )}
            >
                {isLocked && <Lock className="w-8 h-8" />}
                {isCurrent && <Star className="w-8 h-8 fill-current animate-pulse" />}
                {isCompleted && <Check className="w-8 h-8 stroke-[3]" />}

                {/* Tooltip for Current Node */}
                {isCurrent && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute -top-12 bg-white text-primary px-3 py-1 rounded-lg shadow-md border border-gray-100 whitespace-nowrap font-handwriting text-lg"
                    >
                        Sisu! You got this!
                        <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-gray-100 transform rotate-45"></div>
                    </motion.div>
                )}
            </motion.div>

            {/* Label */}
            <div className={clsx(
                "absolute top-24 text-sm font-bold px-3 py-1 rounded-lg transition-colors",
                isLocked ? "text-gray-400" : "text-gray-700 bg-white/80 backdrop-blur-sm shadow-sm"
            )}>
                {title}
            </div>
        </div>
    );
};
