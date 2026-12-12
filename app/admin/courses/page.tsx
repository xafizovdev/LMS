"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "@/context/AdminContext";
import { ArrowLeft, Plus, Edit2, X, Save, Users, Clock } from "lucide-react";
import { mockCourses, mockUsers, Course } from "@/lib/mockData";
import Link from "next/link";

/**
 * Admin Courses Page
 * Course management with add/edit functionality
 */
export default function AdminCoursesPage() {
    const router = useRouter();
    const { isAdmin } = useAdmin();
    const [courses, setCourses] = useState(mockCourses);
    const [isAddingCourse, setIsAddingCourse] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const [formData, setFormData] = useState({
        title: "",
        titleEn: "",
        description: "",
        descriptionEn: "",
        category: "",
        instructor: "",
        totalLessons: 0,
        duration: "",
        skills: "",
        isPaid: false,
        price: 0,
        discountPrice: 0,
    });

    useEffect(() => {
        if (!isAdmin) {
            router.push("/admin-login");
        }
    }, [isAdmin, router]);

    if (!isAdmin) {
        return null;
    }

    const getCourseEnrollments = (courseId: string) => {
        return mockUsers.filter(u => u.enrolledCourses.includes(courseId)).length;
    };

    const handleAddCourse = () => {
        setIsAddingCourse(true);
        setEditingCourse(null);
        setFormData({
            title: "",
            titleEn: "",
            description: "",
            descriptionEn: "",
            category: "",
            instructor: "",
            totalLessons: 0,
            duration: "",
            skills: "",
            isPaid: false,
            price: 0,
            discountPrice: 0,
        });
    };

    const handleEditCourse = (course: Course) => {
        setEditingCourse(course);
        setIsAddingCourse(false);
        setFormData({
            title: course.title,
            titleEn: course.titleEn || "",
            description: course.description,
            descriptionEn: course.descriptionEn || "",
            category: course.category,
            instructor: course.instructor,
            totalLessons: course.totalLessons,
            duration: course.duration,
            skills: course.skills.join(", "),
            isPaid: course.isPaid || false,
            price: course.price || 0,
            discountPrice: course.discountPrice || 0,
        });
    };

    const handleSaveCourse = () => {
        const skillsArray = formData.skills.split(",").map(s => s.trim()).filter(s => s);

        if (editingCourse) {
            // Update existing course
            setCourses(courses.map(c =>
                c.id === editingCourse.id
                    ? { ...c, ...formData, skills: skillsArray }
                    : c
            ));
        } else {
            // Add new course
            const newCourse: Course = {
                id: `course-${courses.length + 1}`,
                title: formData.title,
                titleEn: formData.titleEn,
                description: formData.description,
                descriptionEn: formData.descriptionEn,
                category: formData.category,
                instructor: formData.instructor,
                totalLessons: formData.totalLessons,
                duration: formData.duration,
                skills: skillsArray,
                icon: null as any, // Will need to set icon
                isPaid: formData.isPaid,
                price: formData.price,
                discountPrice: formData.discountPrice,
            };
            setCourses([...courses, newCourse]);
        }

        setIsAddingCourse(false);
        setEditingCourse(null);
    };

    const handleCancel = () => {
        setIsAddingCourse(false);
        setEditingCourse(null);
    };

    const isFormOpen = isAddingCourse || editingCourse !== null;

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            {/* Header */}
            <div className="bg-white dark:bg-dark-surface shadow-sm border-b border-slate-200 dark:border-slate-800">
                <div className="container-custom py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/admin"
                                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                    Kurslar Boshqaruvi
                                </h1>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                    {courses.length} ta kurs
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={handleAddCourse}
                            disabled={isFormOpen}
                            className="flex items-center gap-2 px-4 py-2 bg-najot-green-500 hover:bg-najot-green-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Plus className="w-4 h-4" />
                            Kurs Qo'shish
                        </button>
                    </div>
                </div>
            </div>

            <div className="container-custom py-8">
                {/* Add/Edit Form */}
                <AnimatePresence>
                    {isFormOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="glass-card mb-8 overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                    {editingCourse ? "Kursni Tahrirlash" : "Yangi Kurs Qo'shish"}
                                </h2>
                                <button
                                    onClick={handleCancel}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors"
                                >
                                    <X className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Kurs nomi (O'zbekcha)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="input-field w-full"
                                        placeholder="React.js Fundamentals"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Kurs nomi (English)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.titleEn}
                                        onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                                        className="input-field w-full"
                                        placeholder="React.js Fundamentals"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Tavsif (O'zbekcha)
                                    </label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="input-field w-full resize-none"
                                        rows={3}
                                        placeholder="Kurs haqida qisqacha ma'lumot..."
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Tavsif (English)
                                    </label>
                                    <textarea
                                        value={formData.descriptionEn}
                                        onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                                        className="input-field w-full resize-none"
                                        rows={3}
                                        placeholder="Course description..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Kategoriya
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="input-field w-full"
                                        placeholder="Frontend, Backend, Design..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        O'qituvchi
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.instructor}
                                        onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                                        className="input-field w-full"
                                        placeholder="Sardor Rahimov"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Darslar soni
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.totalLessons}
                                        onChange={(e) => setFormData({ ...formData, totalLessons: parseInt(e.target.value) || 0 })}
                                        className="input-field w-full"
                                        placeholder="24"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Davomiyligi
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                        className="input-field w-full"
                                        placeholder="32 soat"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                        Malakalar (vergul bilan ajratilgan)
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.skills}
                                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                        className="input-field w-full"
                                        placeholder="React.js, JavaScript, JSX, Hooks"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={formData.isPaid}
                                            onChange={(e) => setFormData({ ...formData, isPaid: e.target.checked })}
                                            className="w-4 h-4 text-najot-green-500 rounded"
                                        />
                                        <span className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">
                                            Pulli kurs
                                        </span>
                                    </label>
                                </div>

                                {formData.isPaid && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                                Narxi (UZS)
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.price}
                                                onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                                                className="input-field w-full"
                                                placeholder="2500000"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                                Chegirmali narx (UZS)
                                            </label>
                                            <input
                                                type="number"
                                                value={formData.discountPrice}
                                                onChange={(e) => setFormData({ ...formData, discountPrice: parseInt(e.target.value) || 0 })}
                                                className="input-field w-full"
                                                placeholder="2000000"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-3 mt-6">
                                <button
                                    onClick={handleCancel}
                                    className="px-4 py-2 text-light-text-secondary dark:text-dark-text-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated rounded-lg transition-colors"
                                >
                                    Bekor qilish
                                </button>
                                <button
                                    onClick={handleSaveCourse}
                                    className="flex items-center gap-2 px-4 py-2 bg-najot-green-500 hover:bg-najot-green-600 text-white rounded-lg transition-colors"
                                >
                                    <Save className="w-4 h-4" />
                                    Saqlash
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-card hover:shadow-lg transition-all duration-200 group"
                        >
                            {/* Course Header */}
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-1">
                                        {course.title}
                                    </h3>
                                    <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                        {course.category}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleEditCourse(course)}
                                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Edit2 className="w-4 h-4 text-najot-green-500" />
                                </button>
                            </div>

                            {/* Description */}
                            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4 line-clamp-2">
                                {course.description}
                            </p>

                            {/* Instructor */}
                            <p className="text-sm text-light-text-muted dark:text-dark-text-muted mb-4">
                                👨‍🏫 {course.instructor}
                            </p>

                            {/* Stats */}
                            <div className="flex items-center gap-4 mb-4 text-sm">
                                <div className="flex items-center gap-1 text-light-text-secondary dark:text-dark-text-secondary">
                                    <Users className="w-4 h-4" />
                                    <span>{getCourseEnrollments(course.id)}</span>
                                </div>
                                <div className="flex items-center gap-1 text-light-text-secondary dark:text-dark-text-secondary">
                                    <Clock className="w-4 h-4" />
                                    <span>{course.duration}</span>
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {course.skills.slice(0, 3).map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 bg-najot-green-500/10 text-najot-green-500 rounded text-xs"
                                    >
                                        {skill}
                                    </span>
                                ))}
                                {course.skills.length > 3 && (
                                    <span className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-light-text-muted dark:text-dark-text-muted rounded text-xs">
                                        +{course.skills.length - 3}
                                    </span>
                                )}
                            </div>

                            {/* Price */}
                            {course.isPaid && (
                                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center justify-between">
                                        {course.discountPrice ? (
                                            <>
                                                <div>
                                                    <p className="text-sm text-light-text-muted dark:text-dark-text-muted line-through">
                                                        {course.price?.toLocaleString()} UZS
                                                    </p>
                                                    <p className="text-lg font-bold text-najot-green-500">
                                                        {course.discountPrice?.toLocaleString()} UZS
                                                    </p>
                                                </div>
                                                <span className="px-2 py-1 bg-red-500 text-white rounded text-xs font-bold">
                                                    -{Math.round(((course.price! - course.discountPrice!) / course.price!) * 100)}%
                                                </span>
                                            </>
                                        ) : (
                                            <p className="text-lg font-bold text-najot-green-500">
                                                {course.price?.toLocaleString()} UZS
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
