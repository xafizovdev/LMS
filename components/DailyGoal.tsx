"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Circle, Target, Plus, Trash2, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

/**
 * DailyGoal Component - Enhanced with custom goal creation
 * Display and track daily learning goals with add/delete functionality
 */
export function DailyGoal() {
    const { user, addDailyGoal, toggleDailyGoal, deleteDailyGoal } = useAuth();
    const [isAdding, setIsAdding] = useState(false);
    const [newGoalTitle, setNewGoalTitle] = useState("");

    if (!user) return null;

    const goals = user.dailyGoals || [];
    const completed = goals.filter((g) => g.completed).length;
    const total = goals.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    const isCompleted = total > 0 && completed >= total;

    const handleAddGoal = () => {
        if (newGoalTitle.trim()) {
            addDailyGoal(newGoalTitle.trim());
            setNewGoalTitle("");
            setIsAdding(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleAddGoal();
        } else if (e.key === "Escape") {
            setIsAdding(false);
            setNewGoalTitle("");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            className="glass-card group"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-500" />
                    <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary">
                        Bugungi Maqsadlar
                    </h3>
                </div>
                <div className="flex items-center gap-2">
                    {isCompleted && total > 0 && (
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="w-8 h-8 bg-najot-green-500 rounded-full flex items-center justify-center"
                        >
                            <CheckCircle2 className="w-5 h-5 text-white" />
                        </motion.div>
                    )}
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="w-8 h-8 rounded-full bg-najot-green-500 hover:bg-najot-green-600 flex items-center justify-center transition-colors"
                        title="Maqsad qo'shish"
                    >
                        {isAdding ? (
                            <X className="w-4 h-4 text-white" />
                        ) : (
                            <Plus className="w-4 h-4 text-white" />
                        )}
                    </button>
                </div>
            </div>

            {/* Progress Circle */}
            {total > 0 && (
                <div className="flex items-center justify-center mb-6">
                    <div className="relative w-32 h-32">
                        {/* Background Circle */}
                        <svg className="transform -rotate-90 w-32 h-32">
                            <circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                className="text-slate-200 dark:text-slate-700"
                            />
                            {/* Progress Circle */}
                            <motion.circle
                                cx="64"
                                cy="64"
                                r="56"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                strokeDasharray={2 * Math.PI * 56}
                                initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                                animate={{
                                    strokeDashoffset:
                                        2 * Math.PI * 56 - (2 * Math.PI * 56 * percentage) / 100,
                                }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="text-blue-500"
                                strokeLinecap="round"
                            />
                        </svg>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                {completed}/{total}
                            </span>
                            <span className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                {percentage}%
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Goal Form */}
            <AnimatePresence>
                {isAdding && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-4"
                    >
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newGoalTitle}
                                onChange={(e) => setNewGoalTitle(e.target.value)}
                                onKeyDown={handleKeyPress}
                                placeholder="Yangi maqsad kiriting..."
                                className="flex-1 px-3 py-2 bg-light-elevated dark:bg-dark-elevated rounded-lg text-sm text-light-text-primary dark:text-dark-text-primary placeholder:text-light-text-muted dark:placeholder:text-dark-text-muted focus:outline-none focus:ring-2 focus:ring-najot-green-500"
                                autoFocus
                            />
                            <button
                                onClick={handleAddGoal}
                                disabled={!newGoalTitle.trim()}
                                className="px-4 py-2 bg-najot-green-500 hover:bg-najot-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition-colors"
                            >
                                Qo'shish
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Goals List */}
            <div className="space-y-2">
                <AnimatePresence>
                    {goals.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-8"
                        >
                            <Target className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                            <p className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                Bugungi maqsad qo'shish uchun + tugmasini bosing
                            </p>
                        </motion.div>
                    ) : (
                        goals.map((goal, index) => (
                            <motion.div
                                key={goal.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-300 group/item"
                            >
                                <button
                                    onClick={() => toggleDailyGoal(goal.id)}
                                    className="flex-shrink-0 focus:outline-none"
                                >
                                    {goal.completed ? (
                                        <motion.div
                                            initial={{ scale: 0.8 }}
                                            animate={{ scale: 1 }}
                                            whileHover={{ scale: 1.1 }}
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-najot-green-500" />
                                        </motion.div>
                                    ) : (
                                        <motion.div whileHover={{ scale: 1.1 }}>
                                            <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                                        </motion.div>
                                    )}
                                </button>
                                <span
                                    className={`flex-1 text-sm ${goal.completed
                                            ? "text-light-text-muted dark:text-dark-text-muted line-through"
                                            : "text-light-text-primary dark:text-dark-text-primary"
                                        }`}
                                >
                                    {goal.title}
                                </span>
                                <button
                                    onClick={() => deleteDailyGoal(goal.id)}
                                    className="opacity-0 group-hover/item:opacity-100 flex-shrink-0 p-1 hover:bg-red-500/10 rounded transition-all"
                                    title="O'chirish"
                                >
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                </button>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Completion Message */}
            {isCompleted && total > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-najot-green-500/10 border border-najot-green-500/30 rounded-xl text-center"
                >
                    <p className="text-sm font-semibold text-najot-green-600 dark:text-najot-green-400">
                        🎉 Tabriklaymiz! Bugungi barcha maqsadlarni bajardingiz!
                    </p>
                </motion.div>
            )}
        </motion.div>
    );
}
