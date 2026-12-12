"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "uz" | "en";

interface Translations {
    [key: string]: string;
}

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Comprehensive translations
const translations: Record<Language, Translations> = {
    uz: {
        // Navbar
        "nav.dashboard": "Dashboard",
        "nav.courses": "Kurslar",
        "nav.projects": "Loyihalar",
        "nav.rewards": "Yutuqlar",
        "nav.certificates": "Sertifikatlar",
        "nav.resume": "Resume",
        "nav.profile": "Profil",
        "nav.logout": "Chiqish",
        "nav.login": "Kirish",

        // Dashboard
        "dashboard.welcome": "Salom",
        "dashboard.ready": "Bugun ham yangi narsalarni o'rganishga tayyormisiz?",
        "dashboard.overall_progress": "Umumiy Progress",
        "dashboard.completed_lessons": "Tugatilgan darslar",
        "dashboard.total_points": "Umumiy ball",
        "dashboard.today_focus": "Bugun Nimaga E'tibor Berish Kerak",
        "dashboard.next_lesson": "Keyingi Dars",
        "dashboard.start_lesson": "Darsni Boshlash",
        "dashboard.my_courses": "Mening Kurslarim",
        "dashboard.view_all": "Barchasini ko'rish",
        "dashboard.quick_actions": "Tezkor Harakatlar",
        "dashboard.view_assignments": "Vazifalarni Ko'rish",
        "dashboard.assignments_pending": "Yechilmagan 3 ta vazifa mavjud",
        "dashboard.your_achievements": "O'z Yutuqlaringiz",
        "dashboard.badges_earned": "12 ta badge oldingiz",
        "dashboard.upload_resume": "Resume Yuklash",
        "dashboard.last_updated": "Oxirgi yangilanish: Bugun",

        // Courses
        "courses.all_courses": "Barcha Kurslar",
        "courses.count": "ta kurs",
        "courses.filter": "Filter",
        "courses.all": "Hammasi",
        "courses.start": "Boshlash",
        "courses.continue": "Davom ettirish",
        "courses.get_certificate": "Sertifikat Olish",
        "courses.not_found": "Kurslar topilmadi",
        "courses.category_empty": "kategoriyasida kurslar mavjud emas",
        "courses.view_all_courses": "Barcha kurslarni ko'rish",
        "courses.instructor": "O'qituvchi",
        "courses.lessons": "dars",

        // Lesson
        "lesson.back_to_dashboard": "Dashboard",
        "lesson.lesson_not_found": "Dars topilmadi",
        "lesson.back_to_dashboard_btn": "Dashboard'ga qaytish",
        "lesson.video_player_mock": "Video Player (Mock)",
        "lesson.minutes": "minut",
        "lesson.video": "Video",
        "lesson.quiz": "Quiz",
        "lesson.assignment": "Vazifa",
        "lesson.lesson_of": "Dars",
        "lesson.complete": "Darsni Tugatdim",
        "lesson.completed": "Ajoyib! Dars tugatildi",
        "lesson.previous": "Oldingi",
        "lesson.next": "Keyingi",
        "lesson.course_content": "Kurs Tarkibi",
        "lesson.qa": "Savol-Javob",
        "lesson.test_coming_soon": "Tez kunda test topshirish talab qilinadi",

        // Journey
        "journey.title": "Mening Yo'lim",
        "journey.subtitle": "Beginner'dan Senior Developer'gacha bo'lgan sayohatingizni kuzating",
        "journey.your_level": "Sizning darajangiz",
        "journey.overall_progress": "Umumiy Progress",
        "journey.next_level": "Keyingi daraja",
        "journey.remaining": "qoldi",
        "journey.max_level": "Maksimal daraja!",
        "journey.career_roadmap": "Karyera Xaritasi",
        "journey.progress_required": "+ progress kerak",
        "journey.job_market": "Ish Bozori Ma'lumotlari",
        "journey.avg_salary": "O'rtacha Junior maosh (yillik)",
        "journey.open_positions": "Ochiq developer pozitsiyalari",
        "journey.employment_rate": "Najot bitiruvchilarining bandligi",

        // Certificates
        "certificates.title": "Mening Sertifikatlarim",
        "certificates.count": "ta sertifikat",
        "certificates.certificate": "Sertifikat",
        "certificates.instructor": "Instructor",
        "certificates.completed_on": "Tugatilgan",
        "certificates.download": "Yuklash",
        "certificates.no_certificates": "Hali sertifikat yo'q",
        "certificates.earn_first": "Birinchi kursni tugatib, sertifikat oling!",
        "certificates.view_courses": "Kurslarni Ko'rish",

        // Profile
        "profile.title": "Profil",
        "profile.edit": "Tahrirlash",
        "profile.save": "Saqlash",
        "profile.name": "Ism",
        "profile.email": "Email",
        "profile.phone": "Telefon",
        "profile.location": "Joylashuv",
        "profile.bio": "Bio",

        // Resume
        "resume.title": "Mening Resume",

        // Common
        "common.loading": "Yuklanmoqda...",
        "common.coming_soon": "Tez kunda...",
        "common.save": "Saqlash",
        "common.cancel": "Bekor qilish",
        "common.edit": "Tahrirlash",
        "common.delete": "O'chirish",
    },
    en: {
        // Navbar
        "nav.dashboard": "Dashboard",
        "nav.courses": "Courses",
        "nav.projects": "Projects",
        "nav.rewards": "Rewards",
        "nav.certificates": "Certificates",
        "nav.resume": "Resume",
        "nav.profile": "Profile",
        "nav.logout": "Logout",
        "nav.login": "Login",

        // Dashboard
        "dashboard.welcome": "Hello",
        "dashboard.ready": "Ready to learn something new today?",
        "dashboard.overall_progress": "Overall Progress",
        "dashboard.completed_lessons": "Completed Lessons",
        "dashboard.total_points": "Total Points",
        "dashboard.today_focus": "Today's Focus",
        "dashboard.next_lesson": "Next Lesson",
        "dashboard.start_lesson": "Start Lesson",
        "dashboard.my_courses": "My Courses",
        "dashboard.view_all": "View All",
        "dashboard.quick_actions": "Quick Actions",
        "dashboard.view_assignments": "View Assignments",
        "dashboard.assignments_pending": "3 pending assignments",
        "dashboard.your_achievements": "Your Achievements",
        "dashboard.badges_earned": "12 badges earned",
        "dashboard.upload_resume": "Upload Resume",
        "dashboard.last_updated": "Last updated: Today",

        // Courses
        "courses.all_courses": "All Courses",
        "courses.count": "courses",
        "courses.filter": "Filter",
        "courses.all": "All",
        "courses.start": "Start",
        "courses.continue": "Continue",
        "courses.get_certificate": "Get Certificate",
        "courses.not_found": "No courses found",
        "courses.category_empty": "category has no courses",
        "courses.view_all_courses": "View all courses",
        "courses.instructor": "Instructor",
        "courses.lessons": "lessons",

        // Lesson
        "lesson.back_to_dashboard": "Dashboard",
        "lesson.lesson_not_found": "Lesson not found",
        "lesson.back_to_dashboard_btn": "Back to Dashboard",
        "lesson.video_player_mock": "Video Player (Mock)",
        "lesson.minutes": "minutes",
        "lesson.video": "Video",
        "lesson.quiz": "Quiz",
        "lesson.assignment": "Assignment",
        "lesson.lesson_of": "Lesson",
        "lesson.complete": "Complete Lesson",
        "lesson.completed": "Great! Lesson completed",
        "lesson.previous": "Previous",
        "lesson.next": "Next",
        "lesson.course_content": "Course Content",
        "lesson.qa": "Q&A",
        "lesson.test_coming_soon": "Tests will be required soon",

        // Journey
        "journey.title": "My Journey",
        "journey.subtitle": "Track your journey from Beginner to Senior Developer",
        "journey.your_level": "Your Level",
        "journey.overall_progress": "Overall Progress",
        "journey.next_level": "Next level",
        "journey.remaining": "remaining",
        "journey.max_level": "Max level!",
        "journey.career_roadmap": "Career Roadmap",
        "journey.progress_required": "+ progress required",
        "journey.job_market": "Job Market Insights",
        "journey.avg_salary": "Average Junior salary (annual)",
        "journey.open_positions": "Open developer positions",
        "journey.employment_rate": "Najot graduates employment rate",

        // Certificates
        "certificates.title": "My Certificates",
        "certificates.count": "certificates",
        "certificates.certificate": "Certificate",
        "certificates.instructor": "Instructor",
        "certificates.completed_on": "Completed on",
        "certificates.download": "Download",
        "certificates.no_certificates": "No certificates yet",
        "certificates.earn_first": "Complete your first course to earn a certificate!",
        "certificates.view_courses": "View Courses",

        // Profile
        "profile.title": "Profile",
        "profile.edit": "Edit",
        "profile.save": "Save",
        "profile.name": "Name",
        "profile.email": "Email",
        "profile.phone": "Phone",
        "profile.location": "Location",
        "profile.bio": "Bio",

        // Resume
        "resume.title": "My Resume",

        // Common
        "common.loading": "Loading...",
        "common.coming_soon": "Coming soon...",
        "common.save": "Save",
        "common.cancel": "Cancel",
        "common.edit": "Edit",
        "common.delete": "Delete",
    },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>("uz");

    useEffect(() => {
        // Load language from localStorage
        const savedLanguage = localStorage.getItem("najot_lms_language") as Language;
        if (savedLanguage && (savedLanguage === "uz" || savedLanguage === "en")) {
            setLanguageState(savedLanguage);
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem("najot_lms_language", lang);
    };

    const t = (key: string): string => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
