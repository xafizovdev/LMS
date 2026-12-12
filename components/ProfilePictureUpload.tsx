"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Camera, User } from "lucide-react";
import { motion } from "framer-motion";

/**
 * ProfilePictureUpload Component
 * Allows users to view and upload profile pictures
 */
export function ProfilePictureUpload() {
    const { user, updateProfile } = useAuth();
    const [isHovered, setIsHovered] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Create a local URL for the uploaded image
            const imageUrl = URL.createObjectURL(file);
            // Update the user profile with the new avatar
            updateProfile({ avatar: imageUrl });
        }
    };

    return (
        <div className="relative w-32 h-32 mx-auto mb-6">
            <motion.div
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-najot-green-500 shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Avatar Image or Default */}
                {user?.avatar ? (
                    <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-najot-green-400 to-najot-green-600 flex items-center justify-center">
                        <User className="w-16 h-16 text-white" />
                    </div>
                )}

                {/* Hover Overlay */}
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer"
                    >
                        <Camera className="w-8 h-8 text-white" />
                    </motion.div>
                )}

                {/* File Input */}
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    title="Upload profile picture"
                />
            </motion.div>

            {/* Upload Button Badge */}
            <div className="absolute bottom-0 right-0 w-10 h-10 bg-najot-green-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-najot-green-600 transition-colors">
                <Camera className="w-5 h-5 text-white" />
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    title="Upload profile picture"
                />
            </div>
        </div>
    );
}
