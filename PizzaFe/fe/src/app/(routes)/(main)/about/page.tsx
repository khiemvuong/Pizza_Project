"use client";

import { motion } from "framer-motion";

const STORY = [
    {
        year: "2018",
        title: "The Beginning",
        desc: "Born from a passion for authentic Neapolitan pizza, LayerZ started as a tiny kitchen in District 1, Ho Chi Minh City.",
    },
    {
        year: "2020",
        title: "The Oven",
        desc: "We imported a handmade wood-fired oven from Naples, reaching 450°C — the secret behind our 90-second blistered crust.",
    },
    {
        year: "2023",
        title: "The Recognition",
        desc: 'Named "Best Artisan Pizza in Saigon" by Vietnam Food Guide. Our 72-hour fermented dough became legendary.',
    },
    {
        year: "2025",
        title: "The Future",
        desc: "Expanding our craft. New seasonal menus, a rooftop terrace, and a commitment to sourcing only the finest ingredients.",
    },
];

const VALUES = [
    {
        title: "Craftsmanship",
        desc: "Every pizza is hand-stretched, never machine-pressed. Each one is unique.",
    },
    {
        title: "Ingredients",
        desc: "San Marzano tomatoes, Italian 00 flour, and locally sourced produce.",
    },
    {
        title: "Tradition",
        desc: "Neapolitan techniques perfected over generations, adapted for modern palates.",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-cream">
            {/* Hero */}
            <section className="pt-36 pb-20 px-6">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="tech-label text-gold"
                    >
                        Our Story
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-serif"
                    >
                        Crafted with <span className="cursive text-gold">Passion</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="font-sans text-charcoal/60 max-w-2xl mx-auto text-lg font-light leading-relaxed"
                    >
                        LayerZ is more than a pizzeria — it&apos;s a love letter to the art
                        of dough, fire, and flavour. We believe every slice tells a story.
                    </motion.p>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24 bg-dark text-cream">
                <div className="max-w-5xl mx-auto px-6">
                    <p className="tech-label text-gold mb-4">Timeline</p>
                    <h2 className="font-serif text-4xl mb-16">The Journey</h2>
                    <div className="space-y-16">
                        {STORY.map((item, idx) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex gap-8 items-start"
                            >
                                <span className="font-serif text-4xl text-gold shrink-0 w-24">
                                    {item.year}
                                </span>
                                <div className="border-l border-gold/30 pl-8">
                                    <h3 className="font-serif text-2xl mb-2">{item.title}</h3>
                                    <p className="font-sans font-light text-cream/70 max-w-lg">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <p className="tech-label text-gold">Philosophy</p>
                        <h2 className="font-serif text-4xl">What We Stand For</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {VALUES.map((v, idx) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="text-center space-y-4"
                            >
                                <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 flex items-center justify-center">
                                    <span className="font-serif text-2xl text-gold">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="font-serif text-2xl">{v.title}</h3>
                                <p className="font-sans text-charcoal/60 font-light">
                                    {v.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
