"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    FolderOpen,
    Users,
    ChevronLeft,
    LogOut,
    ExternalLink,
    Tag,
} from "lucide-react";
import { useSidebar } from "@/hooks/useSidebar";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
    { label: "Products", href: "/dashboard/all-products", icon: Package },
    { label: "Categories", href: "/dashboard/categories", icon: FolderOpen },
    { label: "Vouchers", href: "/dashboard/vouchers", icon: Tag },
    { label: "Users", href: "/dashboard/users", icon: Users },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { isOpen, toggle } = useSidebar();
    const { clearAuth, user } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        clearAuth();
        router.push("/login");
    };

    return (
        <motion.aside
            animate={{ width: isOpen ? 260 : 72 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="h-screen sticky top-0 bg-dark text-cream flex flex-col border-r border-cream/5 z-40 overflow-hidden"
        >
            {/* Logo + collapse */}
            <div className="flex items-center justify-between p-5 border-b border-cream/10">
                <AnimatePresence>
                    {isOpen && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="inline-flex flex-col leading-none whitespace-nowrap"
                        >
                            <span className="cursive text-2xl text-gold tracking-wider">La Pizzaia</span>
                            <span className="text-[8px] uppercase tracking-[0.5em] text-gold/40 font-sans font-medium mt-0.5">Pizzeria</span>
                        </motion.span>
                    )}
                </AnimatePresence>
                <button
                    onClick={toggle}
                    className="p-2 hover:bg-cream/10 rounded-lg transition-colors shrink-0"
                >
                    <ChevronLeft
                        className={`w-4 h-4 transition-transform duration-300 ${!isOpen ? "rotate-180" : ""}`}
                    />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 space-y-1 px-3">
                {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                                    ? "bg-gold/10 text-gold"
                                    : "text-cream/60 hover:text-cream hover:bg-cream/5"
                                }`}
                        >
                            <Icon className="w-5 h-5 shrink-0" />
                            <AnimatePresence>
                                {isOpen && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="font-sans text-sm tracking-wide whitespace-nowrap"
                                    >
                                        {label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gold rounded-r-full"
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Back to Site */}
            <div className="px-3 pb-2">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-cream/40 hover:text-gold hover:bg-gold/5 transition-all duration-200"
                >
                    <ExternalLink className="w-5 h-5 shrink-0" />
                    <AnimatePresence>
                        {isOpen && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="font-sans text-sm tracking-wide whitespace-nowrap"
                            >
                                Back to Site
                            </motion.span>
                        )}
                    </AnimatePresence>
                </Link>
            </div>

            {/* User + Logout */}
            <div className="p-4 border-t border-cream/10 space-y-3">
                {isOpen && user && (
                    <div className="px-3 py-2">
                        <p className="font-sans text-sm font-medium truncate">
                            {user.username}
                        </p>
                        <p className="tech-label text-cream/40 truncate">{user.email}</p>
                    </div>
                )}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-cream/60 hover:text-red-400 hover:bg-red-400/10 transition-all"
                >
                    <LogOut className="w-5 h-5 shrink-0" />
                    <AnimatePresence>
                        {isOpen && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="font-sans text-sm tracking-wide whitespace-nowrap"
                            >
                                Logout
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </div>
        </motion.aside>
    );
}
