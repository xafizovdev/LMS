import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { AdminProvider } from "@/context/AdminContext";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Najot LMS — Zero to Hired | O'quv Boshqaruv Tizimi",
    description:
        "Zamonaviy LMS platformasi: Gamification, Auto-Resume Generator, va Career Roadmap bilan. O'rganing, rivojlaning va ishga tayyor bo'ling — avtomatik ravishda. Najot Ta'lim Hackathon 2025 winning solution.",
    keywords: [
        "LMS",
        "EdTech",
        "Najot Ta'lim",
        "Online Learning",
        "Gamification",
        "Auto Resume Generator",
        "Career Path",
        "TypeScript",
        "Next.js",
    ],
    authors: [{ name: "Najot Ta'lim Team" }],
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
        { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="uz" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans antialiased`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <LanguageProvider>
                        <AdminProvider>
                            <AuthProvider>{children}</AuthProvider>
                        </AdminProvider>
                    </LanguageProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
