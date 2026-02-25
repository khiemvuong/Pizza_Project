'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import Logo from '@/shared/components/ui/Logo';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/services/userService';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await authService.login({ email, password });
      const { account, accessToken, refreshToken } = res.data;
      setAuth(account, accessToken, refreshToken);
      toast.success(`Welcome back, ${account.username}!`);
      router.push(account.role === 'Admin' ? '/dashboard' : '/');
    } catch {
      toast.error('Invalid email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left Panel — Decorative */}
      <div className="hidden lg:flex lg:w-5/12 bg-dark relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-linear-to-b from-dark/80 via-dark/60 to-dark/90" />
        <div className="relative z-10 text-center px-12 space-y-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <Logo href="/" size="xl" variant="gold" />
            <div className="w-16 h-px bg-gold/30 mx-auto mt-8 mb-6" />
            <p className="font-serif italic text-cream/60 text-xl leading-relaxed max-w-sm mx-auto">
              &ldquo;Where every slice tells a story of passion and tradition.&rdquo;
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-32">
        <div className="w-full max-w-md">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-10">
            {/* Header */}
            <div className="space-y-3">
              <div className="lg:hidden flex justify-center mb-4">
                <Logo href="/" size="lg" />
              </div>
              <h1 className="font-serif text-5xl">Welcome <span className="cursive text-gold italic">back</span></h1>
              <p className="font-sans text-charcoal/50 font-light">
                Sign in to your account to continue your order.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="tech-label block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@lapizzaia.com"
                    required
                    className="w-full pl-11 pr-4 py-4 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="tech-label block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-11 pr-11 py-4 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <Link href="/forgot-password" className="tech-label text-gold hover:text-charcoal transition-colors">
                  Forgot Password?
                </Link>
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
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-charcoal/10" /></div>
              <div className="relative flex justify-center"><span className="bg-cream px-4 text-xs uppercase tracking-widest text-charcoal/30 font-sans">or</span></div>
            </div>

            <p className="text-center font-sans text-sm text-charcoal/60">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-gold hover:text-charcoal transition-colors font-medium">
                Create one
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
