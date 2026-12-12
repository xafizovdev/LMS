/**
 * Mock Data for Najot LMS MVP
 * This simulates backend data until we integrate Supabase
 */

import { Code, Palette, Sparkles, Database, Globe, Smartphone } from "lucide-react";

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    enrolledCourses: string[]; // Course IDs
    completedLessons: string[]; // Lesson IDs
    streak: number;
    totalPoints: number;
    level: string; // "Beginner", "Junior", "Middle", "Senior"
    joinedDate?: string; // When user registered
    bio?: string;
    phone?: string;
    location?: string;
}

export interface Course {
    id: string;
    title: string;
    titleEn?: string; // English title
    description: string;
    descriptionEn?: string; // English description
    category: string;
    instructor: string;
    totalLessons: number;
    duration: string; // "24 soat"
    skills: string[]; // Skills gained from this course
    icon: any; // Lucide icon component
    isPaid?: boolean; // Is this a paid course?
    price?: number; // Price in UZS
    discountPrice?: number; // Discounted price
    installmentMonths?: number[]; // Available installment plans [3, 6, 12]
}

export interface Lesson {
    id: string;
    courseId: string;
    title: string;
    titleEn?: string; // English title
    description: string;
    descriptionEn?: string; // English description
    duration: number; // minutes
    videoUrl: string; // Mock URL
    order: number; // Lesson order in course
    type: "video" | "quiz" | "assignment";
}

export interface Resume {
    personalInfo: {
        name: string;
        email: string;
        phone: string;
        location: string;
    };
    skills: string[];
    courses: {
        title: string;
        completedDate: string;
        certificate: boolean;
    }[];
    projects: {
        title: string;
        description: string;
        technologies: string[];
    }[];
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlocked: boolean;
    unlockedAt?: Date;
}

// ============================================
// MOCK USER DATA
// ============================================

