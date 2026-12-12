"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface AdminContextType {
    isAdmin: boolean;
    login: (email: string, password: string) => boolean;
    logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_CREDENTIALS = {
    email: "admin@gmail.com",
    password: "admin",
};

export function AdminProvider({ children }: { children: React.ReactNode }) {
    const [isAdmin, setIsAdmin] = useState(false);

    // Check if admin is logged in on mount
    useEffect(() => {
        const adminLoggedIn = localStorage.getItem("adminLoggedIn") === "true";
        setIsAdmin(adminLoggedIn);
    }, []);

    const login = (email: string, password: string): boolean => {
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            setIsAdmin(true);
            localStorage.setItem("adminLoggedIn", "true");
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAdmin(false);
        localStorage.removeItem("adminLoggedIn");
    };

    return (
        <AdminContext.Provider value={{ isAdmin, login, logout }}>
            {children}
        </AdminContext.Provider>
    );
}

export function useAdmin() {
    const context = useContext(AdminContext);
    if (context === undefined) {
        throw new Error("useAdmin must be used within an AdminProvider");
    }
    return context;
}
