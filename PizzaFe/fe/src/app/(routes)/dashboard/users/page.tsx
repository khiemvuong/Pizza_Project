'use client';

import { UserCircle, Mail, Shield } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { accountService } from '@/services/userService';

export default function UsersPage() {
  const { data: accountsRes, isLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: accountService.getAccountList,
  });

  const accounts = accountsRes?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="tech-label text-gold">Management</p>
          <h1 className="font-serif text-3xl mt-1">Users</h1>
        </div>
        <span className="tech-label text-charcoal/40">{accounts.length} total users</span>
      </div>

      <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-4 animate-pulse">
            {[1, 2, 3].map((i) => <div key={i} className="h-14 bg-charcoal/5 rounded-xl" />)}
          </div>
        ) : (
        <table className="w-full text-left">
          <thead>
            <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50 border-b border-charcoal/5">
              {['User', 'Email', 'Role'].map((h) => (
                <th key={h} className="p-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm font-sans divide-y divide-charcoal/5">
            {accounts.map((user) => (
              <tr key={user._id} className="hover:bg-charcoal/2 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                      <UserCircle className="w-5 h-5 text-charcoal/40" />
                    </div>
                    <span className="font-medium">{user.username}</span>
                  </div>
                </td>
                <td className="p-4 text-charcoal/60">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3 opacity-50" />{user.email}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`flex items-center gap-1.5 w-fit px-3 py-1 rounded-full text-xs font-medium ${
                    user.role === 'Admin' ? 'bg-gold/10 text-gold' : 'bg-charcoal/5 text-charcoal/60'
                  }`}>
                    {user.role === 'Admin' && <Shield className="w-3 h-3" />}
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
}
