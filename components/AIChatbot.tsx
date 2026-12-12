"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";

/**
 * AI Study Buddy Component
 * Premium AI chatbot for student questions with lesson context
 */

interface Lesson {
    id: string;
    title: string;
    description: string;
    type: string;
}

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

// Mock AI responses based on keywords and lesson context
const getAIResponse = (question: string, lessonContext?: Lesson): string => {
    const lowerQuestion = question.toLowerCase().trim();

    // Handle Uzbek greetings
    if (lowerQuestion === "salom" || lowerQuestion === "salom!") {
        return "Va aleykum assalom! 👋 Men sizning AI Study Buddy'ingizman. Qanday yordam bera olaman? Dars bo'yicha savollaringiz bo'lsa, bemalol so'rang! 😊";
    }

    if (lowerQuestion === "assalomu alaykum" || lowerQuestion === "assalomu aleykum") {
        return "Va aleykum assalom va rahmatullohi va barokatuh! 🌟 Xush kelibsiz! Men sizga dars va dasturlash bo'yicha yordam berishga tayyorman. Savol bering! 💡";
    }

    // Handle single character or punctuation inputs
    if (lowerQuestion.length === 1 || lowerQuestion === "?" || lowerQuestion === "." || lowerQuestion === "!" || lowerQuestion === "?") {
        return "Iltimos, savol bering? 🤔 Men sizga yordam berishga tayyorman! Misol uchun: \"useState qanday ishlaydi?\" yoki \"React nima?\" kabi savollar bering. 😊";
    }

    // Empty or whitespace only
    if (lowerQuestion.length === 0 || !lowerQuestion.trim()) {
        return "Hech narsa yozmadingiz! 😅 Iltimos savolingizni yozing. Men sizga yordam berishga tayyorman. 💪";
    }

    // If we have lesson context, provide lesson-specific responses
    if (lessonContext) {
        if (lowerQuestion.includes("dars") || lowerQuestion.includes("mavzu") || lowerQuestion.includes("bu")) {
            return `Ushbu dars "${lessonContext.title}" haqida. ${lessonContext.description}. Bu ${lessonContext.type === "video" ? "video dars" : lessonContext.type === "quiz" ? "test" : "amaliy vazifa"}. Agar dars bo'yicha savollaringiz bo'lsa, bemalol so'rang! 📚`;
        }
    }

    if (lowerQuestion.includes("react") || lowerQuestion.includes("hook")) {
        return "React Hooks - bu functional componentlarda state va lifecycle methodlarni ishlatish imkonini beruvchi funksiyalar. Eng ko'p ishlatiladigan hooklar: useState (state boshqarish), useEffect (side effects), useContext (context), useRef (DOM referenslar). Har bir hook o'z vazifasiga ega va componentni optimallashtirishga yordam beradi. Qo'shimcha savol bo'lsa, bemalol so'rang! 😊";
    }

    if (lowerQuestion.includes("usestate")) {
        return "useState - bu React'dagi eng oddiy hook. U componentda state yaratish uchun ishlatiladi. Sintaksis: const [state, setState] = useState(initialValue). Masalan: const [count, setCount] = useState(0). setState funksiyasi state'ni yangilash uchun ishlatiladi. State o'zgarganda component qayta render bo'ladi. 🎯";
    }

    if (lowerQuestion.includes("useeffect")) {
        return "useEffect - bu side effectlarni boshqarish uchun hook. U componentDidMount, componentDidUpdate va componentWillUnmount o'rnini bosadi. useEffect(() => { /* kod */ }, [dependencies]) formatda ishlatiladi. Bo'sh array - faqat mount vaqtida, array ichida qiymatlar - o'sha qiymatlar o'zgarganda ishga tushadi. 🚀";
    }

    if (lowerQuestion.includes("props") || lowerQuestion.includes("prop")) {
        return "Props (properties) - bu parent componentdan child componentga ma'lumot uzatish usuli. Props read-only, ya'ni child component uni o'zgartira olmaydi. Faqat parent component prop qiymatini o'zgartirishi mumkin. Misol: <Child name='Ali' age={25} />. Child componentda props.name va props.age orqali ishlatiladi. 📦";
    }

    if (lowerQuestion.includes("qanday") || lowerQuestion.includes("nima")) {
        return "Ajoyib savol! Men sizga yordam berishga tayyorman. Iltimos, savolingizni aniqroq yozing yoki quyidagi mavzulardan birini tanlang: React Hooks, Components, State Management, Props, Lifecycle Methods. Har qanday savol bo'lsa, men JavaScriptdan tortib React, Node.js va boshqa web texnologiyalarga oid yordam bera olaman! 💡";
    }

    if (lowerQuestion.includes("component")) {
        return "React componentlar - bu UI'ni qayta ishlatish mumkin bo'lgan qismlarga bo'lish usuli. Ikki xil component bor: Functional va Class components. Hozirgi kunda Functional components ko'proq ishlatiladi chunki ular soddaroq va Hooks bilan yaxshi ishlaydi. Component nomini har doim katta harf bilan boshlang! ⚛️";
    }

    if (lowerQuestion.includes("rahmat") || lowerQuestion.includes("tushundim") || lowerQuestion.includes("raxmat")) {
        return "Arzimaydi! Har doim yordam berishdan xursandman! 🎉 Yana savol bo'lsa, bemalol so'rang. O'qishingizda omad tilayman! 💪";
    }

    // Handle common Uzbek phrases
    if (lowerQuestion.includes("yordam") || lowerQuestion.includes("help")) {
        return "Albatta yordam beraman! 😊 Menga dars, dasturlash, React, JavaScript, TypeScript va boshqa ko'p narsalar haqida savol berishingiz mumkin. Qanday mavzu bo'yicha yordam kerak? 🤓";
    }

    // Default response - more contextual
    return `Savolingiz juda qiziq! "${question}" haqida gapirayapmiz. Men sizga bu mavzu bo'yicha yordam berishga tayyorman! 

Iltimos, savolingizni biroz batafsil yozing yoki quyidagi formatda so'rang:

📚 Misol: "useState qanday ishlaydi?"
💡 Misol: "useEffect'da dependency array nima uchun kerak?"
🎯 Misol: "React'da props va state farqi nima?"

Men 24/7 sizga yordam berishga tayyorman! ✨`;
};

