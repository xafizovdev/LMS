"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, LogOut, User as UserIcon, Globe, Shield } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useAdmin } from "@/context/AdminContext";

/**
 * Navbar Component - With Language Switcher
 * Premium navigation with profile dropdown, theme toggle, and language selector
 */
export function Navbar() {
    const [mounted, setMounted] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const { user, logout, isAuthenticated } = useAuth();
    const { language, setLanguage, t } = useLanguage();
    const { isAdmin } = useAdmin();
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const navLinks = [
        { href: "/dashboard", label: t("nav.dashboard") },
        { href: "/courses", label: t("nav.courses") },
        { href: "/showcase", label: t("nav.projects") },
        { href: "/rewards", label: t("nav.rewards") },
        { href: "/certificates", label: t("nav.certificates") },
        { href: "/resume", label: t("nav.resume") },
    ];

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    return (
        <nav className="sticky top-0 z-50 glass-card border-b border-slate-200 dark:border-slate-700/50">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link
                        href={isAuthenticated ? "/dashboard" : "/"}
                        className="flex items-center gap-2 group"
                    >
                        <div className="w-10 h-10 bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-neon-green">
                            <span className="text-white font-bold text-xl">N</span>
                        </div>
                        <span className="text-xl font-bold text-gradient hidden sm:block">
                            Najot LMS
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-light-text-secondary dark:text-dark-text-secondary hover:text-najot-green-500 dark:hover:text-najot-green-400 transition-colors duration-300 font-medium relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-najot-green-500 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Right Side: Language, Theme Toggle & User */}
                    <div className="flex items-center gap-3">
                        {/* Language Switcher */}
                        <button
                            onClick={() => setLanguage(language === "uz" ? "en" : "uz")}
                            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-elevated dark:bg-dark-elevated hover:bg-najot-green-500/10 transition-colors text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary hover:text-najot-green-500"
                            aria-label="Change Language"
                        >
                            <Globe className="w-4 h-4" />
                            <span className="uppercase">{language}</span>
                        </button>

                        {/* Theme Toggle - IMPROVED */}
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="relative p-2 rounded-xl bg-gradient-to-br from-najot-yellow-400 to-najot-yellow-600 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-neon-yellow"
                            aria-label="Toggle Theme"
                        >
                            <AnimatePresence mode="wait">
                                {theme === "dark" ? (
                                    <motion.div
                                        key="sun"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Sun className="w-5 h-5 text-white" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="moon"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Moon className="w-5 h-5 text-white" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>

                        {/* User Profile Dropdown - Desktop */}
                        {isAuthenticated && user ? (
                            <div className="hidden md:block relative">
                                <button
                                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                                    className="flex items-center gap-3 px-3 py-2 rounded-xl bg-light-elevated dark:bg-dark-elevated hover:bg-najot-green-500/10 dark:hover:bg-najot-green-500/10 transition-all duration-300 border border-transparent hover:border-najot-green-500/30"
                                >
                                    <div className="w-8 h-8 bg-gradient-to-br from-najot-green-400 to-najot-green-600 rounded-full flex items-center justify-center shadow-neon-green">
                                        <span className="text-white font-semibold text-sm">
                                            {user.avatar}
                                        </span>
                                    </div>
                                    <span className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">
                                        {user.name.split(" ")[0]}
                                    </span>
                                </button>

                                {/* Profile Dropdown Menu */}
                                <AnimatePresence>
                                    {profileMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="absolute right-0 mt-2 w-56 glass-card border border-slate-200 dark:border-slate-700/50 rounded-xl shadow-2xl"
                                        >
                                            <div className="p-3 border-b border-slate-200 dark:border-slate-700/50">
                                                <p className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                    {user.email}
                                                </p>
                                            </div>
                                            <div className="p-2">
                                                {isAdmin && (
                                                    <Link
                                                        href="/admin"
                                                        onClick={() => setProfileMenuOpen(false)}
                                                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-najot-yellow-500/10 text-light-text-secondary dark:text-dark-text-secondary hover:text-najot-yellow-500 transition-colors mb-1"
                                                    >
                                                        <Shield className="w-4 h-4" />
                                                        Admin Panel
                                                    </Link>
                                                )}
                                                <Link
                                                    href="/profile"
                                                    onClick={() => setProfileMenuOpen(false)}
                                                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-najot-green-500/10 text-light-text-secondary dark:text-dark-text-secondary hover:text-najot-green-500 transition-colors"
                                                >
                                                    <UserIcon className="w-4 h-4" />
                                                    {t("nav.profile")}
                                                </Link>
                                                <button
                                                    onClick={() => {
                                                        setProfileMenuOpen(false);
                                                        handleLogout();
                                                    }}
                                                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-500/10 text-light-text-secondary dark:text-dark-text-secondary hover:text-red-500 transition-colors"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    {t("nav.logout")}
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="hidden md:block btn-primary text-sm px-4 py-2"
                            >
                                {t("nav.login")}
                            </Link>
                        )}

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-xl bg-light-elevated dark:bg-dark-elevated hover:bg-najot-green-500/10 transition-colors"
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-slate-200 dark:border-slate-700/50 overflow-hidden"
                    >
                        <div className="container-custom py-4 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block px-4 py-2 rounded-xl text-light-text-secondary dark:text-dark-text-secondary hover:bg-najot-green-500/10 hover:text-najot-green-500 transition-all duration-300"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {isAuthenticated && user ? (
                                <>
                                    {isAdmin && (
                                        <Link
                                            href="/admin"
                                            className="block px-4 py-2 rounded-xl text-light-text-secondary dark:text-dark-text-secondary hover:bg-najot-yellow-500/10 hover:text-najot-yellow-500 transition-all duration-300"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Admin Panel
                                        </Link>
                                    )}
                                    <Link
                                        href="/profile"
                                        className="block px-4 py-2 rounded-xl text-light-text-secondary dark:text-dark-text-secondary hover:bg-najot-green-500/10 hover:text-najot-green-500 transition-all duration-300"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {t("nav.profile")}
                                    </Link>
                                    <button
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            handleLogout();
                                        }}
                                        className="w-full text-left px-4 py-2 rounded-xl text-light-text-secondary dark:text-dark-text-secondary hover:bg-red-500/10 hover:text-red-500 transition-all duration-300"
                                    >
                                        {t("nav.logout")}
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    className="block px-4 py-2 rounded-xl bg-najot-green-500 text-white font-semibold text-center hover:bg-najot-green-600 transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {t("nav.login")}
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
