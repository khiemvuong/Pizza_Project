import { useAuthStore } from '@/store';

export function useUser() {
  const { user, isAuthenticated, accessToken } = useAuthStore();
  const isAdmin = user?.role === 'Admin';

  return { user, isAuthenticated, accessToken, isAdmin };
}
