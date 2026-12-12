"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

/**
 * CourseCard Component
 * Display course information with animated progress bar
 */
interface CourseCardProps {
    title: string;
    icon: LucideIcon;
    progress: number; // 0-100
    totalLessons: number;
    completedLessons: number;
    category: string;
    onClick?: () => void;
}

export function CourseCard({
    title,
    icon: Icon,
    progress,
    totalLessons,
    completedLessons,
    category,
    onClick,
}: CourseCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, y: -5 }}
            onClick={onClick}
            className="glass-card p-6 cursor-pointer group transition-all duration-300"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-najot-green-500/10 text-najot-green-500 mb-2">
                        {category}
                    </span>
                    <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary group-hover:text-najot-green-500 transition-colors">
                        {title}
                    </h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-najot-green-500 to-najot-green-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-neon-green">
                    <Icon className="w-6 h-6 text-white" />
                </div>
            </div>

            {/* Progress Info */}
            <div className="flex items-center justify-between text-sm text-light-text-muted dark:text-dark-text-muted mb-3">
                <span>
                    {completedLessons}/{totalLessons} dars
                </span>
                <span className="font-semibold text-najot-green-500">{progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{
                        duration: 1.5,
                        ease: "easeOut",
                        delay: 0.2,
                    }}
                    className="h-full bg-gradient-to-r from-najot-green-500 to-najot-green-600 rounded-full progress-glow relative"
                >
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </motion.div>
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center gap-2">
                {progress === 100 ? (
                    <span className="text-xs text-najot-yellow-500 font-semibold flex items-center gap-1">
                        <span>🏆</span> Tugatildi!
                    </span>
                ) : (
                    <span className="text-xs text-light-text-secondary dark:text-dark-text-secondary">
                        Davom eting...
                    </span>
                )}
            </div>
        </motion.div>
    );
}

// Add shimmer animation to globals.css or here as inline style
// We'll add this to tailwind config later
