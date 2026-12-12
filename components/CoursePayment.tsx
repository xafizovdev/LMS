"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, Calendar, DollarSign, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { mockCourses } from "@/lib/mockData";

interface CoursePaymentProps {
    courseId: string;
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

type PaymentMethod = "full" | "installment";

export function CoursePayment({ courseId, isOpen, onClose, onSuccess }: CoursePaymentProps) {
    const { purchaseCourse } = useAuth();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("full");
    const [installmentMonths, setInstallmentMonths] = useState(3);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const course = mockCourses.find(c => c.id === courseId);

    useEffect(() => {
        if (!isOpen) {
            // Reset state when modal closes
            setPaymentMethod("full");
            setInstallmentMonths(3);
            setPaymentSuccess(false);
            setIsProcessing(false);
        }
    }, [isOpen]);

    if (!course) return null;

    const price = course.discountPrice || course.price || 0;
    const monthlyPayment = price / installmentMonths;

    const handlePayment = async () => {
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Purchase the course
        purchaseCourse(courseId);

        setIsProcessing(false);
        setPaymentSuccess(true);

        // Auto-close and trigger success after showing success message
        setTimeout(() => {
            onSuccess();
            onClose();
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-lg glass-card p-6 md:p-8 max-h-[90vh] overflow-y-auto"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            <X className="w-5 h-5 text-light-text-muted dark:text-dark-text-muted" />
                        </button>

                        {paymentSuccess ? (
                            // Success State
                            <div className="text-center py-8">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", duration: 0.5 }}
                                    className="w-20 h-20 rounded-full bg-najot-green-500/10 flex items-center justify-center mx-auto mb-4"
                                >
                                    <CheckCircle2 className="w-12 h-12 text-najot-green-500" />
                                </motion.div>
                                <h3 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                    To'lov Muvaffaqiyatli!
                                </h3>
                                <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                    Kurs muvaffaqiyatli sotib olindi. Endi darslarni boshlashingiz mumkin.
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Header */}
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary mb-2">
                                        Kursni Sotib Olish
                                    </h2>
                                    <p className="text-light-text-secondary dark:text-dark-text-secondary">
                                        {course.title}
                                    </p>
                                </div>

                                {/* Price Display */}
                                <div className="glass-card p-4 mb-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-light-text-muted dark:text-dark-text-muted">Kurs narxi:</span>
                                        {course.discountPrice && course.price && (
                                            <span className="text-sm line-through text-light-text-muted">
                                                {(course.price / 1000000).toFixed(1)}M UZS
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary">
                                            Jami:
                                        </span>
                                        <span className="text-2xl font-bold text-najot-green-500">
                                            {(price / 1000000).toFixed(1)}M UZS
                                        </span>
                                    </div>
                                </div>

                                {/* Payment Method Selection */}
                                <div className="space-y-3 mb-6">
                                    <label className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">
                                        To'lov usulini tanlang:
                                    </label>

                                    {/* Full Payment */}
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setPaymentMethod("full")}
                                        className={`w-full p-4 rounded-xl border-2 transition-all ${paymentMethod === "full"
                                                ? "border-najot-green-500 bg-najot-green-500/10"
                                                : "border-slate-200 dark:border-slate-700 hover:border-najot-green-500/50"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "full"
                                                    ? "border-najot-green-500 bg-najot-green-500"
                                                    : "border-slate-300 dark:border-slate-600"
                                                }`}>
                                                {paymentMethod === "full" && (
                                                    <div className="w-2 h-2 rounded-full bg-white" />
                                                )}
                                            </div>
                                            <div className="flex-grow text-left">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <CreditCard className="w-4 h-4 text-najot-green-500" />
                                                    <span className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                                        To'liq to'lov
                                                    </span>
                                                </div>
                                                <p className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                                    Bir martalik to'lov
                                                </p>
                                            </div>
                                            <span className="font-bold text-najot-green-500">
                                                {(price / 1000000).toFixed(1)}M
                                            </span>
                                        </div>
                                    </motion.button>

                                    {/* Installment Payment */}
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setPaymentMethod("installment")}
                                        className={`w-full p-4 rounded-xl border-2 transition-all ${paymentMethod === "installment"
                                                ? "border-najot-green-500 bg-najot-green-500/10"
                                                : "border-slate-200 dark:border-slate-700 hover:border-najot-green-500/50"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "installment"
                                                    ? "border-najot-green-500 bg-najot-green-500"
                                                    : "border-slate-300 dark:border-slate-600"
                                                }`}>
                                                {paymentMethod === "installment" && (
                                                    <div className="w-2 h-2 rounded-full bg-white" />
                                                )}
                                            </div>
                                            <div className="flex-grow text-left">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <Calendar className="w-4 h-4 text-najot-green-500" />
                                                    <span className="font-semibold text-light-text-primary dark:text-dark-text-primary">
                                                        Bo'lib-bo'lib to'lash
                                                    </span>
                                                </div>
                                                <p className="text-sm text-light-text-muted dark:text-dark-text-muted">
                                                    Oyiga {(monthlyPayment / 1000000).toFixed(1)}M dan
                                                </p>
                                            </div>
                                        </div>
                                    </motion.button>
                                </div>

                                {/* Installment Options */}
                                <AnimatePresence>
                                    {paymentMethod === "installment" && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="mb-6"
                                        >
                                            <label className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary mb-3 block">
                                                Oylar sonini tanlang:
                                            </label>
                                            <div className="grid grid-cols-3 gap-3">
                                                {[3, 6, 12].map(months => (
                                                    <motion.button
                                                        key={months}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => setInstallmentMonths(months)}
                                                        className={`p-3 rounded-lg border-2 transition-all ${installmentMonths === months
                                                                ? "border-najot-green-500 bg-najot-green-500/10"
                                                                : "border-slate-200 dark:border-slate-700 hover:border-najot-green-500/50"
                                                            }`}
                                                    >
                                                        <div className="text-center">
                                                            <div className="text-lg font-bold text-light-text-primary dark:text-dark-text-primary">
                                                                {months} oy
                                                            </div>
                                                            <div className="text-xs text-light-text-muted dark:text-dark-text-muted">
                                                                {(price / months / 1000000).toFixed(1)}M/oy
                                                            </div>
                                                        </div>
                                                    </motion.button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Payment Summary */}
                                <div className="glass-card p-4 mb-6 bg-najot-green-500/5 border border-najot-green-500/20">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-najot-green-500 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                                            {paymentMethod === "full" ? (
                                                <p>
                                                    Siz <span className="font-bold text-najot-green-500">{(price / 1000000).toFixed(1)}M UZS</span> to'liq to'lovni amalga oshirasiz.
                                                </p>
                                            ) : (
                                                <p>
                                                    Siz <span className="font-bold text-najot-green-500">{installmentMonths} oy</span> davomida har oyda <span className="font-bold text-najot-green-500">{(monthlyPayment / 1000000).toFixed(1)}M UZS</span> to'laysiz.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Button */}
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handlePayment}
                                    disabled={isProcessing}
                                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isProcessing ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Jarayon...
                                        </>
                                    ) : (
                                        <>
                                            <DollarSign className="w-5 h-5" />
                                            To'lovni amalga oshirish
                                        </>
                                    )}
                                </motion.button>
                            </>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
