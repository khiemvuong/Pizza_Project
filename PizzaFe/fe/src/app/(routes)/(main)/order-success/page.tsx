"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function OrderSuccessPage() {
    return (
        <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-32">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-md space-y-8"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    className="w-20 h-20 mx-auto bg-emerald-100 rounded-full flex items-center justify-center"
                >
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                </motion.div>

                <div className="space-y-3">
                    <p className="cursive text-gold text-3xl">Thank You!</p>
                    <h1 className="font-serif text-4xl md:text-5xl">Order Confirmed</h1>
                    <p className="font-sans text-charcoal/60 text-sm leading-relaxed max-w-sm mx-auto">
                        Your order has been placed successfully. We&apos;re preparing your
                        artisanal pizza with love and care.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-charcoal/5 p-6 space-y-3 shadow-sm">
                    <p className="tech-label text-gold">Estimated Delivery</p>
                    <p className="font-serif text-2xl">30 — 45 minutes</p>
                    <p className="font-sans text-xs text-charcoal/50">
                        You can track your order status in real time.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                    <Link
                        href="/track-order"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-charcoal text-cream font-sans text-xs tracking-widest uppercase rounded-xl hover:bg-gold transition-colors"
                    >
                        Track Order
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                        href="/products"
                        className="flex items-center justify-center gap-2 px-6 py-3 border border-charcoal/20 text-charcoal font-sans text-xs tracking-widest uppercase rounded-xl hover:bg-charcoal hover:text-cream transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
