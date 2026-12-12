"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircle2,
    Circle,
    PlayCircle,
    Calendar,
    BookOpen,
    MessageCircle,
    ArrowLeft,
    ArrowRight,
    Trophy,
    AlertCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { AIChatbot } from "@/components/AIChatbot";
import {
    getLessonById,
    getLessonsByCourseId,
    getCourseById,
} from "@/lib/mockData";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import Confetti from "react-confetti";

/**
 * Lesson Viewer Page
 * Focused learning environment with video player and course sidebar
 */
export default function LessonPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const { user, completeLesson } = useAuth();
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<"content" | "chat">("content");
    const [showConfetti, setShowConfetti] = useState(false);

    const lesson = getLessonById(params.id);

    if (!lesson) {
        return (
            <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                        {t("lesson.lesson_not_found")}
                    </h1>
                    <button
                        onClick={() => router.push("/dashboard")}
                        className="btn-primary mt-4"
                    >
                        {t("lesson.back_to_dashboard_btn")}
                    </button>
                </div>
            </div>
        );
    }

    const course = getCourseById(lesson.courseId);
    const courseLessons = getLessonsByCourseId(lesson.courseId);
    const currentIndex = courseLessons.findIndex((l) => l.id === lesson.id);
    const nextLesson = courseLessons[currentIndex + 1];
    const prevLesson = courseLessons[currentIndex - 1];

    const isCompleted = user?.completedLessons.includes(lesson.id) || false;

    const handleCompleteLesson = () => {
        completeLesson(lesson.id);
        setShowConfetti(true);

        // Hide confetti after 5 seconds
        setTimeout(() => {
            setShowConfetti(false);
        }, 5000);
    };

    const handleNextLesson = () => {
        if (nextLesson) {
            router.push(`/lesson/${nextLesson.id}`);
        }
    };

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            <Navbar />

            {/* Confetti Celebration */}
            {showConfetti && (
                <Confetti
                    width={typeof window !== "undefined" ? window.innerWidth : 300}
                    height={typeof window !== "undefined" ? window.innerHeight : 200}
                    recycle={false}
                    numberOfPieces={500}
                />
            )}

            <div className="container-custom py-6">
                {/* Breadcrumb */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-sm mb-4"
                >
                    <button
                        onClick={() => router.push("/dashboard")}
                        className="text-light-text-muted dark:text-dark-text-muted hover:text-najot-green-500 transition-colors flex items-center gap-1"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {t("lesson.back_to_dashboard")}
                    </button>
                    <span className="text-light-text-muted dark:text-dark-text-muted">/</span>
                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                        {course?.title}
                    </span>
                    <span className="text-light-text-muted dark:text-dark-text-muted">/</span>
                    <span className="text-najot-green-500 font-medium">{lesson.title}</span>
                </motion.div>

                {/* Main Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left: Video Player & Content (70%) */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Video Player */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card p-0 overflow-hidden"
                        >
                            {/* Mock Video Player - THEME AWARE */}
                            <div className="relative bg-slate-100 dark:bg-slate-900 aspect-video flex items-center justify-center group cursor-pointer">
                                <div className="absolute inset-0 bg-gradient-to-br from-najot-green-500/20 to-blue-500/20"></div>
                                <div className="relative z-10 text-center">
                                    <PlayCircle className="w-20 h-20 text-slate-600 dark:text-white/80 group-hover:text-slate-800 dark:group-hover:text-white group-hover:scale-110 transition-all duration-300 mx-auto mb-4" />
                                    <p className="text-slate-600 dark:text-white/60 text-sm">{t("lesson.video_player_mock")}</p>
                                    <p className="text-slate-500 dark:text-white/40 text-xs mt-1">{lesson.duration} {t("lesson.minutes")}</p>
                                </div>
                                {/* Progress Bar */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-300 dark:bg-slate-800">
                                    <div className="h-full bg-najot-green-500 w-1/3"></div>
                                </div>
                            </div>

                            {/* Video Controls Placeholder - THEME AWARE */}
                            <div className="p-4 bg-light-surface dark:bg-dark-surface border-t border-slate-300 dark:border-slate-700">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button className="w-10 h-10 rounded-full bg-najot-green-500 hover:bg-najot-green-600 flex items-center justify-center transition-colors">
                                            <PlayCircle className="w-5 h-5 text-white" />
                                        </button>
                                        <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                            11:24 / {lesson.duration}:00
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs px-3 py-1 rounded-full bg-najot-green-500/10 text-najot-green-500">
                                            {lesson.type === "video" ? t("lesson.video") : lesson.type === "quiz" ? t("lesson.quiz") : t("lesson.assignment")}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Lesson Details */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass-card"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <h1 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                        {lesson.title}
                                    </h1>
                                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                        {lesson.description}
                                    </p>
                                </div>
                                {isCompleted && (
                                    <motion.div
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        className="flex-shrink-0 ml-4"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-najot-green-500 flex items-center justify-center shadow-neon-green">
                                            <CheckCircle2 className="w-6 h-6 text-white" />
                                        </div>
                                    </motion.div>
                                )}
                            </div>

                            <div className="flex items-center gap-4 text-sm text-light-text-muted dark:text-dark-text-muted mb-6">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {t("lesson.lesson_of")} {lesson.order}/{courseLessons.length}
                                </div>
                                <div className="flex items-center gap-2">
                                    <BookOpen className="w-4 h-4" />
                                    {lesson.duration} {t("lesson.minutes")}
                                </div>
                            </div>

                            {/* Complete Lesson Button */}
                            {!isCompleted ? (
                                <button
                                    onClick={handleCompleteLesson}
                                    className="btn-primary w-full flex items-center justify-center gap-2"
                                >
                                    <CheckCircle2 className="w-5 h-5" />
                                    {t("lesson.complete")}
                                </button>
                            ) : (
                                <div className="p-4 bg-najot-green-500/10 border border-najot-green-500/30 rounded-xl text-center">
                                    <p className="text-najot-green-600 dark:text-najot-green-400 font-semibold flex items-center justify-center gap-2">
                                        <Trophy className="w-5 h-5" />
                                        {t("lesson.completed")}
                                    </p>
                                </div>
                            )}

                            {/* Test Coming Soon Message */}
                            <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                                <p className="text-sm text-blue-600 dark:text-blue-400">
                                    {t("lesson.test_coming_soon")}
                                </p>
                            </div>

                            {/* Navigation Buttons */}
                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <button
                                    onClick={() => prevLesson && router.push(`/lesson/${prevLesson.id}`)}
                                    disabled={!prevLesson}
                                    className="px-4 py-2 bg-light-elevated dark:bg-dark-elevated rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    {t("lesson.previous")}
                                </button>
                                <button
                                    onClick={handleNextLesson}
                                    disabled={!nextLesson}
                                    className="px-4 py-2 bg-najot-green-500 hover:bg-najot-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                                >
                                    {t("lesson.next")}
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Sidebar (30%) */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-card sticky top-24"
                        >
                            {/* Tabs */}
                            <div className="flex border-b border-slate-200 dark:border-slate-700 mb-4">
                                <button
                                    onClick={() => setActiveTab("content")}
                                    className={`flex-1 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === "content"
                                        ? "border-najot-green-500 text-najot-green-500"
                                        : "border-transparent text-light-text-muted dark:text-dark-text-muted hover:text-light-text-primary dark:hover:text-dark-text-primary"
                                        }`}
                                >
                                    <BookOpen className="w-4 h-4 inline mr-2" />
                                    {t("lesson.course_content")}
                                </button>
                                <button
                                    onClick={() => setActiveTab("chat")}
                                    className={`flex-1 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === "chat"
                                        ? "border-najot-green-500 text-najot-green-500"
                                        : "border-transparent text-light-text-muted dark:text-dark-text-muted hover:text-light-text-primary dark:hover:text-dark-text-primary"
                                        }`}
                                >
                                    <MessageCircle className="w-4 h-4 inline mr-2" />
                                    {t("lesson.qa")}
                                </button>
                            </div>

                            {/* Tab Content */}
                            <AnimatePresence mode="wait">
                                {activeTab === "content" ? (
                                    <motion.div
                                        key="content"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="max-h-[600px] overflow-y-auto"
                                    >
                                        <h3 className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary mb-3">
                                            {course?.title}
                                        </h3>
                                        <div className="space-y-2">
                                            {courseLessons.map((l, index) => {
                                                const completed = user?.completedLessons.includes(l.id) || false;
                                                const isCurrent = l.id === lesson.id;

                                                return (
                                                    <button
                                                        key={l.id}
                                                        onClick={() => router.push(`/lesson/${l.id}`)}
                                                        className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${isCurrent
                                                            ? "bg-najot-green-500/10 border border-najot-green-500/30"
                                                            : "bg-light-elevated dark:bg-dark-elevated hover:bg-light-surface dark:hover:bg-dark-surface"
                                                            }`}
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            {completed ? (
                                                                <CheckCircle2 className="w-5 h-5 text-najot-green-500 flex-shrink-0 mt-0.5" />
                                                            ) : (
                                                                <Circle className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                                                            )}
                                                            <div className="flex-1 min-w-0">
                                                                <p
                                                                    className={`text-sm font-medium ${isCurrent
                                                                        ? "text-najot-green-600 dark:text-najot-green-400"
                                                                        : "text-light-text-primary dark:text-dark-text-primary"
                                                                        }`}
                                                                >
                                                                    {index + 1}. {l.title}
                                                                </p>
                                                                <p className="text-xs text-light-text-muted dark:text-dark-text-muted mt-1">
                                                                    {lesson.duration} {t("lesson.minutes")}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="chat"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="h-[600px]"
                                    >
                                        <AIChatbot lesson={lesson} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
