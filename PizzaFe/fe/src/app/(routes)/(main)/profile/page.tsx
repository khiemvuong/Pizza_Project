"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Lock, Camera } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { accountService } from "@/services/userService";
import toast from "react-hot-toast";
import Image from "next/image";

export default function ProfilePage() {
    const { user, setAuth, accessToken, refreshToken } = useAuthStore();
    const [name, setName] = useState(user?.username ?? "");
    const [isLoading, setIsLoading] = useState(false);

    // Change password state
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isChangingPw, setIsChangingPw] = useState(false);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !accessToken || !refreshToken) return;
        setIsLoading(true);
        try {
            const res = await accountService.updateMe({ name });
            const updated = res?.data ?? res;
            setAuth(
                { ...user, username: (updated as { name?: string }).name ?? name },
                accessToken,
                refreshToken,
            );
            toast.success("Profile updated!");
        } catch {
            toast.error("Failed to update profile.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }
        setIsChangingPw(true);
        try {
            await accountService.changePassword({
                oldPassword,
                password: newPassword,
                confirmPassword,
            });
            toast.success("Password changed!");
            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch {
            toast.error("Failed to change password.");
        } finally {
            setIsChangingPw(false);
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-cream flex items-center justify-center pt-24">
                <p className="font-serif text-2xl text-charcoal/50">
                    Please sign in to view your profile.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream pt-32 pb-24">
            <div className="max-w-2xl mx-auto px-6">
                <div className="mb-12">
                    <p className="tech-label text-gold">Account</p>
                    <h1 className="font-serif text-4xl mt-1">Your Profile</h1>
                </div>

                {/* Avatar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-6 mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-charcoal/10 flex items-center justify-center relative group">
                        {user.avatar ? (
                            <Image
                                src={user.avatar}
                                alt={user.username}
                                fill
                                unoptimized
                                className="object-cover rounded-full"
                            />
                        ) : (
                            <User className="w-8 h-8 text-charcoal/40" />
                        )}
                        <div className="absolute inset-0 rounded-full bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                            <Camera className="w-5 h-5 text-cream" />
                        </div>
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl">{user.username}</h2>
                        <p className="tech-label text-charcoal/50">{user.role}</p>
                    </div>
                </motion.div>

                {/* Update Profile */}
                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    onSubmit={handleUpdateProfile}
                    className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-8 space-y-5 mb-8"
                >
                    <h3 className="font-serif text-xl">Personal Information</h3>

                    <div className="space-y-2">
                        <label className="tech-label block">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full pl-11 pr-4 py-4 bg-cream border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="tech-label block">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                            <input
                                type="email"
                                value={user.email}
                                disabled
                                className="w-full pl-11 pr-4 py-4 bg-charcoal/5 border border-charcoal/10 rounded-xl font-sans text-sm text-charcoal/50 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="px-8 py-3 bg-charcoal text-cream font-sans text-xs tracking-widest uppercase rounded-xl hover:bg-gold transition-colors disabled:opacity-60"
                    >
                        {isLoading ? "Saving..." : "Update Profile"}
                    </button>
                </motion.form>

                {/* Change Password */}
                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleChangePassword}
                    className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-8 space-y-5"
                >
                    <h3 className="font-serif text-xl">Change Password</h3>

                    {[
                        {
                            label: "Current Password",
                            value: oldPassword,
                            setter: setOldPassword,
                        },
                        {
                            label: "New Password",
                            value: newPassword,
                            setter: setNewPassword,
                        },
                        {
                            label: "Confirm New Password",
                            value: confirmPassword,
                            setter: setConfirmPassword,
                        },
                    ].map(({ label, value, setter }) => (
                        <div key={label} className="space-y-2">
                            <label className="tech-label block">{label}</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                                <input
                                    type="password"
                                    value={value}
                                    onChange={(e) => setter(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                    className="w-full pl-11 pr-4 py-4 bg-cream border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                                />
                            </div>
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={isChangingPw}
                        className="px-8 py-3 bg-charcoal text-cream font-sans text-xs tracking-widest uppercase rounded-xl hover:bg-gold transition-colors disabled:opacity-60"
                    >
                        {isChangingPw ? "Changing..." : "Change Password"}
                    </button>
                </motion.form>
            </div>
        </div>
    );
}
