"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { Award, Download, Share2, Star } from "lucide-react";
import { mockCourses, getLessonsByCourseId } from "@/lib/mockData";

/**
 * Certificates Page
 * View and download certificates for FULLY completed courses (100%)
 */
export default function CertificatesPage() {
    const { user } = useAuth();
    const { t } = useLanguage();
    const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

    // Get completed courses - check if ALL lessons are completed
    const completedCourses = mockCourses.filter(course => {
        const courseLessons = getLessonsByCourseId(course.id);
        const completedCount = courseLessons.filter(lesson =>
            user?.completedLessons.includes(lesson.id)
        ).length;
        // Only show certificate if 100% complete
        return completedCount === courseLessons.length && courseLessons.length > 0;
    });

    const handleDownloadPDF = (courseName: string, userName: string) => {
        // Create certificate content
        const certificateHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        @page { size: landscape; margin: 0; }
        body { 
            margin: 0; 
            padding: 0; 
            font-family: 'Georgia', serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .certificate {
            width: 1122px;
            height: 794px;
            background: white;
            position: relative;
            padding: 60px;
            box-sizing: border-box;
        }
        .border {
            border: 8px solid #10B981;
            padding: 40px;
            height: 100%;
            position: relative;
        }
        .inner-border {
            border: 2px solid #10B981;
            padding: 30px;
            height: 100%;
            text-align: center;
        }
        .logo {
            color: #10B981;
            font-size: 48px;
            font-weight: bold;
            margin-bottom: 20px;
        }
        .title {
            color: #1F2937;
            font-size: 56px;
            font-weight: bold;
            margin-bottom: 30px;
            text-transform: uppercase;
            letter-spacing: 4px;
        }
        .subtitle {
            color: #4B5563;
            font-size: 24px;
            margin-bottom: 40px;
        }
        .name {
            color: #10B981;
            font-size: 48px;
            font-weight: bold;
            margin: 30px 0;
            text-decoration: underline;
        }
        .course {
            color: #1F2937;
            font-size: 32px;
            margin: 30px 0;
            font-style: italic;
        }
        .date {
            color: #6B7280;
            font-size: 18px;
            margin-top: 40px;
        }
        .signature {
            margin-top: 60px;
            display: flex;
            justify-content: space-around;
        }
        .sig-line {
            width: 200px;
            border-top: 2px solid #1F2937;
            padding-top: 10px;
            color: #4B5563;
            font-size: 16px;
        }
    </style>
</head>
<body>
    <div class="certificate">
        <div class="border">
            <div class="inner-border">
                <div class="logo">🎓 Najot Ta'lim</div>
                <div class="title">Sertifikat</div>
                <div class="subtitle">Ushbu sertifikat quyidagi shaxsga beriladi:</div>
                <div class="name">${userName}</div>
                <div class="subtitle">Quyidagi kursni muvaffaqiyatli tamomlagan:</div>
                <div class="course">"${courseName}"</div>
                <div class="date">Berilgan sana: ${new Date().toLocaleDateString('uz-UZ', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })}</div>
                <div class="signature">
                    <div class="sig-line">
                        <div>O'quv Markazi Direktori</div>
                    </div>
                    <div class="sig-line">
                        <div>Kurs O'qituvchisi</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
        `;

        // Create blob and download
        const blob = new Blob([certificateHTML], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Sertifikat-${courseName.replace(/\s+/g, '-')}-${userName}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
                <p className="text-light-text-primary dark:text-dark-text-primary">
                    {t("common.loading")}
                </p>
            </div>
        );
    }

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
                            <Award className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                {t("certificates.title")}
                            </h1>
                            <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                {completedCourses.length} ta {t("certificates.count")}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Certificates Grid */}
                {completedCourses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {completedCourses.map((course, index) => (
                            <motion.div
                                key={course.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="glass-card group cursor-pointer"
                                onClick={() => setSelectedCertificate(course.id)}
                            >
                                {/* Certificate Preview */}
                                <div className="aspect-[4/3] bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                                    <div className="relative z-10 text-center text-white p-4">
                                        <Award className="w-16 h-16 mx-auto mb-3" />
                                        <h3 className="text-xl font-bold mb-2">{t("certificates.certificate")}</h3>
                                        <p className="text-sm opacity-90">{user.name}</p>
                                        <div className="mt-3 flex items-center justify-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="w-4 h-4 fill-najot-yellow-500 text-najot-yellow-500" />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Course Info */}
                                <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                    {course.title}
                                </h3>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                                    {t("certificates.instructor")}: {course.instructor}
                                </p>

                                {/* Completion Date */}
                                <div className="flex items-center gap-2 text-xs text-light-text-muted dark:text-dark-text-muted mb-4">
                                    <Award className="w-4 h-4" />
                                    <span>{t("certificates.completed_on")}: {new Date().toLocaleDateString('uz-UZ')}</span>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDownloadPDF(course.title, user.name);
                                        }}
                                        className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm"
                                    >
                                        <Download className="w-4 h-4" />
                                        {t("certificates.download")}
                                    </button>
                                    <button
                                        onClick={(e) => e.stopPropagation()}
                                        className="px-4 py-2 bg-light-elevated dark:bg-dark-elevated rounded-lg hover:bg-najot-green-500/10 transition-colors"
                                    >
                                        <Share2 className="w-4 h-4 text-najot-green-500" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    // Empty State
                    <div className="text-center py-20">
                        <Award className="w-24 h-24 text-slate-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                            {t("certificates.no_certificates")}
                        </h3>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary mb-6">
                            {t("certificates.earn_first")}
                        </p>
                        <button
                            onClick={() => window.location.href = '/courses'}
                            className="btn-primary"
                        >
                            {t("certificates.view_courses")}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
