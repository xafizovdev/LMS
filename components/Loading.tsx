"use client";

import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";

/**
 * Modern Loading Component with Multiple Variants
 */

// Skeleton Card Component
export function SkeletonCard() {
    return (
        <div className="glass-card animate-pulse">
            <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-300 dark:bg-slate-700"></div>
                <div className="w-16 h-6 rounded-full bg-slate-300 dark:bg-slate-700"></div>
            </div>
            <div className="space-y-3">
                <div className="h-6 bg-slate-300 dark:bg-slate-700 rounded w-3/4"></div>
                <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
                <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-5/6"></div>
            </div>
        </div>
    );
}

// Skeleton Stats Card
export function SkeletonStatsCard() {
    return (
        <div className="glass-card animate-pulse">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-300 dark:bg-slate-700"></div>
                <div className="space-y-2">
                    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-20"></div>
                    <div className="h-8 bg-slate-300 dark:bg-slate-700 rounded w-16"></div>
                </div>
            </div>
            <div className="h-2 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
        </div>
    );
}

// Full Page Loading
export function PageLoader() {
    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
            >
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                        scale: { duration: 1, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="w-16 h-16 mx-auto mb-4"
                >
                    <div className="w-16 h-16 border-4 border-najot-green-500 border-t-transparent rounded-full"></div>
                </motion.div>
                <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-light-text-primary dark:text-dark-text-primary font-medium"
                >
                    Yuklanmoqda...
                </motion.p>
            </motion.div>
        </div>
    );
}

// Spinner Component
export function Spinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
    const sizes = {
        sm: "w-4 h-4",
        md: "w-8 h-8",
        lg: "w-12 h-12",
    };

    return (
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
            <Loader2 className={`${sizes[size]} text-najot-green-500`} />
        </motion.div>
    );
}

// Skeleton Dashboard Layout
export function DashboardSkeleton() {
    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            {/* Navbar Skeleton */}
            <div className="glass-card mb-6 animate-pulse">
                <div className="container-custom py-4">
                    <div className="flex items-center justify-between">
                        <div className="h-8 w-32 bg-slate-300 dark:bg-slate-700 rounded"></div>
                        <div className="flex items-center gap-4">
                            <div className="h-8 w-8 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                            <div className="h-8 w-8 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-custom py-8">
                {/* Header Skeleton */}
                <div className="mb-8 animate-pulse">
                    <div className="h-10 bg-slate-300 dark:bg-slate-700 rounded w-64 mb-2"></div>
                    <div className="h-6 bg-slate-300 dark:bg-slate-700 rounded w-96"></div>
                </div>

                {/* Stats Grid Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <SkeletonStatsCard />
                    <SkeletonStatsCard />
                    <SkeletonStatsCard />
                </div>

                {/* Today's Focus Skeleton */}
                <div className="mb-8">
                    <div className="h-8 bg-slate-300 dark:bg-slate-700 rounded w-48 mb-4 animate-pulse"></div>
                    <div className="glass-card animate-pulse">
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 rounded-xl bg-slate-300 dark:bg-slate-700"></div>
                            <div className="flex-1 space-y-3">
                                <div className="h-6 bg-slate-300 dark:bg-slate-700 rounded w-20"></div>
                                <div className="h-8 bg-slate-300 dark:bg-slate-700 rounded w-3/4"></div>
                                <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
                                <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-5/6"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Courses Grid Skeleton */}
                <div className="h-8 bg-slate-300 dark:bg-slate-700 rounded w-48 mb-6 animate-pulse"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </div>
            </div>
        </div>
    );
}

// Shimmer effect for skeleton
export function SkeletonShimmer({ className = "" }: { className?: string }) {
    return (
        <div className={`relative overflow-hidden bg-slate-200 dark:bg-slate-700 rounded ${className}`}>
            <motion.div
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["0%", "200%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}

// Modern Pulse Loader
export function PulseLoader() {
    return (
        <div className="flex items-center justify-center gap-2">
            {[0, 1, 2].map((i) => (
                <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full bg-najot-green-500"
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                    }}
                />
            ))}
        </div>
    );
}

// Premium Loading Screen
export function PremiumLoader() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-najot-green-500 via-blue-500 to-purple-600 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                {/* Logo Animation */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="mb-8"
                >
                    <div className="w-20 h-20 mx-auto bg-white rounded-2xl shadow-2xl flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-najot-green-500" />
                    </div>
                </motion.div>

                {/* Loading Text */}
                <motion.h2
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-2xl font-bold text-white mb-4"
                >
                    Najot Ta'lim
                </motion.h2>

                {/* Progress Dots */}
                <PulseLoader />

                {/* Loading Message */}
                <motion.p
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-white/80 mt-4 text-sm"
                >
                    Platformangiz tayyorlanmoqda...
                </motion.p>
            </motion.div>
        </div>
    );
}
