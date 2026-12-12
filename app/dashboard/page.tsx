"use client";

import { motion } from "framer-motion";
import { BookOpen, TrendingUp, Code, Palette, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { CourseCard } from "@/components/CourseCard";
import { StreakCounter } from "@/components/StreakCounter";
import { DailyGoal } from "@/components/DailyGoal";
import { DashboardSkeleton } from "@/components/Loading";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Dashboard Page - Enhanced with AuthContext Integration
 * Main student hub showing progress, courses, and daily goals
 */
export default function DashboardPage() {
    const router = useRouter();
    const { user, getOverallProgress, getCourseProgressByCategory } = useAuth();
    const { t } = useLanguage();

    if (!user) {
        return <DashboardSkeleton />;
    }

    const overallProgress = getOverallProgress();

    // Mock course data for display
    const courses = [
        {
            id: "1",
            title: "React.js Fundamentals",
            icon: Code,
            progress: getCourseProgressByCategory("Frontend"),
            totalLessons: 24,
            completedLessons: 16,
            category: "Frontend",
        },
        {
            id: "2",
            title: "UI/UX Design",
            icon: Palette,
            progress: getCourseProgressByCategory("Design"),
            totalLessons: 18,
            completedLessons: 8,
            category: "Design",
        },
        {
            id: "3",
            title: "Next.js 14",
            icon: Sparkles,
            progress: getCourseProgressByCategory("Advanced"),
            totalLessons: 20,
            completedLessons: 8,
            category: "Advanced",
        },
        {
            id: "4",
            title: "TypeScript",
            icon: Code,
            progress: getCourseProgressByCategory("Programming"),
            totalLessons: 15,
            completedLessons: 15,
            category: "Programming",
        },
    ];

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            <Navbar />

            <main className="container-custom py-8">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                        {t("dashboard.welcome")}, {user.name.split(" ")[0]}! 👋
                    </h1>
                    <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary">
                        {t("dashboard.ready")}
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {/* Overall Progress */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-blue-500" />
                            </div>
                            <div>
                                <h3 className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                    {t("dashboard.overall_progress")}
                                </h3>
                                <p className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                    {overallProgress}%
                                </p>
                            </div>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${overallProgress}%` }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                            ></motion.div>
                        </div>

                        {/* Progress Details */}
                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-light-text-muted dark:text-dark-text-muted">
                                        {t("dashboard.completed_lessons")}
                                    </span>
                                    <span className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                        {user.completedLessons.length}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-light-text-muted dark:text-dark-text-muted">
                                        {t("dashboard.total_points")}
                                    </span>
                                    <span className="font-semibold text-najot-green-600 dark:text-najot-green-400">
                                        {user.totalPoints} 🏆
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Streak Counter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <StreakCounter />
                    </motion.div>

                    {/* Daily Goal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <DailyGoal />
                    </motion.div>
                </div>

                {/* Today's Focus */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                        {t("dashboard.today_focus")}
                    </h2>
                    <div className="glass-card hover:shadow-2xl transition-all duration-300 cursor-pointer">
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-najot-green-500 to-najot-green-600 flex items-center justify-center flex-shrink-0 shadow-neon-green">
                                <BookOpen className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-najot-green-500/10 text-najot-green-500 mb-2">
                                    {t("dashboard.next_lesson")}
                                </span>
                                <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                    React Hooks: useState va useEffect
                                </h3>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                                    React komponentlarida state va side effectlarni boshqarishni o'rganamiz.
                                    Amaliy misollar va vazifalar bilan.
                                </p>
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => router.push("/lesson/lesson-1-17")}
                                        className="btn-primary"
                                    >
                                        {t("dashboard.start_lesson")}
                                    </button>
                                    <span className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                        ⏱ 45 minut
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Courses Grid */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
                            {t("dashboard.my_courses")}
                        </h2>
                        <button
                            onClick={() => router.push("/courses")}
                            className="text-najot-green-500 hover:text-najot-green-600 font-medium text-sm transition-colors"
                        >
                            {t("dashboard.view_all")} →
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {courses.map((course, index) => (
                            <motion.div
                                key={course.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                            >
                                <CourseCard
                                    title={course.title}
                                    icon={course.icon}
                                    progress={course.progress}
                                    totalLessons={course.totalLessons}
                                    completedLessons={course.completedLessons}
                                    category={course.category}
                                    onClick={() => router.push("/courses")}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="mt-12"
                >
                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                        {t("dashboard.quick_actions")}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <QuickActionCard
                            icon="📝"
                            title="Vazifalarni Ko'rish"
                            description="Yechilmagan 3 ta vazifa mavjud"
                            href="/courses"
                        />
                        <QuickActionCard
                            icon="🏆"
                            title="O'z Yutuqlaringiz"
                            description="12 ta badge oldingiz"
                            href="/journey"
                        />
                        <QuickActionCard
                            icon="📄"
                            title="Resume Yuklash"
                            description="Oxirgi yangilanish: Bugun"
                            href="/resume"
                        />
                    </div>
                </motion.div>
            </main>
        </div>
    );
}

/**
 * Quick Action Card Component
 */
interface QuickActionCardProps {
    icon: string;
    title: string;
    description: string;
    href: string;
}

function QuickActionCard({ icon, title, description, href }: QuickActionCardProps) {
    const router = useRouter();

    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            onClick={() => router.push(href)}
            className="glass-card cursor-pointer group"
        >
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-1">
                {title}
            </h3>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                {description}
            </p>
        </motion.div>
    );
}
