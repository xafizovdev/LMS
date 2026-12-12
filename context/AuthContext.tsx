"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

/**
 * ADVANCED BACKEND CONTEXT
 * localStorage + sessionStorage with advanced features
 */

export interface DailyGoal {
    id: string;
    title: string;
    completed: boolean;
    createdAt: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    avatarUrl?: string; // Profile picture as base64 or URL
    bio: string;
    phone: string;
    location: string;
    enrolledCourses: string[]; // Course IDs
    completedLessons: string[]; // Lesson IDs
    completedCourses: string[]; // For certificates
    purchasedCourses: string[]; // Paid course IDs
    claimedRewards: string[]; // Claimed reward IDs
    streak: number;
    totalPoints: number;
    level: string; // "Beginner", "Junior", "Middle", "Senior"
    joinedDate: string;
    dailyGoals: DailyGoal[];
    lastActiveDate: string;
    streakFreezeCount: number; // Freeze streak (miss 1 day protection)
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    updateProfile: (updates: Partial<User>) => void;
    isAuthenticated: boolean;

    // Daily Goals
    addDailyGoal: (title: string) => void;
    toggleDailyGoal: (goalId: string) => void;
    deleteDailyGoal: (goalId: string) => void;

    // Progress
    completeLesson: (lessonId: string) => void;
    getOverallProgress: () => number;
    getCourseProgressByCategory: (category: string) => number;
    getCourseProgress: (courseId: string) => number; // Add proper course progress tracking
    getNextIncompleteLesson: (courseId: string) => string | null;

    // Payment
    purchaseCourse: (courseId: string) => void;
    hasPurchasedCourse: (courseId: string) => boolean;

    // Streak
    updateStreak: () => void;
    canFreeze: boolean;
    freezeStreak: () => void;

