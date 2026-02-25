'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Sidebar from '@/shared/components/dashboard_components/sidebar/sidebar';
import AccessDenied from '@/shared/components/ui/AccessDenied';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [status, setStatus] = useState<'loading' | 'denied' | 'granted'>('loading');

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login');
    } else if (user?.role !== 'Admin') {
      setStatus('denied');
    } else {
      setStatus('granted');
    }
  }, [isAuthenticated, user, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-2 border-cream/10 border-t-gold rounded-full animate-spin mx-auto" />
          <p className="tech-label text-cream/30">Verifying access…</p>
        </div>
      </div>
    );
  }

  if (status === 'denied') {
    return (
      <AccessDenied
        title="Admin Only"
        message="This area is restricted to administrators. If you believe this is an error, please contact your system admin."
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-cream">
      <Sidebar />
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">{children}</main>
    </div>
  );
}