// Multiple users for admin statistics
export const mockUsers: User[] = [
    {
        id: "user-001",
        name: "Abbos Rahimov",
        email: "abbos@najottalim.uz",
        avatar: "A",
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
        streak: 12,
        totalPoints: 3450,
        level: "Junior",
        joinedDate: "2024-11-15",
        bio: "React va TypeScript dasturchi",
        phone: "+998 90 123 45 67",
        location: "Toshkent, O'zbekiston",
    },
    {
        id: "user-002",
        name: "Malika Karimova",
        email: "malika@example.uz",
        avatar: "M",
        enrolledCourses: ["course-1", "course-5"],
        completedLessons: [
            "lesson-1-1", "lesson-1-2", "lesson-1-3", "lesson-1-4",
            "lesson-1-5", "lesson-1-6", "lesson-1-7", "lesson-1-8",
        ],
        streak: 5,
        totalPoints: 1200,
        level: "Beginner",
        joinedDate: "2024-12-01",
        location: "Samarqand, O'zbekiston",
    },
    {
        id: "user-003",
        name: "Sardor Aliyev",
        email: "sardor@example.uz",
        avatar: "S",
        enrolledCourses: ["course-1", "course-2", "course-3", "course-4", "course-5", "course-6"],
        completedLessons: [
            // React - COMPLETED
            "lesson-1-1", "lesson-1-2", "lesson-1-3", "lesson-1-4",
            "lesson-1-5", "lesson-1-6", "lesson-1-7", "lesson-1-8",
            "lesson-1-9", "lesson-1-10", "lesson-1-11", "lesson-1-12",
            "lesson-1-13", "lesson-1-14", "lesson-1-15", "lesson-1-16",
            "lesson-1-17", "lesson-1-18", "lesson-1-19", "lesson-1-20",
            "lesson-1-21", "lesson-1-22", "lesson-1-23", "lesson-1-24",
            // TypeScript - COMPLETED
            "lesson-4-1", "lesson-4-2", "lesson-4-3", "lesson-4-4",
            "lesson-4-5", "lesson-4-6", "lesson-4-7", "lesson-4-8",
            "lesson-4-9", "lesson-4-10", "lesson-4-11", "lesson-4-12",
            "lesson-4-13", "lesson-4-14", "lesson-4-15",
        ],
        streak: 28,
        totalPoints: 8900,
        level: "Middle",
        joinedDate: "2024-09-10",
        bio: "Full-stack developer",
        phone: "+998 91 234 56 78",
        location: "Toshkent, O'zbekiston",
    },
    {
        id: "user-004",
        name: "Nodira Nazarova",
        email: "nodira@example.uz",
        avatar: "N",
        enrolledCourses: ["course-2", "course-7"],
        completedLessons: [
            "lesson-2-1", "lesson-2-2", "lesson-2-3", "lesson-2-4",
            "lesson-2-5",
        ],
        streak: 3,
        totalPoints: 890,
        level: "Beginner",
        joinedDate: "2024-12-10",
        location: "Buxoro, O'zbekiston",
    },
    {
        id: "user-005",
        name: "Jahongir Tursunov",
        email: "jahongir@example.uz",
        avatar: "J",
        enrolledCourses: ["course-1", "course-3", "course-4", "course-5"],
        completedLessons: [
            // React - partial
            "lesson-1-1", "lesson-1-2", "lesson-1-3", "lesson-1-4",
            "lesson-1-5", "lesson-1-6", "lesson-1-7", "lesson-1-8",
            "lesson-1-9", "lesson-1-10",
            // TypeScript - COMPLETED
            "lesson-4-1", "lesson-4-2", "lesson-4-3", "lesson-4-4",
            "lesson-4-5", "lesson-4-6", "lesson-4-7", "lesson-4-8",
            "lesson-4-9", "lesson-4-10", "lesson-4-11", "lesson-4-12",
            "lesson-4-13", "lesson-4-14", "lesson-4-15",
        ],
        streak: 15,
        totalPoints: 4200,
        level: "Junior",
        joinedDate: "2024-10-20",
        bio: "Backend developer wannabe",
        phone: "+998 93 345 67 89",
        location: "Toshkent, O'zbekiston",
    },
];

// Export default user (first user)
export const mockUser: User = mockUsers[0];

// ============================================
// MOCK COURSES DATA
// ============================================

