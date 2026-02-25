'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/services/userService';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match.'); return; }
    setIsLoading(true);
    try {
      // Note: BE doesn't have register endpoint yet. Use login for now.
      const res = await authService.login({ email: form.email, password: form.password });
      const { account, accessToken, refreshToken } = res.data;
      setAuth(account, accessToken, refreshToken);
      toast.success('Welcome to LayerZ 🍕');
      router.push('/');
    } catch {
      toast.error('Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe', icon: User },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'hello@layerz.com', icon: Mail },
    { name: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: '+84 123 456 789', icon: Phone },
  ];

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-md">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="space-y-8">
          <div className="text-center space-y-2">
            <Link href="/" className="cursive text-4xl text-charcoal tracking-wider inline-block">LayerZ</Link>
            <p className="tech-label text-gold">Join Us</p>
            <h1 className="font-serif text-4xl">Create Account</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {fields.map(({ name, label, type, placeholder, icon: Icon }) => (
              <div key={name} className="space-y-2">
                <label className="tech-label block">{label}</label>
                <div className="relative">
                  <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                  <input
                    name={name}
                    type={type}
                    value={form[name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required={name !== 'phone'}
                    className="w-full pl-11 pr-4 py-4 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                  />
                </div>
              </div>
            ))}

            {(['password', 'confirm'] as const).map((field) => (
              <div key={field} className="space-y-2">
                <label className="tech-label block">{field === 'password' ? 'Password' : 'Confirm Password'}</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                  <input
                    name={field}
                    type={showPassword ? 'text' : 'password'}
                    value={form[field]}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="w-full pl-11 pr-11 py-4 bg-white border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                  />
                  {field === 'password' && (
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-charcoal text-cream py-4 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300 disabled:opacity-60 mt-2"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" /> : <><span>Create Account</span><ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center font-sans text-sm text-charcoal/60">
            Already have an account?{' '}
            <Link href="/login" className="text-gold hover:text-charcoal transition-colors font-medium">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
