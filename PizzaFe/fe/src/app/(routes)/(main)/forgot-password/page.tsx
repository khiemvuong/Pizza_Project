"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1500));
        setSent(true);
        setIsLoading(false);
        toast.success("Reset link sent! Check your inbox.");
    };

    return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-32">
            <div className="w-full max-w-md">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="space-y-8"
                >
                    <div className="text-center space-y-2">
                        <Link
                            href="/"
                            className="cursive text-4xl text-charcoal tracking-wider inline-block"
                        >
                            LayerZ
                        </Link>
                        <p className="tech-label text-gold">Account Recovery</p>
                        <h1 className="font-serif text-4xl">Forgot Password</h1>
                    </div>

                    {sent ? (
                        <div className="text-center space-y-4 py-8">
                            <div className="w-16 h-16 mx-auto bg-gold/10 rounded-full flex items-center justify-center">
                                <Mail className="w-7 h-7 text-gold" />
                            </div>
                            <h2 className="font-serif text-2xl">Check Your Email</h2>
                            <p className="font-sans text-sm text-charcoal/60 max-w-xs mx-auto">
                                We&apos;ve sent a password reset link to{" "}
                                <strong>{email}</strong>. Please check your inbox and follow the
                                instructions.
                            </p>
                            <Link
                                href="/login"
                                className="inline-block mt-4 px-6 py-3 bg-charcoal text-cream font-sans text-xs tracking-widest uppercase rounded-xl hover:bg-gold transition-colors"
                            >
                                Back to Sign In
                            </Link>
                        </div>
                    ) : (
                        <>
                            <p className="text-center font-sans text-sm text-charcoal/60">
                                Enter the email associated with your account and we&apos;ll send
                                a reset link.
                            </p>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="tech-label block">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="hello@layerz.com"
                                            required
                                            className="w-full pl-11 pr-4 py-4 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full flex items-center justify-center gap-3 bg-charcoal text-cream py-4 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300 disabled:opacity-60"
                                >
                                    {isLoading ? (
                                        <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <span>Send Reset Link</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="text-center font-sans text-sm text-charcoal/60">
                                Remember your password?{" "}
                                <Link
                                    href="/login"
                                    className="text-gold hover:text-charcoal transition-colors font-medium"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