export const mockCourses: Course[] = [
    {
        id: "course-1",
        title: "React.js Fundamentals",
        titleEn: "React.js Fundamentals",
        description: "React asoslarini o'rganing: komponentlar, hooks, state management va real loyihalar.",
        descriptionEn: "Learn React fundamentals: components, hooks, state management, and real projects.",
        category: "Frontend",
        instructor: "Sardor Rahimov",
        totalLessons: 24,
        duration: "32 soat",
        skills: ["React.js", "JavaScript", "JSX", "Hooks", "Component Architecture"],
        icon: Code,
    },
    {
        id: "course-2",
        title: "UI/UX Design Principles",
        titleEn: "UI/UX Design Principles",
        description: "Zamonaviy foydalanuvchi interfeysi va tajribasi dizaynini yaratishni o'rganing.",
        descriptionEn: "Learn to create modern user interface and experience designs.",
        category: "Design",
        instructor: "Madina Karimova",
        totalLessons: 18,
        duration: "24 soat",
        skills: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems"],
        icon: Palette,
    },
    {
        id: "course-3",
        title: "Next.js 14 - Complete Guide",
        titleEn: "Next.js 14 - Complete Guide",
        description: "Next.js 14 App Router, Server Components, va Production-ready dasturlar yarating.",
        descriptionEn: "Build production-ready apps with Next.js 14 App Router and Server Components.",
        category: "Advanced",
        instructor: "Akmal Saidov",
        totalLessons: 20,
        duration: "28 soat",
        skills: ["Next.js", "Server Components", "SSR", "SEO", "Deployment"],
        icon: Sparkles,
    },
    {
        id: "course-4",
        title: "TypeScript Mastery",
        titleEn: "TypeScript Mastery",
        description: "TypeScript'ni o'rganing va type-safe kod yozishni boshlang.",
        descriptionEn: "Learn TypeScript and start writing type-safe code.",
        category: "Programming",
        instructor: "Javohir Tursunov",
        totalLessons: 15,
        duration: "20 soat",
        skills: ["TypeScript", "Type Safety", "Generics", "Advanced Types"],
        icon: Code,
    },
    {
        id: "course-5",
        title: "Node.js Backend Development",
        titleEn: "Node.js Backend Development",
        description: "Backend dasturlash: Express.js, Database, Authentication va API yaratish.",
        descriptionEn: "Backend development: Express.js, Database, Authentication, and API creation.",
        category: "Backend",
        instructor: "Dilshod Ergashev",
        totalLessons: 30,
        duration: "40 soat",
        skills: ["Node.js", "Express.js", "MongoDB", "REST API", "Authentication"],
        icon: Database,
    },
    {
        id: "course-6",
        title: "React Native Mobile Apps",
        titleEn: "React Native Mobile Apps",
        description: "iOS va Android uchun mobile dasturlar yarating React Native bilan.",
        descriptionEn: "Create mobile apps for iOS and Android with React Native.",
        category: "Mobile",
        instructor: "Aziza Norova",
        totalLessons: 25,
        duration: "35 soat",
        skills: ["React Native", "Mobile Development", "iOS", "Android", "Expo"],
        icon: Smartphone,
    },
    // NEW COURSES
    {
        id: "course-7",
        title: "Cyber Security Fundamentals",
        titleEn: "Cyber Security Fundamentals",
        description: "Kiberxavfsizlik asoslari: tarmoq xavfsizligi, kriptografiya, penetration testing va ethical hacking.",
        descriptionEn: "Cybersecurity fundamentals: network security, cryptography, penetration testing, and ethical hacking.",
        category: "Security",
        instructor: "Anvar Sultonov",
        totalLessons: 28,
        duration: "36 soat",
        skills: ["Network Security", "Cryptography", "Ethical Hacking", "Penetration Testing", "Security Analysis"],
        icon: Globe,
        isPaid: true,
        price: 2500000, // 2.5M UZS
        discountPrice: 2000000, // 2M UZS (20% off)
        installmentMonths: [3, 6, 12],
    },
    {
        id: "course-8",
        title: "Data Science va Machine Learning",
        titleEn: "Data Science & Machine Learning",
        description: "Python, Pandas, NumPy, Scikit-learn va ma'lumotlarni tahlil qilish. ML algoritmlarini o'rganing.",
        descriptionEn: "Python, Pandas, NumPy, Scikit-learn, and data analysis. Learn ML algorithms.",
        category: "Data Science",
        instructor: "Dilnoza Karimova",
        totalLessons: 35,
        duration: "45 soat",
        skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning", "Data Visualization"],
        icon: Database,
        isPaid: true,
        price: 3000000, // 3M UZS
        discountPrice: 2400000, // 2.4M UZS (20% off)
        installmentMonths: [3, 6, 12],
    },
    {
        id: "course-9",
        title: "Prompt Engineering va AI Mastery",
        titleEn: "Prompt Engineering & AI Mastery",
        description: "ChatGPT, Claude, va boshqa AI'lar bilan professional ishlashni o'rganing. Prompt engineering va AI integratsiya.",
        descriptionEn: "Learn to work professionally with ChatGPT, Claude, and other AIs. Prompt engineering and AI integration.",
        category: "AI",
        instructor: "Bobur Alimov",
        totalLessons: 20,
        duration: "26 soat",
        skills: ["Prompt Engineering", "ChatGPT", "AI Integration", "LLMs", "AI Tools"],
        icon: Sparkles,
        isPaid: true,
        price: 1500000, // 1.5M UZS
        discountPrice: 1200000, // 1.2M UZS (20% off)
        installmentMonths: [3, 6],
    },
];

