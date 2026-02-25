"use client";

import { motion } from "framer-motion";
import { Shield, Truck, CreditCard, RefreshCcw } from "lucide-react";

const POLICIES = [
    {
        icon: Truck,
        title: "Delivery Policy",
        items: [
            "Free delivery for orders above 300,000₫ within District 1.",
            "Standard delivery fee: 25,000₫ for orders within Ho Chi Minh City.",
            "Estimated delivery time: 30–45 minutes.",
            "We do not deliver outside Ho Chi Minh City at this time.",
        ],
    },
    {
        icon: RefreshCcw,
        title: "Return & Refund",
        items: [
            "If your order arrives damaged or incorrect, contact us within 30 minutes for a replacement or full refund.",
            "Refunds are processed within 3–5 business days to your original payment method.",
            "We cannot accept returns on consumed items.",
        ],
    },
    {
        icon: CreditCard,
        title: "Payment",
        items: [
            "We accept Cash on Delivery, MoMo, and VNPay.",
            "All online payments are processed securely.",
            "Prices include VAT unless otherwise stated.",
        ],
    },
    {
        icon: Shield,
        title: "Privacy",
        items: [
            "We collect only the information needed to process your orders.",
            "Your data is never shared with third parties for marketing.",
            "You can request deletion of your account and data at any time by contacting support.",
        ],
    },
];

export default function PolicyPage() {
    return (
        <div className="min-h-screen bg-cream pt-36 pb-24">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-20 space-y-4">
                    <p className="tech-label text-gold">Legal</p>
                    <h1 className="text-5xl font-serif">Our Policies</h1>
                    <p className="font-sans text-charcoal/60 max-w-xl mx-auto font-light">
                        Transparency is at the core of everything we do.
                    </p>
                </div>

                <div className="space-y-12">
                    {POLICIES.map((section, idx) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-8"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-gold/10 rounded-xl">
                                    <section.icon className="w-5 h-5 text-gold" />
                                </div>
                                <h2 className="font-serif text-2xl">{section.title}</h2>
                            </div>
                            <ul className="space-y-3">
                                {section.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 font-sans text-sm text-charcoal/70 font-light leading-relaxed"
                                    >
                                        <span className="w-1.5 h-1.5 bg-gold rounded-full mt-2 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
