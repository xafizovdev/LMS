"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { SkeletonCard } from "@/components/Loading";
import { mockCourses, getLessonsByCourseId } from "@/lib/mockData";
import { BookOpen, Filter, PlayCircle, Award, Lock, DollarSign } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

/**
 * Courses Listing Page with Working Filters
 * Browse all available courses with category filtering
 */
export default function CoursesPage() {
    const router = useRouter();
    const { t, language } = useLanguage();
    const { user, getCourseProgress, getNextIncompleteLesson, hasPurchasedCourse } = useAuth();
    const [activeFilter, setActiveFilter] = useState<string>(t("courses.all"));
    const [isLoading, setIsLoading] = useState(true);
    const [paymentCourseId, setPaymentCourseId] = useState<string | null>(null);

    useEffect(() => {
        // Simulate fast loading
        const timer = setTimeout(() => setIsLoading(false), 300);
        return () => clearTimeout(timer);
    }, []);

    // Get unique categories from courses
    const categories = [t("courses.all"), ...Array.from(new Set(mockCourses.map(c => c.category)))];

    // Filter courses based on active category
    const filteredCourses = activeFilter === t("courses.all")
        ? mockCourses
        : mockCourses.filter(course => course.category === activeFilter);

    const handleCourseAction = (courseId: string, isPaid?: boolean) => {
        // Check if course is paid and not purchased
        if (isPaid && !hasPurchasedCourse(courseId)) {
            setPaymentCourseId(courseId);
            return;
        }

        // Get next incomplete lesson or first lesson
        const nextLessonId = getNextIncompleteLesson(courseId);
        if (nextLessonId) {
            router.push(`/lesson/${nextLessonId}`);
        } else {
            // Fallback to first lesson
            const lessons = getLessonsByCourseId(courseId);
            if (lessons.length > 0) {
                router.push(`/lesson/${lessons[0].id}`);
            }
        }
    };

    const handlePaymentSuccess = () => {
        // Payment successful, redirect to first lesson
        if (paymentCourseId) {
            handleCourseAction(paymentCourseId, false);
            setPaymentCourseId(null);
        }
    };

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            <Navbar />

            <div className="container-custom py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-najot-green-500 to-najot-green-600 flex items-center justify-center shadow-neon-green">
                            <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                {t("courses.all_courses")}
                            </h1>
                            <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                {isLoading ? t("common.loading") : `${filteredCourses.length} ta ${t("courses.count")}${activeFilter !== t("courses.all") ? ` (${activeFilter})` : ""}`}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {isLoading ? (
                    // Loading Skeleton
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
                ) : (
                    <>
                        {/* Filter Bar */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass-card p-4 mb-8"
                        >
                            <div className="flex items-center gap-3">
                                <Filter className="w-5 h-5 text-light-text-muted dark:text-dark-text-muted flex-shrink-0" />
                                <div className="flex gap-2 flex-wrap">
                                    {categories.map((category) => (
                                        <motion.button
                                            key={category}
                                            onClick={() => setActiveFilter(category)}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeFilter === category
                                                ? "bg-najot-green-500 text-white shadow-neon-green"
                                                : "bg-light-elevated dark:bg-dark-elevated text-light-text-secondary dark:text-dark-text-secondary hover:bg-najot-green-500/10 hover:text-najot-green-500"
                                                }`}
                                        >
                                            {category}
                                        </motion.button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Courses Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredCourses.map((course, index) => {
                                const progress = getCourseProgress(course.id);
                                const completedLessons = Math.round((progress / 100) * course.totalLessons);
                                const Icon = course.icon;
                                const isFullyCompleted = progress === 100;

                                return (
                                    <motion.div
                                        key={course.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 + index * 0.05 }}
                                        layout
                                    >
                                        <div className="glass-card group hover:scale-105 transition-all duration-300 h-full flex flex-col">
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-12 h-12 rounded-xl bg-najot-green-500/10 flex items-center justify-center group-hover:bg-najot-green-500/20 transition-colors">
                                                    <Icon className="w-6 h-6 text-najot-green-500" />
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs px-3 py-1 rounded-full bg-najot-green-500/10 text-najot-green-600 dark:text-najot-green-400 font-semibold">
                                                        {course.category}
                                                    </span>
                                                    {course.isPaid && !hasPurchasedCourse(course.id) && (
                                                        <span className="text-xs px-3 py-1 rounded-full bg-najot-yellow-500 text-white font-semibold flex items-center gap-1">
                                                            <Lock className="w-3 h-3" />
                                                            Pullik
                                                        </span>
                                                    )}
                                                    {isFullyCompleted && (
                                                        <span className="text-xs px-3 py-1 rounded-full bg-najot-yellow-500 text-white font-semibold">
                                                            ✓ 100%
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-2 group-hover:text-najot-green-500 transition-colors">
                                                {language === "uz" ? course.title : course.titleEn || course.title}
                                            </h3>

                                            <p className="text-sm text-light-text-muted dark:text-dark-text-muted mb-4 line-clamp-2 flex-grow">
                                                {language === "uz" ? course.description : course.descriptionEn || course.description}
                                            </p>

                                            {course.isPaid && course.discountPrice && (
                                                <div className="mb-3 p-2 bg-najot-yellow-500/10 rounded-lg border border-najot-yellow-500/30">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs text-najot-yellow-600 dark:text-najot-yellow-400 font-semibold">
                                                            Chegirma!
                                                        </span>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xs line-through text-light-text-muted">
                                                                {(course.price! / 1000000).toFixed(1)}M
                                                            </span>
                                                            <span className="text-sm font-bold text-najot-yellow-600 dark:text-najot-yellow-400">
                                                                {(course.discountPrice / 1000000).toFixed(1)}M UZS
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Instructor */}
                                            <div className="mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                                                <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                    👨‍🏫 {course.instructor}
                                                </p>
                                            </div>

                                            {/* Progress */}
                                            <div className="space-y-2 mb-4">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                                                        {completedLessons}/{course.totalLessons} {t("courses.lessons")}
                                                    </span>
                                                    <span className={`font-semibold ${isFullyCompleted ? 'text-najot-yellow-500' : 'text-najot-green-600 dark:text-najot-green-400'}`}>
                                                        {isNaN(progress) ? t("common.coming_soon") : `${progress}%`}
                                                    </span>
                                                </div>

                                                {/* Progress Bar */}
                                                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${progress}%` }}
                                                        transition={{ duration: 1, delay: 0.3 + index * 0.05 }}
                                                        className={`h-full rounded-full ${isFullyCompleted ? 'bg-gradient-to-r from-najot-yellow-500 to-najot-yellow-600 shadow-neon-yellow' : 'bg-gradient-to-r from-najot-green-500 to-najot-green-600 shadow-neon-green'}`}
                                                    />
                                                </div>
                                            </div>

                                            {/* Action Button */}
                                            {isFullyCompleted ? (
                                                <button
                                                    onClick={() => router.push('/certificates')}
                                                    className="btn-primary w-full flex items-center justify-center gap-2 mt-auto bg-najot-yellow-500 hover:bg-najot-yellow-600"
                                                >
                                                    <Award className="w-4 h-4" />
                                                    {t("courses.get_certificate")}
                                                </button>
                                            ) : course.isPaid && !hasPurchasedCourse(course.id) ? (
                                                <button
                                                    onClick={() => setPaymentCourseId(course.id)}
                                                    className="btn-primary w-full flex items-center justify-center gap-2 mt-auto bg-najot-yellow-500 hover:bg-najot-yellow-600"
                                                >
                                                    <DollarSign className="w-4 h-4" />
                                                    Sotib Olish
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleCourseAction(course.id, course.isPaid)}
                                                    className="btn-primary w-full flex items-center justify-center gap-2 mt-auto"
                                                >
                                                    <PlayCircle className="w-4 h-4" />
                                                    {progress > 0 ? t("courses.continue") : t("courses.start")}
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Empty State */}
                        {filteredCourses.length === 0 && (
                            <div className="text-center py-20">
                                <BookOpen className="w-20 h-20 text-slate-400 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                    {t("courses.not_found")}
                                </h3>
                                <p className="text-light-text-secondary dark:text-dark-text-secondary mb-4">
                                    "{activeFilter}" {t("courses.category_empty")}
                                </p>
                                <button
                                    onClick={() => setActiveFilter(t("courses.all"))}
                                    className="btn-primary"
                                >
                                    {t("courses.view_all_courses")}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