interface AIChatbotProps {
    lesson?: Lesson;
}

export function AIChatbot({ lesson }: AIChatbotProps = {}) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "welcome",
            role: "assistant",
            content: lesson
                ? `Salom! 👋 Men sizning AI Study Buddy'ingizman. "${lesson.title}" darsi bo'yicha savollaringizga yordam beraman. Bemalol savol bering!`
                : "Salom! 👋 Men sizning AI Study Buddy'ingizman. Dars bo'yicha savollaringizga yordam beraman. Bemalol savol bering!",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        // Simulate AI thinking
        setTimeout(() => {
            const aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: getAIResponse(input, lesson),
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, aiResponse]);
            setIsLoading(false);
        }, 1500);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Quick question suggestions - contextual to lesson if available
    const quickQuestions = lesson
        ? [
            `"${lesson.title}" nima haqida?`,
            "Asosiy tushunchalar nimalar?",
            "Amaliy misollar bor?",
            "Qanday amaliyot qilsam bo'ladi?",
        ]
        : [
            "useState qanday ishlaydi?",
            "useEffect nima?",
            "Props nima?",
            "Component qanday yaratiladi?",
        ];

    return (
        <div className="flex flex-col h-full">
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-slate-700">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-najot-green-500 to-najot-green-600 flex items-center justify-center shadow-neon-green">
                    <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-light-text-primary dark:text-dark-text-primary">
                        AI Study Buddy
                    </h3>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-najot-green-500 rounded-full animate-pulse"></div>
                        <p className="text-xs text-light-text-muted dark:text-dark-text-muted">
                            Onlayn
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                    {messages.map((message) => (
                        <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : "flex-row"
                                }`}
                        >
                            {/* Avatar */}
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.role === "user"
                                    ? "bg-najot-yellow-500"
                                    : "bg-gradient-to-br from-najot-green-500 to-najot-green-600 shadow-neon-green"
                                    }`}
                            >
                                {message.role === "user" ? (
                                    <User className="w-4 h-4 text-white" />
                                ) : (
                                    <Bot className="w-4 h-4 text-white" />
                                )}
                            </div>

                            {/* Message Bubble */}
                            <div
                                className={`max-w-[80%] ${message.role === "user" ? "items-end" : "items-start"
                                    } flex flex-col gap-1`}
                            >
                                <div
                                    className={`px-4 py-3 rounded-2xl ${message.role === "user"
                                        ? "bg-najot-green-500 text-white rounded-br-none"
                                        : "bg-light-elevated dark:bg-dark-elevated text-light-text-primary dark:text-dark-text-primary rounded-bl-none"
                                        }`}
                                >
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                </div>
                                <span className="text-xs text-light-text-muted dark:text-dark-text-muted px-2">
                                    {message.timestamp.toLocaleTimeString("uz-UZ", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Loading indicator */}
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-3"
                    >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-najot-green-500 to-najot-green-600 flex items-center justify-center shadow-neon-green">
                            <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="px-4 py-3 rounded-2xl rounded-bl-none bg-light-elevated dark:bg-dark-elevated">
                            <div className="flex items-center gap-2">
                                <Loader2 className="w-4 h-4 animate-spin text-najot-green-500" />
                                <span className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                    O'ylayapman...
                                </span>
                            </div>
                        </div>
                    </motion.div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
                <div className="px-4 pb-3">
                    <p className="text-xs text-light-text-muted dark:text-dark-text-muted mb-2">
                        Tez savollar:
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {quickQuestions.map((q, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    setInput(q);
                                    setTimeout(() => handleSend(), 100);
                                }}
                                className="text-xs px-3 py-2 bg-najot-green-500/10 hover:bg-najot-green-500/20 text-najot-green-600 dark:text-najot-green-400 rounded-lg transition-colors border border-najot-green-500/30"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-end gap-2">
                    <div className="flex-1 relative">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Savolingizni yozing..."
                            rows={1}
                            className="w-full px-4 py-3 pr-12 bg-light-elevated dark:bg-dark-surface rounded-xl border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-najot-green-500 resize-none text-light-text-primary dark:text-dark-text-primary placeholder:text-light-text-muted dark:placeholder:text-dark-text-muted"
                            style={{ minHeight: "48px", maxHeight: "120px" }}
                        />
                        <div className="absolute right-3 bottom-3 text-xs text-light-text-muted dark:text-dark-text-muted">
                            Enter
                        </div>
                    </div>
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="w-12 h-12 rounded-xl bg-najot-green-500 hover:bg-najot-green-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-neon-green flex-shrink-0"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 text-white animate-spin" />
                        ) : (
                            <Send className="w-5 h-5 text-white" />
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
