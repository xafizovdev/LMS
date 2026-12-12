"use client";

import { motion } from "framer-motion";
import {
    Trophy,
    Target,
    Rocket,
    Star,
    CheckCircle2,
    Lock,
    TrendingUp,
    Award,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { mockUser, getCourseProgress, mockCourses } from "@/lib/mockData";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Career Journey Page
 * Visual roadmap showing user's progress from Beginner to Senior
 * Hybrid feature combining Option 1 (LMS) with Option 2 (Career Path)
 */
export default function JourneyPage() {
    const { t } = useLanguage();
    // Calculate user's overall progress
    const totalProgress =
        mockUser.enrolledCourses.reduce((acc, courseId) => {
            return acc + getCourseProgress(courseId);
        }, 0) / mockUser.enrolledCourses.length;

    // Career levels with requirements
    const careerLevels = [
        {
            id: "beginner",
            title: "Beginner",
            icon: Star,
            description: "Dasturlashga kirish bosqichi",
            requirements: [
                "HTML/CSS asoslari",
                "JavaScript fundamentals",
                "Birinchi loyiha",
            ],
            progressRequired: 0,
            color: "bg-blue-500",
            glowColor: "shadow-[0_0_20px_rgba(59,130,246,0.5)]",
        },
        {
            id: "junior",
            title: "Junior Developer",
            icon: Target,
            description: "Yangi boshlovchi dasturchi",
            requirements: [
                "React.js yoki boshqa framework",
                "Git va version control",
                "3+ portfolio loyiha",
                "TypeScript asoslari",
            ],
            progressRequired: 40,
            color: "bg-najot-green-500",
            glowColor: "shadow-neon-green",
        },
        {
            id: "middle",
            title: "Middle Developer",
            icon: Rocket,
            description: "Tajribali dasturchi",
            requirements: [
                "Full-Stack development",
                "Database boshqaruvi",
                "API yaratish va integratsiya",
                "Team collaboration",
                "Code review tajribasi",
            ],
            progressRequired: 70,
            color: "bg-najot-yellow-500",
            glowColor: "shadow-neon-yellow",
        },
        {
            id: "senior",
            title: "Senior Developer",
            icon: Trophy,
            description: "Mutaxassis dasturchi",
            requirements: [
                "Architecture design",
                "Mentorship va leadership",
                "Performance optimization",
                "System scalability",
                "10+ real loyihalar",
            ],
            progressRequired: 90,
            color: "bg-purple-500",
            glowColor: "shadow-[0_0_20px_rgba(168,85,247,0.5)]",
        },
    ];

    // Find current level
    const currentLevelIndex = careerLevels.findIndex(
        (level, index) =>
            totalProgress >= level.progressRequired &&
            (index === careerLevels.length - 1 ||
                totalProgress < careerLevels[index + 1].progressRequired)
    );

    const currentLevel = careerLevels[currentLevelIndex];
    const nextLevel = careerLevels[currentLevelIndex + 1];

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            <Navbar />

            <div className="container-custom py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                        {t("journey.title")}
                    </h1>
                    <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
                        {t("journey.subtitle")}
                    </p>
                </motion.div>

                {/* Current Status Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card max-w-3xl mx-auto mb-12 overflow-hidden"
                >
                    <div className={`${currentLevel.color} p-6 text-white`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                                    <currentLevel.icon className="w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-sm opacity-90 mb-1">{t("journey.your_level")}</p>
                                    <h2 className="text-3xl font-bold">{mockUser.level}</h2>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm opacity-90 mb-1">{t("journey.overall_progress")}</p>
                                <p className="text-3xl font-bold">{Math.round(totalProgress)}%</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="flex items-center justify-between text-sm text-light-text-muted dark:text-dark-text-muted mb-2">
                            <span>Keyingi daraja: {nextLevel?.title || "Senior"}</span>
                            <span>
                                {nextLevel
                                    ? `${nextLevel.progressRequired - Math.round(totalProgress)}% qoldi`
                                    : "Maksimal daraja!"}
                            </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${totalProgress}%` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className={`h-3 rounded-full ${currentLevel.color} ${currentLevel.glowColor}`}
                            ></motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Career Roadmap Timeline */}
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-8 text-center">
                        {t("journey.career_roadmap")}
                    </h2>

                    {/* Desktop Timeline (Vertical) */}
                    <div className="hidden md:block relative">
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-najot-green-500 via-najot-yellow-500 to-purple-500 opacity-20"></div>

                        {careerLevels.map((level, index) => {
                            const isCompleted = totalProgress >= level.progressRequired;
                            const isCurrent = currentLevel.id === level.id;
                            const isLocked = totalProgress < level.progressRequired;

                            return (
                                <motion.div
                                    key={level.id}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.2 }}
                                    className={`relative mb-16 ${index % 2 === 0 ? "text-right pr-1/2" : "text-left pl-1/2 ml-auto"
                                        } w-[calc(50%-2rem)]`}
                                >
                                    {/* Timeline Node */}
                                    <div
                                        className={`absolute top-8 ${index % 2 === 0 ? "-right-5" : "-left-5"
                                            } transform -translate-y-1/2`}
                                    >
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center ${isCompleted
                                                ? `${level.color} ${level.glowColor}`
                                                : "bg-slate-300 dark:bg-slate-700"
                                                } transition-all duration-500 ${isCurrent ? "scale-125 ring-4 ring-white dark:ring-slate-900" : ""
                                                }`}
                                        >
                                            {isCompleted ? (
                                                <CheckCircle2 className="w-5 h-5 text-white" />
                                            ) : (
                                                <Lock className="w-5 h-5 text-slate-500" />
                                            )}
                                        </div>
                                    </div>

                                    {/* Level Card */}
                                    <div
                                        className={`glass-card ${isCurrent ? "ring-2 ring-najot-green-500" : ""
                                            } ${isLocked ? "opacity-60" : ""}`}
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <div
                                                className={`w-12 h-12 rounded-xl ${isCompleted ? level.color : "bg-slate-300 dark:bg-slate-700"
                                                    } flex items-center justify-center`}
                                            >
                                                <level.icon className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary">
                                                    {level.title}
                                                </h3>
                                                <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                    {level.progressRequired}%+ progress kerak
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
                                            {level.description}
                                        </p>
                                        <ul className="space-y-2">
                                            {level.requirements.map((req, i) => (
                                                <li
                                                    key={i}
                                                    className="text-xs text-light-text-muted dark:text-dark-text-muted flex items-start gap-2"
                                                >
                                                    <CheckCircle2
                                                        className={`w-3 h-3 flex-shrink-0 mt-0.5 ${isCompleted
                                                            ? "text-najot-green-500"
                                                            : "text-slate-400"
                                                            }`}
                                                    />
                                                    <span>{req}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Mobile Timeline (Stacked) */}
                    <div className="md:hidden space-y-6">
                        {careerLevels.map((level, index) => {
                            const isCompleted = totalProgress >= level.progressRequired;
                            const isCurrent = currentLevel.id === level.id;
                            const isLocked = totalProgress < level.progressRequired;

                            return (
                                <motion.div
                                    key={level.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className={`glass-card ${isCurrent ? "ring-2 ring-najot-green-500" : ""
                                        } ${isLocked ? "opacity-60" : ""}`}
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div
                                            className={`w-12 h-12 rounded-xl ${isCompleted ? level.color : "bg-slate-300 dark:bg-slate-700"
                                                } flex items-center justify-center`}
                                        >
                                            <level.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary">
                                                {level.title}
                                            </h3>
                                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                {level.progressRequired}%+ progress
                                            </p>
                                        </div>
                                        {isCompleted && (
                                            <CheckCircle2 className="w-6 h-6 text-najot-green-500" />
                                        )}
                                        {isLocked && <Lock className="w-6 h-6 text-slate-400" />}
                                    </div>
                                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-3">
                                        {level.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {level.requirements.map((req, i) => (
                                            <li
                                                key={i}
                                                className="text-xs text-light-text-muted dark:text-dark-text-muted flex items-start gap-2"
                                            >
                                                <CheckCircle2
                                                    className={`w-3 h-3 flex-shrink-0 mt-0.5 ${isCompleted ? "text-najot-green-500" : "text-slate-400"
                                                        }`}
                                                />
                                                <span>{req}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Job Market Insights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="mt-16 max-w-4xl mx-auto"
                >
                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6 text-center">
                        {t("journey.job_market")}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="glass-card text-center">
                            <TrendingUp className="w-10 h-10 text-najot-green-500 mx-auto mb-3" />
                            <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                $45K+
                            </p>
                            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                O'rtacha Junior maosh (yillik)
                            </p>
                        </div>
                        <div className="glass-card text-center">
                            <Award className="w-10 h-10 text-najot-yellow-500 mx-auto mb-3" />
                            <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                500+
                            </p>
                            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                Ochiq developer pozitsiyalari
                            </p>
                        </div>
                        <div className="glass-card text-center">
                            <Rocket className="w-10 h-10 text-blue-500 mx-auto mb-3" />
                            <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                87%
                            </p>
                            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                Najot bitiruvchilarining bandligi
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