// ============================================
// MOCK LESSONS DATA
// ============================================

export const mockLessons: Lesson[] = [
    // React Fundamentals Course
    { id: "lesson-1-1", courseId: "course-1", title: "Introduction to React", description: "React nima va nima uchun ishlatiladi", duration: 45, videoUrl: "https://example.com/video-1-1", order: 1, type: "video" },
    { id: "lesson-1-2", courseId: "course-1", title: "Setting Up Development Environment", description: "Node.js, npm va create-react-app o'rnatish", duration: 30, videoUrl: "https://example.com/video-1-2", order: 2, type: "video" },
    { id: "lesson-1-3", courseId: "course-1", title: "JSX Basics", description: "JSX sintaksisi va JavaScript bilan farqi", duration: 50, videoUrl: "https://example.com/video-1-3", order: 3, type: "video" },
    { id: "lesson-1-4", courseId: "course-1", title: "Components and Props", description: "Komponentlar yaratish va props orqali ma'lumot uzatish", duration: 60, videoUrl: "https://example.com/video-1-4", order: 4, type: "video" },
    { id: "lesson-1-5", courseId: "course-1", title: "State Management with useState", description: "useState hook bilan state boshqarish", duration: 55, videoUrl: "https://example.com/video-1-5", order: 5, type: "video" },
    { id: "lesson-1-6", courseId: "course-1", title: "Handling Events", description: "Click, input va boshqa hodisalarni boshqarish", duration: 40, videoUrl: "https://example.com/video-1-6", order: 6, type: "video" },
    { id: "lesson-1-7", courseId: "course-1", title: "Conditional Rendering", description: "Shartli ravishda komponentlar ko'rsatish", duration: 35, videoUrl: "https://example.com/video-1-7", order: 7, type: "video" },
    { id: "lesson-1-8", courseId: "course-1", title: "Lists and Keys", description: "Ro'yxatlarni render qilish va key prop", duration: 45, videoUrl: "https://example.com/video-1-8", order: 8, type: "video" },
    { id: "lesson-1-9", courseId: "course-1", title: "Forms in React", description: "Formalar bilan ishlash va input qiymatlari", duration: 50, videoUrl: "https://example.com/video-1-9", order: 9, type: "video" },
    { id: "lesson-1-10", courseId: "course-1", title: "useEffect Hook", description: "Side effects va lifecycle boshqaruvi", duration: 65, videoUrl: "https://example.com/video-1-10", order: 10, type: "video" },
    { id: "lesson-1-11", courseId: "course-1", title: "Fetching Data from APIs", description: "API'lardan ma'lumot olish va ko'rsatish", duration: 55, videoUrl: "https://example.com/video-1-11", order: 11, type: "video" },
    { id: "lesson-1-12", courseId: "course-1", title: "Custom Hooks", description: "O'z hook laringizni yaratish", duration: 50, videoUrl: "https://example.com/video-1-12", order: 12, type: "video" },
    { id: "lesson-1-13", courseId: "course-1", title: "Context API", description: "Global state boshqaruvi Context API bilan", duration: 60, videoUrl: "https://example.com/video-1-13", order: 13, type: "video" },
    { id: "lesson-1-14", courseId: "course-1", title: "React Router", description: "Ko'p sahifali dasturlar va routing", duration: 70, videoUrl: "https://example.com/video-1-14", order: 14, type: "video" },
    { id: "lesson-1-15", courseId: "course-1", title: "Performance Optimization", description: "Memo, useMemo va useCallback", duration: 55, videoUrl: "https://example.com/video-1-15", order: 15, type: "video" },
    { id: "lesson-1-16", courseId: "course-1", title: "Testing React Components", description: "Jest va React Testing Library", duration: 60, videoUrl: "https://example.com/video-1-16", order: 16, type: "video" },
    { id: "lesson-1-17", courseId: "course-1", title: "useReducer Hook", description: "Murakkab state boshqaruvi", duration: 50, videoUrl: "https://example.com/video-1-17", order: 17, type: "video" },
    { id: "lesson-1-18", courseId: "course-1", title: "Error Boundaries", description: "Xatolarni boshqarish va fallback UI", duration: 40, videoUrl: "https://example.com/video-1-18", order: 18, type: "video" },
    { id: "lesson-1-19", courseId: "course-1", title: "Code Splitting", description: "Lazy loading va Suspense", duration: 45, videoUrl: "https://example.com/video-1-19", order: 19, type: "video" },
    { id: "lesson-1-20", courseId: "course-1", title: "React with TypeScript", description: "TypeScript bilan type-safe React", duration: 55, videoUrl: "https://example.com/video-1-20", order: 20, type: "video" },
    { id: "lesson-1-21", courseId: "course-1", title: "State Management Libraries", description: "Redux, Zustand, Jotai taqqoslash", duration: 60, videoUrl: "https://example.com/video-1-21", order: 21, type: "video" },
    { id: "lesson-1-22", courseId: "course-1", title: "Project: Todo App", description: "To'liq funktsional Todo dasturi yaratish", duration: 90, videoUrl: "https://example.com/video-1-22", order: 22, type: "assignment" },
    { id: "lesson-1-23", courseId: "course-1", title: "Project: E-commerce Dashboard", description: "Admin panel interfeysi yaratish", duration: 120, videoUrl: "https://example.com/video-1-23", order: 23, type: "assignment" },
    { id: "lesson-1-24", courseId: "course-1", title: "Final Quiz", description: "Bilimingizni sinab ko'ring", duration: 30, videoUrl: "", order: 24, type: "quiz" },

    // UI/UX Design Course (first 8 lessons)
    { id: "lesson-2-1", courseId: "course-2", title: "Introduction to UI/UX", description: "UI va UX o'rtasidagi farq", duration: 40, videoUrl: "https://example.com/video-2-1", order: 1, type: "video" },
    { id: "lesson-2-2", courseId: "course-2", title: "Design Thinking Process", description: "Muammolarni dizayn orqali yechish", duration: 50, videoUrl: "https://example.com/video-2-2", order: 2, type: "video" },
    { id: "lesson-2-3", courseId: "course-2", title: "User Research Methods", description: "Foydalanuvchilarni o'rganish usullari", duration: 55, videoUrl: "https://example.com/video-2-3", order: 3, type: "video" },
    { id: "lesson-2-4", courseId: "course-2", title: "Personas and User Stories", description: "Persona va foydalanuvchi hikoyalari", duration: 45, videoUrl: "https://example.com/video-2-4", order: 4, type: "video" },
    { id: "lesson-2-5", courseId: "course-2", title: "Information Architecture", description: "Ma'lumot arxitekturasi va site map", duration: 50, videoUrl: "https://example.com/video-2-5", order: 5, type: "video" },
    { id: "lesson-2-6", courseId: "course-2", title: "Wireframing Basics", description: "Low-fidelity va high-fidelity wireframe'lar", duration: 60, videoUrl: "https://example.com/video-2-6", order: 6, type: "video" },
    { id: "lesson-2-7", courseId: "course-2", title: "Figma Fundamentals", description: "Figma interfeysini o'rganish", duration: 70, videoUrl: "https://example.com/video-2-7", order: 7, type: "video" },
    { id: "lesson-2-8", courseId: "course-2", title: "Color Theory", description: "Ranglar nazariyasi va harmoniya", duration: 50, videoUrl: "https://example.com/video-2-8", order: 8, type: "video" },

    // Next.js Course (first 6 lessons)
    { id: "lesson-3-1", courseId: "course-3", title: "Introduction to Next.js 14", description: "Next.js va uning afzalliklari", duration: 40, videoUrl: "https://example.com/video-3-1", order: 1, type: "video" },
    { id: "lesson-3-2", courseId: "course-3", title: "App Router vs Pages Router", description: "Yangi App Router arxitekturasi", duration: 50, videoUrl: "https://example.com/video-3-2", order: 2, type: "video" },
    { id: "lesson-3-3", courseId: "course-3", title: "Server Components", description: "React Server Components tushunchasi", duration: 60, videoUrl: "https://example.com/video-3-3", order: 3, type: "video" },
    { id: "lesson-3-4", courseId: "course-3", title: "Routing and Navigation", description: "File-based routing va Link component", duration: 55, videoUrl: "https://example.com/video-3-4", order: 4, type: "video" },
    { id: "lesson-3-5", courseId: "course-3", title: "Data Fetching Strategies", description: "SSR, SSG, ISR va CSR", duration: 65, videoUrl: "https://example.com/video-3-5", order: 5, type: "video" },
    { id: "lesson-3-6", courseId: "course-3", title: "Dynamic Routes", description: "Dynamic route segments va params", duration: 50, videoUrl: "https://example.com/video-3-6", order: 6, type: "video" },

    // TypeScript Course (ALL 15 lessons - COMPLETED)
    { id: "lesson-4-1", courseId: "course-4", title: "TypeScript Introduction", description: "TypeScript nima va nima uchun", duration: 35, videoUrl: "https://example.com/video-4-1", order: 1, type: "video" },
    { id: "lesson-4-2", courseId: "course-4", title: "Basic Types", description: "string, number, boolean va boshqalar", duration: 40, videoUrl: "https://example.com/video-4-2", order: 2, type: "video" },
    { id: "lesson-4-3", courseId: "course-4", title: "Interfaces", description: "Interface yaratish va ishlatish", duration: 45, videoUrl: "https://example.com/video-4-3", order: 3, type: "video" },
    { id: "lesson-4-4", courseId: "course-4", title: "Type Aliases", description: "Type aliases va interface farqi", duration: 40, videoUrl: "https://example.com/video-4-4", order: 4, type: "video" },
    { id: "lesson-4-5", courseId: "course-4", title: "Union and Intersection Types", description: "Murakkab type'larni birlashtirish", duration: 50, videoUrl: "https://example.com/video-4-5", order: 5, type: "video" },
    { id: "lesson-4-6", courseId: "course-4", title: "Generics", description: "Generic type'lar va reusable kod", duration: 55, videoUrl: "https://example.com/video-4-6", order: 6, type: "video" },
    { id: "lesson-4-7", courseId: "course-4", title: "Enums", description: "Enum type va ishlatish holatlari", duration: 35, videoUrl: "https://example.com/video-4-7", order: 7, type: "video" },
    { id: "lesson-4-8", courseId: "course-4", title: "Type Guards", description: "Runtime type checking", duration: 45, videoUrl: "https://example.com/video-4-8", order: 8, type: "video" },
    { id: "lesson-4-9", courseId: "course-4", title: "Utility Types", description: "Partial, Pick, Omit va boshqalar", duration: 50, videoUrl: "https://example.com/video-4-9", order: 9, type: "video" },
    { id: "lesson-4-10", courseId: "course-4", title: "Classes and Inheritance", description: "OOP in TypeScript", duration: 60, videoUrl: "https://example.com/video-4-10", order: 10, type: "video" },
    { id: "lesson-4-11", courseId: "course-4", title: "Modules and Namespaces", description: "Kod organizatsiyasi", duration: 45, videoUrl: "https://example.com/video-4-11", order: 11, type: "video" },
    { id: "lesson-4-12", courseId: "course-4", title: "Decorators", description: "Experimental decorators", duration: 50, videoUrl: "https://example.com/video-4-12", order: 12, type: "video" },
    { id: "lesson-4-13", courseId: "course-4", title: "TypeScript with React", description: "React komponentlarini type qilish", duration: 55, videoUrl: "https://example.com/video-4-13", order: 13, type: "video" },
    { id: "lesson-4-14", courseId: "course-4", title: "Advanced Patterns", description: "Conditional types, mapped types", duration: 60, videoUrl: "https://example.com/video-4-14", order: 14, type: "video" },
    { id: "lesson-4-15", courseId: "course-4", title: "Final Project", description: "Type-safe API client yaratish", duration: 90, videoUrl: "https://example.com/video-4-15", order: 15, type: "assignment" },
];

