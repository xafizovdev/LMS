"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Flame, Sparkles, Shield } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

/**
 * StreakCounter Component - Enhanced with freeze functionality
 * Display user's learning streak with fire animation and freeze option
 */
export function StreakCounter() {
    const { user, updateStreak, canFreeze, freezeStreak } = useAuth();

    useEffect(() => {
        updateStreak();
    }, []);

    if (!user) return null;

    const days = user.streak || 0;
    const freezeCount = user.streakFreezeCount || 0;

    // Get motivation message based on streak
    const getMotivationMessage = () => {
        if (days === 0) return "Bugun boshla!";
        if (days < 3) return "Davom eting!";
        if (days < 7) return "Ajoyib!";
        if (days < 14) return "Zo'r ketdiyapti!";
        if (days < 30) return "Chempion!";
        return "Ustoz darajasida!";
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            className="relative bg-gradient-to-br from-najot-yellow-500 to-najot-yellow-600 rounded-2xl p-6 shadow-neon-yellow overflow-hidden cursor-pointer group"
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full -ml-16 -mb-16 group-hover:scale-110 transition-transform duration-500"></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Flame className="w-6 h-6 text-white" />
                        </motion.div>
                        <h3 className="text-lg font-bold text-white">Streak</h3>
                    </div>
                    {/* Freeze Count Badge */}
                    {freezeCount > 0 && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center gap-1 px-2 py-1 bg-white/20 rounded-full"
                        >
                            <Shield className="w-4 h-4 text-white" />
                            <span className="text-xs font-bold text-white">{freezeCount}</span>
                        </motion.div>
                    )}
                </div>

                {/* Streak Days */}
                <div className="flex items-baseline gap-2 mb-3">
                    <motion.span
                        key={days}
                        initial={{ scale: 1.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-6xl font-bold text-white"
                    >
                        {days}
                    </motion.span>
                    <span className="text-3xl">🔥</span>
                </div>

                {/* Motivation Message */}
                <p className="text-white/90 font-medium text-sm mb-3">
                    {getMotivationMessage()}
                </p>

                {/* Freeze Streak Button */}
                {canFreeze && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={freezeStreak}
                        className="w-full mb-3 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors backdrop-blur-sm"
                    >
                        <Shield className="w-4 h-4" />
                        Streak Freeze ({freezeCount})
                    </motion.button>
                )}

                {/* Milestone Indicator */}
                {days > 0 && (
                    <div className="pt-3 border-t border-white/20">
                        <div className="flex items-center justify-between text-xs text-white/80 mb-2">
                            <span>Keyingi maqsad:</span>
                            <span className="font-semibold flex items-center gap-1">
                                {days < 7 ? (
                                    <>7 kun 🎯</>
                                ) : days < 30 ? (
                                    <>30 kun 🏆</>
                                ) : (
                                    <>100 kun 👑</>
                                )}
                            </span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1.5">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{
                                    width: `${days < 7
                                            ? (days / 7) * 100
                                            : days < 30
                                                ? ((days - 7) / 23) * 100
                                                : Math.min(((days - 30) / 70) * 100, 100)
                                        }%`,
                                }}
                                className="bg-white rounded-full h-1.5 transition-all duration-500"
                            ></motion.div>
                        </div>

                        {/* Milestone Messages */}
                        {days === 7 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-2 p-2 bg-white/10 rounded-lg text-center"
                            >
                                <p className="text-xs text-white font-semibold flex items-center justify-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    Haftalik Chempion!
                                </p>
                            </motion.div>
                        )}
                        {days === 30 && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-2 p-2 bg-white/10 rounded-lg text-center"
                            >
                                <p className="text-xs text-white font-semibold flex items-center justify-center gap-1">
                                    <Sparkles className="w-3 h-3" />
                                    Oylik Ustoz!
                                </p>
                            </motion.div>
                        )}
                    </div>
                )}
            </div>
        </motion.div>
    );
}
