"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAdmin } from "@/context/AdminContext";
import { Search, Filter, ArrowLeft, Mail, Phone, MapPin, Award } from "lucide-react";
import { mockUsers, getLessonsByCourseId } from "@/lib/mockData";
import Link from "next/link";

/**
 * Admin Users Page
 * User management and filtering
 */
export default function AdminUsersPage() {
    const router = useRouter();
    const { isAdmin } = useAdmin();
    const [searchQuery, setSearchQuery] = useState("");
    const [levelFilter, setLevelFilter] = useState("all");

    useEffect(() => {
        if (!isAdmin) {
            router.push("/admin-login");
        }
    }, [isAdmin, router]);

    if (!isAdmin) {
        return null;
    }

    // Filter users based on search and level
    const filteredUsers = mockUsers.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLevel = levelFilter === "all" || user.level === levelFilter;
        return matchesSearch && matchesLevel;
    });

    // Calculate certificates for each user
    const getUserCertificates = (user: typeof mockUsers[0]) => {
        return user.enrolledCourses.filter(courseId => {
            const lessons = getLessonsByCourseId(courseId);
            const completedLessons = lessons.filter(lesson =>
                user.completedLessons.includes(lesson.id)
            );
            return completedLessons.length === lessons.length && lessons.length > 0;
        }).length;
    };

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            {/* Header */}
            <div className="bg-white dark:bg-dark-surface shadow-sm border-b border-slate-200 dark:border-slate-800">
                <div className="container-custom py-4">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin"
                            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                Foydalanuvchilar
                            </h1>
                            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                {filteredUsers.length} ta foydalanuvchi topildi
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-custom py-8">
                {/* Filters */}
                <div className="glass-card mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-light-text-muted dark:text-dark-text-muted" />
                            <input
                                type="text"
                                placeholder="Ism yoki email bo'yicha qidirish..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 input-field w-full"
                            />
                        </div>

                        {/* Level Filter */}
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-light-text-muted dark:text-dark-text-muted" />
                            <select
                                value={levelFilter}
                                onChange={(e) => setLevelFilter(e.target.value)}
                                className="pl-10 input-field w-full"
                            >
                                <option value="all">Barcha darajalar</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Junior">Junior</option>
                                <option value="Middle">Middle</option>
                                <option value="Senior">Senior</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Users Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredUsers.map((user, index) => (
                        <motion.div
                            key={user.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-card hover:shadow-lg transition-all duration-200"
                        >
                            {/* User Header */}
                            <div className="flex items-start gap-4 mb-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                                    {user.avatar}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary truncate">
                                        {user.name}
                                    </h3>
                                    <div className="flex items-center gap-2 flex-wrap mt-1">
                                        <span className="px-2 py-1 bg-najot-green-500/10 text-najot-green-500 rounded text-xs font-medium">
                                            {user.level}
                                        </span>
                                        <span className="px-2 py-1 bg-najot-yellow-500/10 text-najot-yellow-500 rounded text-xs font-medium">
                                            {user.totalPoints} ball
                                        </span>
                                        {user.streak > 0 && (
                                            <span className="px-2 py-1 bg-orange-500/10 text-orange-500 rounded text-xs font-medium">
                                                🔥 {user.streak} kun
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                    <Mail className="w-4 h-4" />
                                    <span className="truncate">{user.email}</span>
                                </div>
                                {user.phone && (
                                    <div className="flex items-center gap-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                        <Phone className="w-4 h-4" />
                                        <span>{user.phone}</span>
                                    </div>
                                )}
                                {user.location && (
                                    <div className="flex items-center gap-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                        <MapPin className="w-4 h-4" />
                                        <span>{user.location}</span>
                                    </div>
                                )}
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-blue-500">
                                        {user.enrolledCourses.length}
                                    </div>
                                    <div className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                        Kurslar
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        <Award className="w-5 h-5 text-najot-yellow-500" />
                                        <span className="text-2xl font-bold text-najot-yellow-500">
                                            {getUserCertificates(user)}
                                        </span>
                                    </div>
                                    <div className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                        Sertifikat
                                    </div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-najot-green-500">
                                        {user.completedLessons.length}
                                    </div>
                                    <div className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                        Darslar
                                    </div>
                                </div>
                            </div>

                            {/* Bio */}
                            {user.bio && (
                                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                    <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary italic">
                                        "{user.bio}"
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* No Results */}
                {filteredUsers.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">
                            Hech qanday foydalanuvchi topilmadi
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