// ============================================
// MOCK ACHIEVEMENTS
// ============================================

export const mockAchievements: Achievement[] = [
    {
        id: "ach-1",
        title: "Birinchi Qadam",
        description: "Birinchi darsni tugatdingiz!",
        icon: "🎯",
        unlocked: true,
        unlockedAt: new Date("2024-12-15"),
    },
    {
        id: "ach-2",
        title: "Haftalik Zafarlar",
        description: "7 kun ketma-ket o'rganding",
        icon: "🔥",
        unlocked: true,
        unlockedAt: new Date("2024-12-21"),
    },
    {
        id: "ach-3",
        title: "Kurs Boshlandi",
        description: "Birinchi kursni boshladingiz",
        icon: "📚",
        unlocked: true,
        unlockedAt: new Date("2024-12-10"),
    },
    {
        id: "ach-4",
        title: "TypeScript Master",
        description: "TypeScript kursini tugatdingiz",
        icon: "🏆",
        unlocked: true,
        unlockedAt: new Date("2024-12-25"),
    },
    {
        id: "ach-5",
        title: "Sertifikat Egasi",
        description: "Birinchi sertifikatni oldingiz",
        icon: "📜",
        unlocked: false,
    },
    {
        id: "ach-6",
        title: "Oylik Chempion",
        description: "30 kun ketma-ket o'rganding",
        icon: "👑",
        unlocked: false,
    },
];

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get course by ID
 */
