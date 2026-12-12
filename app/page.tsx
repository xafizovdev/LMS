"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Trophy, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

/**
 * Landing Page
 * Hero section with motion background and CTA buttons
 */
export default function HomePage() {
    const router = useRouter();
    const { isAuthenticated } = useAuth();

    // Redirect authenticated users to dashboard
    useEffect(() => {
        if (isAuthenticated) {
            router.push("/dashboard");
        }
    }, [isAuthenticated, router]);

    return (
        <main className="min-h-screen bg-animated-gradient relative overflow-hidden">
            <Navbar />

            {/* Background Decorations */}
            <div className="absolute inset-0 bg-grid opacity-20"></div>
            <div className="absolute top-20 left-10 w-72 h-72 bg-najot-green-500 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-najot-yellow-500 rounded-full blur-[120px] opacity-20 animate-pulse delay-300"></div>

            {/* Content */}
            <div className="container-custom relative z-10">
                <div className="flex flex-col items-center justify-center min-h-screen text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-najot-green-500/10 border border-najot-green-500/30 text-najot-green-400 text-sm font-semibold">
                            <Sparkles className="w-4 h-4" />
                            Hackathon 2025 — Winning Solution
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
                    >
                        <span className="text-gradient">Najot LMS</span>
                        <br />
                        <span className="text-white">
                            O'quvchilar uchun <br className="hidden md:block" />
                            zamonaviy platforma
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-xl text-dark-text-secondary max-w-2xl mb-12"
                    >
                        Gamification, AI Study Buddy va Auto-Resume Generator bilan
                        jihozlangan innovatsion o'quv boshqaruv tizimi. O'rganing, rivojlaning
                        va o'z kelajagingizni quring!
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 mb-16"
                    >
                        <button
                            onClick={() => router.push("/register")}
                            className="btn-primary flex items-center gap-2 text-lg group"
                        >
                            Boshlash
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => router.push("/dashboard")}
                            className="btn-ghost flex items-center gap-2 text-lg"
                        >
                            Demo ko'rish
                            <Sparkles className="w-5 h-5" />
                        </button>
                    </motion.div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
                        <FeatureCard
                            icon={<Trophy className="w-8 h-8 text-najot-yellow-500" />}
                            title="Gamification"
                            description="Streaks, achievements va level-up tizimi bilan o'qishni qiziqarli qiling"
                            delay={0.8}
                        />
                        <FeatureCard
                            icon={<Sparkles className="w-8 h-8 text-najot-green-500" />}
                            title="AI Study Buddy"
                            description="24/7 mavjud sun'iy intellekt yordamchisi savollarga javob beradi"
                            delay={1.0}
                        />
                        <FeatureCard
                            icon={<Zap className="w-8 h-8 text-blue-500" />}
                            title="Auto Resume"
                            description="O'rgangan sari avtomatik CV tayyorlanadi — ishga tayyor!"
                            delay={1.2}
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}

/**
 * Feature Card Component
 */
interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    delay: number;
}

function FeatureCard({ icon, title, description, delay }: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="glass-card p-6 hover:shadow-2xl transition-all duration-300 group"
        >
            <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-dark-text-secondary text-sm">{description}</p>
        </motion.div>
    );
}
