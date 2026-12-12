"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAdmin } from "@/context/AdminContext";
import { Lock, Mail, Shield, AlertCircle } from "lucide-react";

/**
 * Admin Login Page
 * Login page for admin access
 */
export default function AdminLoginPage() {
    const router = useRouter();
    const { login } = useAdmin();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        // Simulate a brief loading state
        await new Promise((resolve) => setTimeout(resolve, 500));

        const success = login(email, password);

        if (success) {
            router.push("/admin");
        } else {
            setError("Email yoki parol noto'g'ri. Qaytadan urinib ko'ring.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-najot-green-500 via-najot-green-600 to-najot-green-700 dark:from-dark-bg dark:via-dark-surface dark:to-dark-elevated flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md"
            >
                {/* Card */}
                <div className="glass-card backdrop-blur-xl bg-white/90 dark:bg-dark-surface/90 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                            className="w-20 h-20 bg-gradient-to-br from-najot-green-500 to-najot-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-neon-green"
                        >
                            <Shield className="w-10 h-10 text-white" />
                        </motion.div>
                        <h1 className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                            Admin Panel
                        </h1>
                        <p className="text-light-text-secondary dark:text-dark-text-secondary">
                            Administrator sifatida tizimga kiring
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Error Alert */}
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                            >
                                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                            </motion.div>
                        )}

                        {/* Email Field */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                <Mail className="w-4 h-4" />
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@gmail.com"
                                required
                                className="input-field w-full"
                            />
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="flex items-center gap-2 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary mb-2">
                                <Lock className="w-4 h-4" />
                                Parol
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                className="input-field w-full"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gradient-to-r from-najot-green-500 to-najot-green-600 hover:from-najot-green-600 hover:to-najot-green-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-neon-green disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Yuklanmoqda...
                                </span>
                            ) : (
                                "Kirish"
                            )}
                        </button>
                    </form>

                    {/* Demo Credentials */}
                    <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-xs text-center text-light-text-muted dark:text-dark-text-muted">
                            Demo: admin@gmail.com / admin
                        </p>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <button
                        onClick={() => router.push("/")}
                        className="text-white/90 dark:text-dark-text-secondary hover:text-white dark:hover:text-dark-text-primary transition-colors text-sm"
                    >
                        ← Bosh sahifaga qaytish
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
