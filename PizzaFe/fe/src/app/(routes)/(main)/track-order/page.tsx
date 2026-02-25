"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Package,
    Truck,
    CheckCircle,
    Clock,
    XCircle,
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { orderService } from "@/services/orderService";
import type { Order } from "@/types/order.types";
import toast from "react-hot-toast";

const STATUS_CONFIG: Record<
    string,
    { icon: React.ElementType; color: string; label: string }
> = {
    Pending: {
        icon: Clock,
        color: "text-charcoal/60 bg-charcoal/10",
        label: "Pending",
    },
    Processing: {
        icon: Package,
        color: "text-amber-700 bg-amber-100",
        label: "Preparing",
    },
    Shipping: {
        icon: Truck,
        color: "text-blue-700 bg-blue-100",
        label: "On the way",
    },
    Delivered: {
        icon: CheckCircle,
        color: "text-emerald-700 bg-emerald-100",
        label: "Delivered",
    },
    Paid: {
        icon: CheckCircle,
        color: "text-emerald-700 bg-emerald-100",
        label: "Paid",
    },
    Cancelled: {
        icon: XCircle,
        color: "text-red-700 bg-red-100",
        label: "Cancelled",
    },
};

export default function TrackOrderPage() {
    const { user } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async () => {
        if (!user) {
            toast.error("Please sign in to track your orders.");
            return;
        }
        setIsLoading(true);
        try {
            const data = await orderService.getAll({ customer_id: user._id });
            setOrders(data);
            setSearched(true);
        } catch {
            toast.error("Failed to load orders.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-cream pt-36 pb-24">
            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-16 space-y-4">
                    <p className="tech-label text-gold">Order Status</p>
                    <h1 className="text-5xl font-serif">Track Your Order</h1>
                    <p className="font-sans text-charcoal/60 max-w-md mx-auto font-light">
                        Check the real-time status of your orders.
                    </p>
                </div>

                <div className="flex justify-center mb-12">
                    <button
                        onClick={handleSearch}
                        disabled={isLoading}
                        className="flex items-center gap-3 px-8 py-4 bg-charcoal text-cream font-sans text-xs tracking-widest uppercase rounded-xl hover:bg-gold transition-colors disabled:opacity-60"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                        ) : (
                            <>
                                <Search className="w-4 h-4" />
                                Load My Orders
                            </>
                        )}
                    </button>
                </div>

                {searched && orders.length === 0 && (
                    <p className="text-center font-sans text-charcoal/50">
                        No orders found.
                    </p>
                )}

                <div className="space-y-6">
                    {orders.map((order, idx) => {
                        const cfg = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.Pending;
                        const Icon = cfg.icon;
                        return (
                            <motion.div
                                key={order._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="tech-label text-charcoal/40">
                                            Order #{order._id.slice(-8).toUpperCase()}
                                        </p>
                                        <p className="font-serif text-lg mt-1">
                                            {order.items.length} item
                                            {order.items.length !== 1 ? "s" : ""} —{" "}
                                            {order.finalPrice.toLocaleString()}₫
                                        </p>
                                    </div>
                                    <span
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium ${cfg.color}`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {cfg.label}
                                    </span>
                                </div>
                                <div className="flex gap-4 text-xs font-sans text-charcoal/50">
                                    <span>{order.delivery_type}</span>
                                    {order.address && <span>· {order.address}</span>}
                                    <span>
                                        · {new Date(order.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
