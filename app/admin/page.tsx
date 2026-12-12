"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAdmin } from "@/context/AdminContext";
import {
    Users, Award, BookOpen, TrendingUp,
    LogOut, UserPlus, GraduationCap, Activity,
    BarChart3, PieChart
} from "lucide-react";
import { mockUsers, mockCourses, getLessonsByCourseId, getCourseProgress } from "@/lib/mockData";
import Link from "next/link";

/**
 * Admin Dashboard
 * Main admin panel with statistics and management links
 */
export default function AdminDashboard() {
    const router = useRouter();
    const { isAdmin, logout } = useAdmin();

    useEffect(() => {
        if (!isAdmin) {
            router.push("/admin-login");
        }
    }, [isAdmin, router]);

    if (!isAdmin) {
        return null;
    }

    // Calculate statistics
    const totalUsers = mockUsers.length;
    const activeUsers = mockUsers.filter(u => u.streak > 0).length;
    const totalEnrollments = mockUsers.reduce((sum, user) => sum + user.enrolledCourses.length, 0);

    // Certificate count (users who completed at least one course)
    const certificatesIssued = mockUsers.reduce((count, user) => {
        const completedCourses = user.enrolledCourses.filter(courseId => {
            const lessons = getLessonsByCourseId(courseId);
            const completedLessons = lessons.filter(lesson =>
                user.completedLessons.includes(lesson.id)
            );
            return completedLessons.length === lessons.length && lessons.length > 0;
        });
        return count + completedCourses.length;
    }, 0);

    // Users by level
    const usersByLevel = {
        Beginner: mockUsers.filter(u => u.level === "Beginner").length,
        Junior: mockUsers.filter(u => u.level === "Junior").length,
        Middle: mockUsers.filter(u => u.level === "Middle").length,
        Senior: mockUsers.filter(u => u.level === "Senior").length,
    };

    // Most popular courses
    const courseEnrollments = mockCourses.map(course => ({
        course,
        enrollments: mockUsers.filter(u => u.enrolledCourses.includes(course.id)).length,
    })).sort((a, b) => b.enrollments - a.enrollments).slice(0, 5);

    // Recent users (simulate by join date)
    const recentUsers = [...mockUsers]
        .sort((a, b) => (b.joinedDate || "").localeCompare(a.joinedDate || ""))
        .slice(0, 5);

    const handleLogout = () => {
        logout();
        router.push("/");
    };

    const stats = [
        {
            title: "Jami Foydalanuvchilar",
            value: totalUsers,
            icon: Users,
            color: "from-blue-500 to-blue-600",
            textColor: "text-blue-500",
        },
        {
            title: "Aktiv Foydalanuvchilar",
            value: activeUsers,
            icon: Activity,
            color: "from-najot-green-500 to-najot-green-600",
            textColor: "text-najot-green-500",
        },
        {
            title: "Sertifikatlar",
            value: certificatesIssued,
            icon: Award,
            color: "from-najot-yellow-500 to-najot-yellow-600",
            textColor: "text-najot-yellow-500",
        },
        {
            title: "Kursga Yozilganlar",
            value: totalEnrollments,
            icon: BookOpen,
            color: "from-purple-500 to-purple-600",
            textColor: "text-purple-500",
        },
    ];

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            {/* Header */}
            <div className="bg-white dark:bg-dark-surface shadow-sm border-b border-slate-200 dark:border-slate-800">
                <div className="container-custom py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-lg flex items-center justify-center">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                    Admin Panel
                                </h1>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                    Najot LMS Boshqaruv Tizimi
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            Chiqish
                        </button>
                    </div>
                </div>
            </div>

            <div className="container-custom py-8">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-1">
                                        {stat.title}
                                    </p>
                                    <p className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                        {stat.value}
                                    </p>
                                </div>
                                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center shadow-lg`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                                <TrendingUp className={`w-4 h-4 ${stat.textColor}`} />
                                <span className={stat.textColor}>Aktiv</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {/* Users by Level */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <PieChart className="w-6 h-6 text-najot-green-500" />
                            <h2 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                Darajalar bo'yicha
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {Object.entries(usersByLevel).map(([level, count]) => (
                                <div key={level}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                                            {level}
                                        </span>
                                        <span className="text-sm font-bold text-light-text-primary dark:text-dark-text-primary">
                                            {count} foydalanuvchi
                                        </span>
                                    </div>
                                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-najot-green-500 to-najot-green-600 h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${(count / totalUsers) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Popular Courses */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <BarChart3 className="w-6 h-6 text-najot-yellow-500" />
                            <h2 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                Mashhur Kurslar
                            </h2>
                        </div>
                        <div className="space-y-3">
                            {courseEnrollments.map((item, index) => (
                                <div
                                    key={item.course.id}
                                    className="flex items-center gap-3 p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg"
                                >
                                    <div className="w-8 h-8 bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-bold text-sm">{index + 1}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-light-text-primary dark:text-dark-text-primary truncate">
                                            {item.course.title}
                                        </p>
                                        <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                            {item.enrollments} ta foydalanuvchi
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Recent Users */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="glass-card"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <UserPlus className="w-6 h-6 text-blue-500" />
                            <h2 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                Yangi Foydalanuvchilar
                            </h2>
                        </div>
                        <Link
                            href="/admin/users"
                            className="text-sm text-najot-green-500 hover:text-najot-green-600 font-medium"
                        >
                            Barchasini ko'rish →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-700">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary">
                                        Foydalanuvchi
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary">
                                        Email
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary">
                                        Daraja
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary">
                                        Kurslar
                                    </th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary">
                                        Qo'shilgan sana
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="border-b border-slate-100 dark:border-slate-800 hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors"
                                    >
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                                                    {user.avatar}
                                                </div>
                                                <span className="font-medium text-light-text-primary dark:text-dark-text-primary">
                                                    {user.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                            {user.email}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-1 bg-najot-green-500/10 text-najot-green-500 rounded text-xs font-medium">
                                                {user.level}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-light-text-primary dark:text-dark-text-primary font-medium">
                                            {user.enrolledCourses.length}
                                        </td>
                                        <td className="py-3 px-4 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                            {user.joinedDate || "N/A"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
                >
                    <Link
                        href="/admin/users"
                        className="glass-card hover:shadow-lg transition-all duration-200 group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Users className="w-6 h-6 text-blue-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                    Foydalanuvchilar
                                </h3>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                    Boshqarish
                                </p>
                            </div>
                        </div>
                    </Link>

                    <Link
                        href="/admin/courses"
                        className="glass-card hover:shadow-lg transition-all duration-200 group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-najot-green-500/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <BookOpen className="w-6 h-6 text-najot-green-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                    Kurslar
                                </h3>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                    Tahrirlash
                                </p>
                            </div>
                        </div>
                    </Link>

                    <Link
                        href="/certificates"
                        className="glass-card hover:shadow-lg transition-all duration-200 group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-najot-yellow-500/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Award className="w-6 h-6 text-najot-yellow-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                    Sertifikatlar
                                </h3>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                    Ko'rish
                                </p>
                            </div>
                        </div>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
