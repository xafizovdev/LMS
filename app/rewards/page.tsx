"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { Trophy, Gift, Star, Zap, Award, Lock, Smartphone, Laptop, Headphones, Sparkles } from "lucide-react";
import Confetti from "react-confetti";

/**
 * Rewards & Achievements Page with SPECTACULAR EFFECTS
 * Gamification with real prizes and amazing animations
 */

interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: any;
    points: number;
    unlocked: boolean;
    progress?: number;
    total?: number;
}

interface Reward {
    id: string;
    title: string;
    description: string;
    image: string;
    pointsRequired: number;
    available: number;
    icon: any;
}

export default function RewardsPage() {
    const { user, claimReward } = useAuth();
    const [selectedTab, setSelectedTab] = useState<"achievements" | "rewards">("achievements");
    const [showConfetti, setShowConfetti] = useState(false);
    const [claimedReward, setClaimedReward] = useState<string | null>(null);
    const [showParticles, setShowParticles] = useState(false);

    const achievements: Achievement[] = [
        {
            id: "first-lesson",
            title: "Birinchi Qadam",
            description: "Birinchi darsni tugatdingiz",
            icon: Star,
            points: 50,
            unlocked: true,
        },
        {
            id: "week-streak",
            title: "Hafta Championi",
            description: "7 kun ketma-ket o'qidingiz",
            icon: Zap,
            points: 200,
            unlocked: user && user.streak >= 7 ? true : false,
            progress: user?.streak || 0,
            total: 7,
        },
        {
            id: "first-course",
            title: "Kurs Ustasi",
            description: "Birinchi kursni to'liq tugatdingiz",
            icon: Trophy,
            points: 500,
            unlocked: true,
        },
        {
            id: "resume-master",
            title: "Resume Pro",
            description: "Birinchi resume yaratdingiz",
            icon: Award,
            points: 100,
            unlocked: true,
        },
        {
            id: "month-streak",
            title: "Izchil O'quvchi",
            description: "30 kun ketma-ket o'qing",
            icon: Zap,
            points: 1000,
            unlocked: false,
            progress: user?.streak || 0,
            total: 30,
        },
        {
            id: "all-courses",
            title: "Barcha Kurslar",
            description: "Barcha kurslarni tugatdingiz",
            icon: Trophy,
            points: 3000,
            unlocked: false,
            progress: 4,
            total: 6,
        },
    ];

    const rewards: Reward[] = [
        {
            id: "iphone-17-pro",
            title: "iPhone 17 Pro",
            description: "128GB, Natural Titanium",
            image: "📱",
            pointsRequired: 10000,
            available: 3,
            icon: Smartphone,
        },
        {
            id: "macbook-air",
            title: "MacBook Air M3",
            description: "13-inch, 8GB RAM, 256GB SSD",
            image: "💻",
            pointsRequired: 15000,
            available: 2,
            icon: Laptop,
        },
        {
            id: "airpods-pro",
            title: "AirPods Pro 2",
            description: "USB-C, Noise Cancelling",
            image: "🎧",
            pointsRequired: 5000,
            available: 10,
            icon: Headphones,
        },
        {
            id: "najot-course",
            title: "Najot Ta'lim Kursi",
            description: "Istalgan kurs 50% chegirma",
            image: "🎓",
            pointsRequired: 2000,
            available: 50,
            icon: Gift,
        },
    ];

    const userPoints = user?.totalPoints || 0;
    const unlockedCount = achievements.filter((a) => a.unlocked).length;

    const handleClaim = (rewardId: string) => {
        // Save to context and localStorage
        claimReward(rewardId);

        // Show celebration effects
        setClaimedReward(rewardId);
        setShowConfetti(true);
        setShowParticles(true);

        // Hide effects after 5 seconds
        setTimeout(() => {
            setShowConfetti(false);
            setTimeout(() => {
                setClaimedReward(null);
                setShowParticles(false);
            }, 500);
        }, 5000);
    };

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg relative overflow-hidden">
            <Navbar />

            {/* Confetti Effect */}
            {showConfetti && (
                <Confetti
                    width={typeof window !== "undefined" ? window.innerWidth : 300}
                    height={typeof window !== "undefined" ? window.innerHeight : 200}
                    recycle={false}
                    numberOfPieces={800}
                    gravity={0.3}
                    colors={["#10B981", "#FBBF24", "#3B82F6", "#8B5CF6", "#EC4899"]}
                />
            )}

            {/* Particles Background Effect */}
            {showParticles && (
                <div className="absolute inset-0 pointer-events-none z-50">
                    {[...Array(50)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute"
                            initial={{
                                x: typeof window !== "undefined" ? window.innerWidth / 2 : 400,
                                y: typeof window !== "undefined" ? window.innerHeight / 2 : 300,
                                scale: 0,
                                opacity: 1,
                            }}
                            animate={{
                                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 800),
                                y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 600),
                                scale: [0, 1.5, 0],
                                opacity: [1, 1, 0],
                            }}
                            transition={{
                                duration: 2 + Math.random() * 2,
                                delay: Math.random() * 0.5,
                            }}
                        >
                            <Sparkles
                                className="text-najot-yellow-500"
                                size={20 + Math.random() * 20}
                            />
                        </motion.div>
                    ))}
                </div>
            )}

            <div className="container-custom py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                Yutuqlar va Sovg'alar
                            </h1>
                            <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                Ball to'plang va ajoyib sovg'alarga ega bo'ling! 🎁
                            </p>
                        </div>

                        {/* Points Display */}
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="glass-card px-6 py-4"
                        >
                            <div className="text-center">
                                <motion.div
                                    key={userPoints}
                                    initial={{ scale: 1.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-3xl font-bold text-najot-yellow-500 mb-1"
                                >
                                    {userPoints.toLocaleString()}
                                </motion.div>
                                <div className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                    Ball
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedTab("achievements")}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${selectedTab === "achievements"
                                ? "bg-najot-green-500 text-white shadow-neon-green"
                                : "bg-light-elevated dark:bg-dark-elevated text-light-text-secondary dark:text-dark-text-secondary hover:bg-najot-green-500/10"
                                }`}
                        >
                            <Trophy className="w-5 h-5 inline mr-2" />
                            Yutuqlar ({unlockedCount}/{achievements.length})
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedTab("rewards")}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${selectedTab === "rewards"
                                ? "bg-najot-yellow-500 text-white shadow-neon-yellow"
                                : "bg-light-elevated dark:bg-dark-elevated text-light-text-secondary dark:text-dark-text-secondary hover:bg-najot-yellow-500/10"
                                }`}
                        >
                            <Gift className="w-5 h-5 inline mr-2" />
                            Sovg'alar
                        </motion.button>
                    </div>
                </motion.div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    {selectedTab === "achievements" ? (
                        <motion.div
                            key="achievements"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {achievements.map((achievement, index) => {
                                const Icon = achievement.icon;
                                const progressPercent =
                                    achievement.progress && achievement.total
                                        ? (achievement.progress / achievement.total) * 100
                                        : 100;

                                return (
                                    <motion.div
                                        key={achievement.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`glass-card relative overflow-hidden ${achievement.unlocked
                                            ? "border-2 border-najot-green-500/50 shadow-neon-green"
                                            : ""
                                            }`}
                                    >
                                        {/* Unlocked Badge */}
                                        {achievement.unlocked && (
                                            <motion.div
                                                initial={{ scale: 0, rotate: -180 }}
                                                animate={{ scale: 1, rotate: 0 }}
                                                className="absolute top-4 right-4 z-20"
                                            >
                                                <div className="w-10 h-10 bg-najot-green-500 rounded-full flex items-center justify-center shadow-neon-green">
                                                    <Star className="w-5 h-5 text-white fill-white" />
                                                </div>
                                            </motion.div>
                                        )}

                                        {/* Locked Overlay */}
                                        {!achievement.unlocked && (
                                            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-10">
                                                <motion.div
                                                    animate={{ scale: [1, 1.1, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                >
                                                    <Lock className="w-12 h-12 text-slate-400" />
                                                </motion.div>
                                            </div>
                                        )}

                                        {/* Icon */}
                                        <motion.div
                                            animate={
                                                achievement.unlocked
                                                    ? { rotate: [0, 10, -10, 0] }
                                                    : {}
                                            }
                                            transition={{ duration: 0.5 }}
                                            className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${achievement.unlocked
                                                ? "bg-gradient-to-br from-najot-green-500 to-najot-green-600 shadow-neon-green"
                                                : "bg-slate-600"
                                                }`}
                                        >
                                            <Icon className="w-10 h-10 text-white" />
                                        </motion.div>

                                        {/* Info */}
                                        <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                            {achievement.title}
                                        </h3>
                                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                                            {achievement.description}
                                        </p>

                                        {/* Progress Bar */}
                                        {achievement.progress !== undefined && achievement.total && (
                                            <div className="mb-4">
                                                <div className="flex items-center justify-between text-xs mb-2">
                                                    <span className="text-light-text-muted dark:text-dark-text-muted">
                                                        {achievement.progress}/{achievement.total}
                                                    </span>
                                                    <span className="text-najot-green-500 font-semibold">
                                                        {Math.round(progressPercent)}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${progressPercent}%` }}
                                                        transition={{ duration: 1, ease: "easeOut" }}
                                                        className="h-full bg-gradient-to-r from-najot-green-500 to-najot-green-600 rounded-full"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {/* Points */}
                                        <div className="flex items-center gap-2">
                                            <div className="px-3 py-1 bg-najot-yellow-500/10 border border-najot-yellow-500/30 rounded-lg">
                                                <span className="text-najot-yellow-600 dark:text-najot-yellow-400 font-bold text-sm">
                                                    +{achievement.points} ball
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="rewards"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {rewards.map((reward, index) => {
                                const canClaim = userPoints >= reward.pointsRequired;
                                const isClaimed = claimedReward === reward.id;
                                const alreadyClaimed = user?.claimedRewards.includes(reward.id) || false;

                                return (
                                    <motion.div
                                        key={reward.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        whileHover={{ scale: alreadyClaimed ? 1 : 1.05, y: alreadyClaimed ? 0 : -10 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`glass-card relative overflow-hidden group ${alreadyClaimed ? "border-2 border-najot-green-500/50" : ""
                                            }`}
                                    >
                                        {/* Already Claimed Badge */}
                                        {alreadyClaimed && (
                                            <div className="absolute top-4 right-4 z-20">
                                                <div className="px-3 py-1 bg-najot-green-500 rounded-full shadow-neon-green">
                                                    <span className="text-white text-xs font-bold">✓ Olingan</span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Claimed Effect */}
                                        {isClaimed && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute inset-0 bg-najot-green-500/20 backdrop-blur-sm flex items-center justify-center z-20"
                                            >
                                                <motion.div
                                                    initial={{ scale: 0, rotate: -180 }}
                                                    animate={{ scale: 1, rotate: 0 }}
                                                    className="text-center"
                                                >
                                                    <Trophy className="w-20 h-20 text-najot-green-500 mb-4 mx-auto" />
                                                    <p className="text-2xl font-bold text-najot-green-600 dark:text-najot-green-400">
                                                        Tabriklaymiz! 🎉
                                                    </p>
                                                </motion.div>
                                            </motion.div>
                                        )}

                                        {/* Image/Icon */}
                                        <motion.div
                                            animate={{
                                                rotate: canClaim && !alreadyClaimed ? [0, 5, -5, 0] : 0,
                                                scale: canClaim && !alreadyClaimed ? [1, 1.1, 1] : 1,
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                repeatType: "reverse",
                                            }}
                                            className="text-8xl mb-4 text-center"
                                        >
                                            {reward.image}
                                        </motion.div>

                                        {/* Title */}
                                        <h3 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2 text-center">
                                            {reward.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4 text-center">
                                            {reward.description}
                                        </p>

                                        {/* Points Required */}
                                        <div className="flex items-center justify-center gap-2 mb-4">
                                            <Star className="w-5 h-5 text-najot-yellow-500 fill-najot-yellow-500" />
                                            <span className="text-xl font-bold text-najot-yellow-600 dark:text-najot-yellow-400">
                                                {reward.pointsRequired.toLocaleString()} ball
                                            </span>
                                        </div>

                                        {/* Available */}
                                        <p className="text-xs text-light-text-muted dark:text-dark-text-muted text-center mb-4">
                                            {reward.available} ta mavjud
                                        </p>

                                        {/* Claim Button */}
                                        <motion.button
                                            whileHover={canClaim && !alreadyClaimed ? { scale: 1.05 } : {}}
                                            whileTap={canClaim && !alreadyClaimed ? { scale: 0.95 } : {}}
                                            onClick={() => canClaim && !alreadyClaimed && handleClaim(reward.id)}
                                            disabled={!canClaim || alreadyClaimed}
                                            className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden ${alreadyClaimed
                                                    ? "bg-najot-green-500 text-white cursor-default"
                                                    : canClaim
                                                        ? "bg-najot-green-500 hover:bg-najot-green-600 text-white shadow-neon-green"
                                                        : "bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed"
                                                }`}
                                        >
                                            {canClaim && !alreadyClaimed && (
                                                <motion.div
                                                    animate={{ x: ["-100%", "100%"] }}
                                                    transition={{
                                                        duration: 2,
                                                        repeat: Infinity,
                                                        ease: "linear",
                                                    }}
                                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                                />
                                            )}
                                            <span className="relative z-10">
                                                {alreadyClaimed
                                                    ? "✓ Olingan"
                                                    : canClaim
                                                        ? "Olish 🎁"
                                                        : `Yana ${(reward.pointsRequired - userPoints).toLocaleString()} ball kerak`
                                                }
                                            </span>
                                        </motion.button>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
