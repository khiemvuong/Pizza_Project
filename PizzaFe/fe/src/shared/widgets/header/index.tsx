"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, User, Menu, X, LogOut } from "lucide-react";
import { NAV_LINKS } from "@/configs/constants";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";

export default function Header() {
    const pathname = usePathname();
    const { isAuthenticated, user, clearAuth } = useAuthStore();
    const { items, toggleCart } = useCartStore();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handler, { passive: true });
        return () => window.removeEventListener("scroll", handler);
    }, []);

    const closeMobile = () => setMobileOpen(false);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-cream/90 backdrop-blur-md shadow-sm border-b border-charcoal/5"
                    : "bg-transparent"
                }`}
        >
            <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link
                    href="/"
                    className="cursive text-3xl tracking-wider text-charcoal hover:text-gold transition-colors"
                >
                    LayerZ
                </Link>

                {/* Desktop nav */}
                <ul className="hidden md:flex items-center gap-10">
                    {NAV_LINKS.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <li key={link.href} className="relative">
                                <Link
                                    href={link.href}
                                    className={`font-sans text-xs tracking-[0.2em] uppercase transition-colors ${active
                                            ? "text-gold"
                                            : "text-charcoal/70 hover:text-charcoal"
                                        }`}
                                >
                                    {link.label}
                                    {active && (
                                        <motion.span
                                            layoutId="header-active"
                                            className="absolute -bottom-1 left-0 right-0 h-px bg-gold"
                                        />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    {/* Cart */}
                    <button
                        onClick={toggleCart}
                        className="relative p-2 text-charcoal/70 hover:text-gold transition-colors"
                        aria-label="Open cart"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {totalItems > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-dark text-[10px] font-bold flex items-center justify-center rounded-full">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    {/* Auth */}
                    {isAuthenticated ? (
                        <div className="hidden md:flex items-center gap-3">
                            <Link
                                href="/profile"
                                className="flex items-center gap-2 text-charcoal/70 hover:text-charcoal transition-colors"
                            >
                                <User className="w-4 h-4" />
                                <span className="font-sans text-xs tracking-widest uppercase">
                                    {user?.username}
                                </span>
                            </Link>
                            {user?.role === "Admin" && (
                                <Link
                                    href="/dashboard"
                                    className="font-sans text-xs tracking-widest uppercase text-gold hover:text-charcoal transition-colors"
                                >
                                    Dashboard
                                </Link>
                            )}
                            <button
                                onClick={clearAuth}
                                className="p-2 text-charcoal/40 hover:text-red-600 transition-colors"
                                aria-label="Sign out"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="hidden md:inline-block font-sans text-xs tracking-widest uppercase text-charcoal/70 hover:text-gold transition-colors"
                        >
                            Sign In
                        </Link>
                    )}

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen((p) => !p)}
                        className="md:hidden p-2 text-charcoal"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? (
                            <X className="w-5 h-5" />
                        ) : (
                            <Menu className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden bg-cream border-b border-charcoal/5 overflow-hidden"
                    >
                        <div className="px-6 py-6 space-y-4">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={closeMobile}
                                    className={`block font-sans text-sm tracking-widest uppercase ${pathname === link.href ? "text-gold" : "text-charcoal/70"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <hr className="border-charcoal/10" />
                            {isAuthenticated ? (
                                <>
                                    <Link
                                        href="/profile"
                                        onClick={closeMobile}
                                        className="block text-sm font-sans tracking-widest uppercase text-charcoal/70"
                                    >
                                        Profile
                                    </Link>
                                    {user?.role === "Admin" && (
                                        <Link
                                            href="/dashboard"
                                            onClick={closeMobile}
                                            className="block text-sm font-sans tracking-widest uppercase text-gold"
                                        >
                                            Dashboard
                                        </Link>
                                    )}
                                    <button
                                        onClick={clearAuth}
                                        className="text-sm font-sans tracking-widest uppercase text-red-500"
                                    >
                                        Sign Out
                                    </button>
                                </>
                            ) : (
                                <Link
                                    href="/login"
                                    onClick={closeMobile}
                                    className="block text-sm font-sans tracking-widest uppercase text-charcoal/70"
                                >
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
