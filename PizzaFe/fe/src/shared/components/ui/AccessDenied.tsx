'use client';

import { motion } from 'framer-motion';
import { ShieldX } from 'lucide-react';
import Link from 'next/link';

interface AccessDeniedProps {
  title?: string;
  message?: string;
  redirectHref?: string;
  redirectLabel?: string;
}

export default function AccessDenied({
  title = 'Access Denied',
  message = 'You don\'t have permission to view this page. Please sign in with an Admin account.',
  redirectHref = '/login',
  redirectLabel = 'Sign In',
}: AccessDeniedProps) {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-center space-y-8 max-w-md"
      >
        {/* Icon */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-24 h-24 mx-auto rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center"
        >
          <ShieldX className="w-10 h-10 text-red-400" />
        </motion.div>

        {/* Text */}
        <div className="space-y-3">
          <h1 className="font-serif text-4xl text-cream">{title}</h1>
          <p className="font-sans text-cream/50 font-light leading-relaxed">
            {message}
          </p>
        </div>

        {/* Divider */}
        <div className="w-16 h-px bg-gold/30 mx-auto" />

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={redirectHref}
            className="px-8 py-3 bg-gold text-dark font-sans text-sm tracking-widest uppercase rounded-xl hover:bg-gold/90 transition-colors"
          >
            {redirectLabel}
          </Link>
          <Link
            href="/"
            className="px-8 py-3 border border-cream/20 text-cream font-sans text-sm tracking-widest uppercase rounded-xl hover:bg-cream/10 transition-colors"
          >
            Back to Home
          </Link>
        </div>

        {/* Decorative */}
        <p className="tech-label text-cream/20">La Pizzaia — Admin Panel</p>
      </motion.div>
    </div>
  );
}
