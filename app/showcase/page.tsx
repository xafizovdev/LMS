"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ExternalLink, Github, Award, Users, BookOpen, Zap } from "lucide-react";
import Image from "next/image";

/**
 * Showcase Page
 * Student projects and websites showcase
 */

interface Project {
    id: string;
    title: string;
    description: string;
    author: string;
    image: string;
    url: string;
    github: string;
    tech: string[];
    featured: boolean;
}

export default function ShowcasePage() {
    const projects: Project[] = [
        {
            id: "1",
            title: "E-Commerce Dashboard",
            description: "Admin panel for online store with real-time analytics, inventory management, and sales tracking.",
            author: "Abbos Rahimov",
            image: "🛍️",
            url: "#",
            github: "#",
            tech: ["React", "TypeScript", "Tailwind", "Recharts"],
            featured: true,
        },
        {
            id: "2",
            title: "Todo Application Pro",
            description: "Feature-rich task management app with categories, priorities, reminders, and team collaboration.",
            author: "Sardor Aliyev",
            image: "✅",
            url: "#",
            github: "#",
            tech: ["Next.js", "Redux", "Firebase", "Framer Motion"],
            featured: true,
        },
        {
            id: "3",
            title: "Weather Forecast App",
            description: "Beautiful weather app with 7-day forecast, hourly updates, and location-based suggestions.",
            author: "Dilshod Karimov",
            image: "🌤️",
            url: "#",
            github: "#",
            tech: ["React", "OpenWeather API", "CSS3"],
            featured: false,
        },
        {
            id: "4",
            title: "Portfolio Website",
            description: "Personal portfolio with stunning animations, project showcase, and contact form integration.",
            author: "Ozoda Tursunova",
            image: "💼",
            url: "#",
            github: "#",
            tech: ["Next.js", "Framer Motion", "EmailJS"],
            featured: false,
        },
        {
            id: "5",
            title: "Social Media Dashboard",
            description: "Analytics dashboard for managing multiple social media accounts with engagement metrics.",
            author: "Jasur Nabiyev",
            image: "📊",
            url: "#",
            github: "#",
            tech: ["React", "Node.js", "Chart.js", "MongoDB"],
            featured: true,
        },
        {
            id: "6",
            title: "Recipe Finder",
            description: "Find and save your favorite recipes with ingredients search, nutrition info, and meal planning.",
            author: "Madina Raximova",
            image: "🍳",
            url: "#",
            github: "#",
            tech: ["Vue.js", "Tailwind", "Recipe API"],
            featured: false,
        },
    ];

    const stats = [
        {
            icon: Users,
            value: "500+",
            label: "O'quvchilar",
            color: "text-najot-green-500",
        },
        {
            icon: BookOpen,
            value: "120+",
            label: "Loyihalar",
            color: "text-najot-yellow-500",
        },
        {
            icon: Award,
            value: "50+",
            label: "Yutuqlar",
            color: "text-blue-500",
        },
        {
            icon: Zap,
            value: "95%",
            label: "Muvaffaqiyat",
            color: "text-purple-500",
        },
    ];

    return (
        <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
            <Navbar />

            <div className="container-custom py-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-light-text-primary dark:text-dark-text-primary mb-4">
                        O'quvchilar Loyihalari
                    </h1>
                    <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-2xl mx-auto">
                        Najot Ta'lim o'quvchilari tomonidan yaratilgan ajoyib web loyihalar
                    </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
                >
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="glass-card text-center">
                                <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                                <div className="text-3xl font-bold text-light-text-primary dark:text-dark-text-primary mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </motion.div>

                {/* Featured Projects */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                        Tanlov Loyihalar 🌟
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects
                            .filter((p) => p.featured)
                            .map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                    </div>
                </div>

                {/* All Projects */}
                <div>
                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-6">
                        Barcha Loyihalar
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects
                            .filter((p) => !p.featured)
                            .map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index + 3} />
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function ProjectCard({ project, index }: { project: any; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card group hover:scale-105 transition-transform duration-300"
        >
            {/* Project Image/Icon */}
            <div className="text-7xl text-center mb-4 group-hover:scale-110 transition-transform duration-300">
                {project.image}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                {project.title}
            </h3>

            {/* Author */}
            <p className="text-sm text-najot-green-600 dark:text-najot-green-400 mb-3">
                by {project.author}
            </p>

            {/* Description */}
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary mb-4 line-clamp-3">
                {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech: string, i: number) => (
                    <span
                        key={i}
                        className="px-3 py-1 bg-najot-green-500/10 border border-najot-green-500/30 rounded-lg text-xs font-semibold text-najot-green-600 dark:text-najot-green-400"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-sm flex items-center justify-center gap-2"
                >
                    <ExternalLink className="w-4 h-4" />
                    Ko'rish
                </a>
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-light-elevated dark:bg-dark-elevated hover:bg-najot-green-500/10 rounded-lg transition-colors flex items-center justify-center"
                >
                    <Github className="w-4 h-4" />
                </a>
            </div>
        </motion.div>
    );
}
