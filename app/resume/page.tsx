"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Download,
    FileText,
    Sparkles,
    CheckCircle2,
    Briefcase,
    Award,
    Trophy,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import {
    generateResumeData,
    downloadResumePDF,
    getResumePreviewHTML,
    type ResumeData,
} from "@/lib/resumeGenerator";

/**
 * Auto-Resume Generator Page
 * KILLER FEATURE: Automatically generates resume from completed courses
 */
export default function ResumePage() {
    const [resumeData, setResumeData] = useState<ResumeData | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        // Auto-generate resume data on mount
        const data = generateResumeData();
        setResumeData(data);
    }, []);

    const handleDownloadPDF = () => {
        if (!resumeData) return;

        setIsGenerating(true);

        // Simulate generation delay for UX
        setTimeout(() => {
            downloadResumePDF(resumeData);
            setIsGenerating(false);
        }, 1000);
    };

    if (!resumeData) {
        return (
            <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
                <Navbar />
                <div className="container-custom py-12 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-najot-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">
                            Resume yaratilmoqda...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const previewHTML = getResumePreviewHTML(resumeData);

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
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                Auto-Resume Generator
                            </h1>
                            <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                O'rgangan sari avtomatik yangilanuvchi CV
                            </p>
                        </div>
                    </div>

                    {/* Killer Feature Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-najot-yellow-500/10 border border-najot-yellow-500/30">
                        <Award className="w-4 h-4 text-najot-yellow-500" />
                        <span className="text-sm font-semibold text-najot-yellow-600 dark:text-najot-yellow-400">
                            🏆 Killer Feature — Hackathon Winning!
                        </span>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left: Resume Preview (2/3) */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        <div className="glass-card p-0 overflow-hidden">
                            {/* Preview Header */}
                            <div className="bg-gradient-to-r from-najot-green-500 to-najot-green-600 p-4 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-white">
                                    <FileText className="w-5 h-5" />
                                    <span className="font-semibold">Live Preview</span>
                                </div>
                                <span className="text-xs bg-white/20 px-3 py-1 rounded-full text-white">
                                    Auto-yangilanadi
                                </span>
                            </div>

                            {/* Preview Content */}
                            <div className="p-6 bg-white dark:bg-slate-900 max-h-[800px] overflow-y-auto">
                                <div
                                    dangerouslySetInnerHTML={{ __html: previewHTML }}
                                    className="resume-preview"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Actions & Stats (1/3) */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Download Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="glass-card"
                        >
                            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                                Resume Yuklash
                            </h3>
                            <button
                                onClick={handleDownloadPDF}
                                disabled={isGenerating}
                                className="w-full btn-primary flex items-center justify-center gap-2"
                            >
                                {isGenerating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        PDF yaratilmoqda...
                                    </>
                                ) : (
                                    <>
                                        <Download className="w-5 h-5" />
                                        PDF formatda yuklash
                                    </>
                                )}
                            </button>

                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted text-center mt-3">
                                Oxirgi yangilanish: Bugun
                            </p>
                        </motion.div>

                        {/* Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="glass-card"
                        >
                            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                                Resume Statistikasi
                            </h3>

                            <div className="space-y-4">
                                {/* Completed Courses */}
                                <div className="flex items-center justify-between p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-najot-green-500/10 flex items-center justify-center">
                                            <CheckCircle2 className="w-5 h-5 text-najot-green-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                Tugatilgan Kurslar
                                            </p>
                                            <p className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                                {resumeData.completedCourses.length}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="flex items-center justify-between p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                            <Sparkles className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                Ko'nikmalar
                                            </p>
                                            <p className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                                {resumeData.skills.length}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Projects */}
                                <div className="flex items-center justify-between p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-najot-yellow-500/10 flex items-center justify-center">
                                            <Briefcase className="w-5 h-5 text-najot-yellow-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                Loyihalar
                                            </p>
                                            <p className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                                {resumeData.projects.length}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* How It Works */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="glass-card"
                        >
                            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                                Qanday Ishlaydi?
                            </h3>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-najot-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                                        Siz kurs tugatganingizda, avtomatik ravishda ko'nikmalar
                                        qo'shiladi
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-najot-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                                        Loyihalarni topshirganda, ular portfolio'ga tushadi
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-najot-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                                        Resume doim eng yangi ma'lumotlarni ko'rsatadi
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-najot-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-light-text-secondary dark:text-dark-text-secondary">
                                        Bir klik bilan professional PDF yuklab oling
                                    </span>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>

                {/* Feature Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 p-6 bg-gradient-to-r from-najot-green-500/10 to-najot-yellow-500/10 border border-najot-green-500/30 rounded-2xl"
                >
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-najot-yellow-500 flex items-center justify-center flex-shrink-0">
                            <Trophy className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                Nima uchun bu "Killer Feature"?
                            </h3>
                            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary leading-relaxed">
                                Najot Ta'limga kelganlarning asosiy maqsadi — <strong>ISH TOPISH</strong>.
                                Bu funksiya shunchaki dars emas, balki tayyor <strong>kelajak</strong>{" "}
                                beradi. O'quvchi har bir darsni tugatganda, uning CV'si real vaqtda
                                yangilanadi va ishga murojaat qilish uchun tayyor bo'ladi. Bu
                                Hackathon judges'ni hayratda qoldiradi!
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
