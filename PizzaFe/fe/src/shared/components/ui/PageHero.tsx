'use client';

import { motion } from 'framer-motion';

interface PageHeroProps {
    label?: string;
    title: React.ReactNode;
    subtitle?: string;
    className?: string;
}

export default function PageHero({ label, title, subtitle, className = '' }: PageHeroProps) {
    return (
        <section className={`pt-36 pb-20 px-6 ${className}`}>
            <div className="max-w-4xl mx-auto text-center space-y-6">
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
                    className="text-5xl md:text-7xl font-serif"
                >
                    {title}
                </motion.h1>
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="font-sans text-charcoal/60 max-w-2xl mx-auto text-lg font-light leading-relaxed"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    );
}
