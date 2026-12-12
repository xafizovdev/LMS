"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ProfilePictureUpload } from "@/components/ProfilePictureUpload";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Phone, MapPin, Calendar, Edit2, Save, Award, Trophy, BookOpen } from "lucide-react";

/**
 * Profile Page
 * User profile with edit functionality
 */
export default function ProfilePage() {
    const { user, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        bio: user?.bio || "",
        phone: user?.phone || "",
        location: user?.location || "",
    });

    const handleSave = () => {
        updateProfile(formData);
        setIsEditing(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
                <p className="text-light-text-secondary dark:text-dark-text-secondary">
                    Please login to view profile
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            <Navbar />

            <div className="container-custom py-8">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-3xl md:text-4xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                            Profil
                        </h1>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">
                            Shaxsiy ma'lumotlaringizni boshqaring
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left: Profile Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="lg:col-span-1"
                        >
                            <div className="glass-card text-center">
                                {/* Avatar with Upload */}
                                <ProfilePictureUpload />

                                <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-1">
                                    {user.name}
                                </h2>
                                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4">
                                    {user.level} Developer
                                </p>

                                {/* Stats */}
                                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                    <div>
                                        <div className="text-2xl font-bold text-najot-green-500">{user.streak}</div>
                                        <div className="text-xs text-light-text-muted dark:text-dark-text-muted">Streak</div>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-najot-yellow-500">{user.totalPoints}</div>
                                        <div className="text-xs text-light-text-muted dark:text-dark-text-muted">Points</div>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-blue-500">{user.enrolledCourses.length}</div>
                                        <div className="text-xs text-light-text-muted dark:text-dark-text-muted">Kurslar</div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="glass-card mt-6"
                            >
                                <h3 className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                                    Yutuqlar
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                                        <Trophy className="w-8 h-8 text-najot-yellow-500" />
                                        <div>
                                            <p className="font-semibold text-light-text-primary dark:text-dark-text-primary text-sm">
                                                First Course
                                            </p>
                                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                Birinchi kursni tugatdingiz
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg">
                                        <Award className="w-8 h-8 text-najot-green-500" />
                                        <div>
                                            <p className="font-semibold text-light-text-primary dark:text-dark-text-primary text-sm">
                                                Week Streak
                                            </p>
                                            <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                7 kun ketma-ket o'qidingiz
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Right: Profile Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="lg:col-span-2 space-y-6"
                        >
                            {/* Personal Information */}
                            <div className="glass-card">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary">
                                        Shaxsiy Ma'lumotlar
                                    </h3>
                                    {!isEditing ? (
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="flex items-center gap-2 px-4 py-2 bg-najot-green-500 hover:bg-najot-green-600 text-white rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                            Tahrirlash
                                        </button>
                                    ) : (
                                        <button
                                            onClick={handleSave}
                                            className="flex items-center gap-2 px-4 py-2 bg-najot-yellow-500 hover:bg-najot-yellow-600 text-white rounded-lg transition-colors"
                                        >
                                            <Save className="w-4 h-4" />
                                            Saqlash
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-4">
                                    {/* Name */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                            <User className="w-4 h-4" />
                                            Ism
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="input-field"
                                            />
                                        ) : (
                                            <p className="text-light-text-primary dark:text-dark-text-primary font-semibold">
                                                {user.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                            <Mail className="w-4 h-4" />
                                            Email
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="input-field"
                                            />
                                        ) : (
                                            <p className="text-light-text-primary dark:text-dark-text-primary font-semibold">
                                                {user.email}
                                            </p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                            <Phone className="w-4 h-4" />
                                            Telefon
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="input-field"
                                            />
                                        ) : (
                                            <p className="text-light-text-primary dark:text-dark-text-primary font-semibold">
                                                {user.phone}
                                            </p>
                                        )}
                                    </div>

                                    {/* Location */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                            <MapPin className="w-4 h-4" />
                                            Manzil
                                        </label>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                className="input-field"
                                            />
                                        ) : (
                                            <p className="text-light-text-primary dark:text-dark-text-primary font-semibold">
                                                {user.location}
                                            </p>
                                        )}
                                    </div>

                                    {/* Bio */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                            <BookOpen className="w-4 h-4" />
                                            Bio
                                        </label>
                                        {isEditing ? (
                                            <textarea
                                                name="bio"
                                                value={formData.bio}
                                                onChange={handleChange}
                                                rows={3}
                                                className="input-field resize-none"
                                            />
                                        ) : (
                                            <p className="text-light-text-primary dark:text-dark-text-primary">
                                                {user.bio}
                                            </p>
                                        )}
                                    </div>

                                    {/* Joined Date */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                            <Calendar className="w-4 h-4" />
                                            Qo'shilgan sana
                                        </label>
                                        <p className="text-light-text-primary dark:text-dark-text-primary font-semibold">
                                            {new Date(user.joinedDate).toLocaleDateString("uz-UZ", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Activity */}
                            <div className="glass-card">
                                <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                                    So'nggi Faoliyat
                                </h3>
                                <div className="space-y-3">
                                    {[1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-3 p-3 bg-light-elevated dark:bg-dark-elevated rounded-lg"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-najot-green-500/10 flex items-center justify-center flex-shrink-0">
                                                <BookOpen className="w-5 h-5 text-najot-green-500" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-semibold text-light-text-primary dark:text-dark-text-primary text-sm">
                                                    React Hooks darsini tugatdingiz
                                                </p>
                                                <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                    {i} kun oldin
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