export function getCourseById(courseId: string): Course | undefined {
    return mockCourses.find((course) => course.id === courseId);
}

/**
 * Get lessons for a specific course
 */
export function getLessonsByCourseId(courseId: string): Lesson[] {
    return mockLessons.filter((lesson) => lesson.courseId === courseId);
}

/**
 * Get lesson by ID
 */
export function getLessonById(lessonId: string): Lesson | undefined {
    return mockLessons.find((lesson) => lesson.id === lessonId);
}

/**
 * Check if user completed a lesson
 */
export function isLessonCompleted(lessonId: string): boolean {
    return mockUser.completedLessons.includes(lessonId);
}

/**
 * Get course progress percentage
 */
export function getCourseProgress(courseId: string): number {
    const courseLessons = getLessonsByCourseId(courseId);
    const completedLessons = courseLessons.filter((lesson) =>
        mockUser.completedLessons.includes(lesson.id)
    );
    return Math.round((completedLessons.length / courseLessons.length) * 100);
}

/**
 * Get all skills from completed courses
 */
export function getCompletedSkills(): string[] {
    const completedCourseIds = mockUser.enrolledCourses.filter(
        (courseId) => getCourseProgress(courseId) === 100
    );

    const skills: string[] = [];
    completedCourseIds.forEach((courseId) => {
        const course = getCourseById(courseId);
        if (course) {
            skills.push(...course.skills);
        }
    });

    return Array.from(new Set(skills)); // Remove duplicates
}

/**
 * Get completed courses
 */
export function getCompletedCourses(): Course[] {
    return mockUser.enrolledCourses
        .filter((courseId) => getCourseProgress(courseId) === 100)
        .map((courseId) => getCourseById(courseId))
        .filter((course): course is Course => course !== undefined);
}

/**
 * Get next incomplete lesson for a course
 * Returns the first lesson that is not completed
 */
export function getNextIncompleteLesson(courseId: string, completedLessons: string[]): string | null {
    const courseLessons = getLessonsByCourseId(courseId);
    const nextLesson = courseLessons.find(lesson => !completedLessons.includes(lesson.id));
    return nextLesson ? nextLesson.id : null;
}