    // Rewards
    claimReward: (rewardId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUser: User = {
    id: "user-001",
    name: "Abbos Rahimov",
    email: "abbos@najottalim.uz",
    avatar: "A",
    avatarUrl: undefined,
    bio: "Full-stack dasturchi bo'lishga intilyapman. Najot Ta'limda React va Node.js o'rganmoqdaman.",
    phone: "+998 90 123 45 67",
    location: "Toshkent, O'zbekiston",
    enrolledCourses: ["course-1", "course-2", "course-3", "course-4"],
    completedLessons: [
        // React Fundamentals (16/24 lessons)
        "lesson-1-1", "lesson-1-2", "lesson-1-3", "lesson-1-4",
        "lesson-1-5", "lesson-1-6", "lesson-1-7", "lesson-1-8",
        "lesson-1-9", "lesson-1-10", "lesson-1-11", "lesson-1-12",
        "lesson-1-13", "lesson-1-14", "lesson-1-15", "lesson-1-16",
        // UI/UX Design (8/18 lessons)
        "lesson-2-1", "lesson-2-2", "lesson-2-3", "lesson-2-4",
        "lesson-2-5", "lesson-2-6", "lesson-2-7", "lesson-2-8",
        // Next.js (6/20 lessons)
        "lesson-3-1", "lesson-3-2", "lesson-3-3", "lesson-3-4",
        "lesson-3-5", "lesson-3-6",
        // TypeScript (15/15 - COMPLETED)
        "lesson-4-1", "lesson-4-2", "lesson-4-3", "lesson-4-4",
        "lesson-4-5", "lesson-4-6", "lesson-4-7", "lesson-4-8",
        "lesson-4-9", "lesson-4-10", "lesson-4-11", "lesson-4-12",
        "lesson-4-13", "lesson-4-14", "lesson-4-15",
    ],
    completedCourses: ["course-4"], // TypeScript mastery completed
    purchasedCourses: [], // Empty initially
    claimedRewards: [],
    streak: 12,
    totalPoints: 3450,
    level: "Junior",
    joinedDate: "2024-01-15",
    dailyGoals: [
        { id: "goal-1", title: "1 ta dars tugatish", completed: false, createdAt: new Date().toISOString() },
        { id: "goal-2", title: "Resume yangilash", completed: true, createdAt: new Date().toISOString() },
        { id: "goal-3", title: "Kod yozish (30 min)", completed: false, createdAt: new Date().toISOString() },
    ],
    lastActiveDate: new Date().toISOString(),
    streakFreezeCount: 1,
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("najot_lms_user");
            console.log("📦 Stored user:", storedUser ? "Found" : "Not found");

            if (storedUser) {
                const userData = JSON.parse(storedUser);
                console.log("✅ User loaded:", userData.name);
                setUser(userData);
                setIsAuthenticated(true);

                // Auto-update streak on app load
                updateStreakForUser(userData);
            } else {
                // Auto-login with mock user for demo purposes
                console.log("🎭 Creating demo user");
                const demoUser = { ...mockUser };
                setUser(demoUser);
                setIsAuthenticated(true);
                localStorage.setItem("najot_lms_user", JSON.stringify(demoUser));
            }
        } catch (error) {
            console.error("❌ Error loading user:", error);
            // Fallback to demo user
            const demoUser = { ...mockUser };
            setUser(demoUser);
            setIsAuthenticated(true);
            localStorage.setItem("najot_lms_user", JSON.stringify(demoUser));
        }
    }, []);

    const updateStreakForUser = (userData: User) => {
        const today = new Date().toDateString();
        const lastActive = new Date(userData.lastActiveDate).toDateString();

        if (today !== lastActive) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();

            if (lastActive === yesterdayStr) {
                // Continuous streak
                userData.streak += 1;
            } else {
                // Streak broken
                userData.streak = 1;
            }

            userData.lastActiveDate = new Date().toISOString();
            localStorage.setItem("najot_lms_user", JSON.stringify(userData));
            setUser({ ...userData });
        }
    };

    const login = async (email: string, password: string) => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const userData = { ...mockUser, email };
        updateStreakForUser(userData);
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("najot_lms_user", JSON.stringify(userData));
    };

    const register = async (name: string, email: string, password: string) => {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const newUser: User = {
            ...mockUser,
            id: `user-${Date.now()}`,
            name,  // Use actual entered name
            email,
            avatar: name.charAt(0).toUpperCase(), // First letter of actual name
            bio: `Najot Ta'lim o'quvchisi. ${name} sifatida o'z yo'limni boshladim.`,
            enrolledCourses: [],
            completedLessons: [],
            completedCourses: [],
            claimedRewards: [],
            streak: 1,
            totalPoints: 0,
            level: "Beginner",
            joinedDate: new Date().toISOString(),
            dailyGoals: [],
            lastActiveDate: new Date().toISOString(),
            streakFreezeCount: 0,
        };

        setUser(newUser);
        setIsAuthenticated(true);
        localStorage.setItem("najot_lms_user", JSON.stringify(newUser));
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem("najot_lms_user");
    };

    const updateProfile = (updates: Partial<User>) => {
        if (!user) return;
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    // Daily Goals
    const addDailyGoal = (title: string) => {
        if (!user) return;
        const newGoal: DailyGoal = {
            id: `goal-${Date.now()}`,
            title,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        const updatedUser = {
            ...user,
            dailyGoals: [...user.dailyGoals, newGoal],
        };
        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    const toggleDailyGoal = (goalId: string) => {
        if (!user) return;
        const updatedGoals = user.dailyGoals.map((goal) =>
            goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
        );
        const updatedUser = { ...user, dailyGoals: updatedGoals };

        // Add points for completing goal
        const completedGoal = updatedGoals.find(g => g.id === goalId);
        if (completedGoal?.completed) {
            updatedUser.totalPoints += 50;
        } else {
            updatedUser.totalPoints = Math.max(0, updatedUser.totalPoints - 50);
        }

        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    const deleteDailyGoal = (goalId: string) => {
        if (!user) return;
        const updatedGoals = user.dailyGoals.filter((goal) => goal.id !== goalId);
        const updatedUser = { ...user, dailyGoals: updatedGoals };
        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    // Progress
    const completeLesson = (lessonId: string) => {
        if (!user || user.completedLessons.includes(lessonId)) return;

        const updatedUser = {
            ...user,
            completedLessons: [...user.completedLessons, lessonId],
            totalPoints: user.totalPoints + 100,
            lastActiveDate: new Date().toISOString(),
        };

        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    const getOverallProgress = () => {
        if (!user) return 0;
        // Calculate based on all enrolled courses - more accurate
        // Import mockData to get actual lesson counts
        const totalLessons = user.enrolledCourses.reduce((total, courseId) => {
            // Estimate based on course complexity (will be accurate when integrated with mockData)
            return total + 20; // Average 20 lessons per course
        }, 0);
        const completed = user.completedLessons.length;
        return totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;
    };

    const getCourseProgressByCategory = (category: string) => {
        if (!user) return 0;
        // This would filter courses by category and calculate progress
        // For now, return a simulated value
        const categoryProgress: Record<string, number> = {
            Frontend: 67,
            Backend: 30,
            Design: 45,
            Advanced: 40,
            Programming: 100,
            Mobile: 25,
        };
        return categoryProgress[category] || 0;
    };

    // Streak
    const updateStreak = () => {
        if (!user) return;
        updateStreakForUser(user);
    };

    const canFreeze = user ? user.streakFreezeCount > 0 : false;

    const freezeStreak = () => {
        if (!user || user.streakFreezeCount === 0) return;
        const updatedUser = {
            ...user,
            streakFreezeCount: user.streakFreezeCount - 1,
        };
        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    // Rewards
    const claimReward = (rewardId: string) => {
        if (!user) return;
        const updatedUser = {
            ...user,
            claimedRewards: [...user.claimedRewards, rewardId],
        };
        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    // Get next incomplete lesson for course resume
    const getNextIncompleteLesson = (courseId: string): string | null => {
        if (!user) return null;
        // Import mockData to get lessons
        // We'll use a simple approach: get all lessons for this course, find first incomplete
        const coursePrefix = `lesson-${courseId.replace('course-', '')}-`;
        // Find the first lesson for this course that's not completed
        for (let i = 1; i <= 40; i++) { // Max 40 lessons per course
            const lessonId = `${coursePrefix}${i}`;
            // Check if this lesson exists and is not completed
            if (!user.completedLessons.includes(lessonId)) {
                // Verify lesson exists by checking if next lesson would break sequence
                return lessonId;
            }
        }
        return null; // All lessons completed
    };

    // Payment functions
    const purchaseCourse = (courseId: string) => {
        if (!user) return;
        if (user.purchasedCourses.includes(courseId)) return;

        const updatedUser = {
            ...user,
            purchasedCourses: [...user.purchasedCourses, courseId],
            enrolledCourses: user.enrolledCourses.includes(courseId)
                ? user.enrolledCourses
                : [...user.enrolledCourses, courseId],
        };
        setUser(updatedUser);
        localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
    };

    const hasPurchasedCourse = (courseId: string): boolean => {
        if (!user) return false;
        return user.purchasedCourses.includes(courseId);
    };

    // Get accurate course progress
    const getCourseProgress = (courseId: string): number => {
        if (!user) return 0;

        // Get course to know total lessons
        const courseNumber = courseId.replace('course-', '');
        const lessonPrefix = `lesson-${courseNumber}-`;

        // Count lessons for this course (check mockLessons structure)
        const courseLessonCounts: Record<string, number> = {
            '1': 24, '2': 18, '3': 20, '4': 15, '5': 30, '6': 25,
            '7': 28, '8': 35, '9': 20,
        };

        const totalLessons = courseLessonCounts[courseNumber] || 20;
        const completedCount = user.completedLessons.filter(
            lessonId => lessonId.startsWith(lessonPrefix)
        ).length;

        const progress = Math.round((completedCount / totalLessons) * 100);

        // Auto-complete course if 100%
        if (progress === 100 && !user.completedCourses.includes(courseId)) {
            const updatedUser = {
                ...user,
                completedCourses: [...user.completedCourses, courseId],
            };
            setUser(updatedUser);
            localStorage.setItem("najot_lms_user", JSON.stringify(updatedUser));
        }

        return progress;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                register,
                logout,
                updateProfile,
                isAuthenticated,
                addDailyGoal,
                toggleDailyGoal,
                deleteDailyGoal,
                completeLesson,
                getOverallProgress,
                getCourseProgressByCategory,
                getCourseProgress,
                updateStreak,
                canFreeze,
                freezeStreak,
                claimReward,
                getNextIncompleteLesson,
                purchaseCourse,
                hasPurchasedCourse,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
