'use client';

import { motion } from 'framer-motion';

interface PageHeroProps {
    label?: string;
    title: string;
    subtitle?: string;
    className?: string;
}

export default function PageHero({ label, title, subtitle, className = '' }: PageHeroProps) {
    return (
        <section className={`pt-36 pb-16 px-6 text-center ${className}`}>
            <div className="max-w-3xl mx-auto space-y-4">
                {label && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="tech-label text-gold"
                    >
                        {label}
                    </motion.p>
                )}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-6xl font-serif"
                >
                    {title}
                </motion.h1>
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="font-sans text-charcoal/60 max-w-xl mx-auto font-light leading-relaxed"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    );
}
