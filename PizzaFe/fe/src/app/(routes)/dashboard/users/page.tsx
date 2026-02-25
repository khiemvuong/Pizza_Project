'use client';

import { useState } from 'react';
import { UserCircle, Mail, Shield, ChefHat, Truck, Headset, Store, Crown, Users as UsersIcon } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { accountService } from '@/services/userService';
import customerApiRequest from '@/apiRequests/customer';
import type { CustomerType } from '@/apiRequests/customer';
import Image from 'next/image';

const ROLE_CONFIG: Record<string, { label: string; bg: string; text: string; icon: React.ElementType }> = {
  Admin:           { label: 'Admin',    bg: 'bg-linear-to-r from-amber-500 to-orange-500', text: 'text-white', icon: Crown },
  Manager:         { label: 'Manager',  bg: 'bg-linear-to-r from-violet-500 to-purple-500', text: 'text-white', icon: Shield },
  Sales:           { label: 'Sales',    bg: 'bg-linear-to-r from-blue-500 to-cyan-500', text: 'text-white', icon: Store },
  Kitchen:         { label: 'Kitchen',  bg: 'bg-linear-to-r from-emerald-500 to-green-500', text: 'text-white', icon: ChefHat },
  Delivery:        { label: 'Delivery', bg: 'bg-linear-to-r from-sky-500 to-blue-400', text: 'text-white', icon: Truck },
  CustomerSupport: { label: 'Support',  bg: 'bg-linear-to-r from-pink-500 to-rose-500', text: 'text-white', icon: Headset },
  Customer:        { label: 'Customer', bg: 'bg-charcoal/8', text: 'text-charcoal/70', icon: UserCircle },
};

const getRole = (role: string) => ROLE_CONFIG[role] ?? ROLE_CONFIG['Customer'];

type Tab = 'staff' | 'customers';

export default function UsersPage() {
  const [tab, setTab] = useState<Tab>('staff');

  const { data: accountsRes, isLoading: loadingAccounts } = useQuery({
    queryKey: ['accounts'],
    queryFn: accountService.getAccountList,
  });

  const { data: customersData, isLoading: loadingCustomers } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const res = await customerApiRequest.getAll();
      return res.data as CustomerType[];
    },
  });

  const accounts = accountsRes?.data ?? [];
  const customers = customersData ?? [];

  const staffAccounts = accounts.filter((a) => a.role !== 'Customer');
  const customerAccounts = accounts.filter((a) => a.role === 'Customer');

  const staffCount = staffAccounts.length;
  const customerCount = customers.length || customerAccounts.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="tech-label text-gold">Management</p>
          <h1 className="font-serif text-2xl md:text-3xl mt-1">Users</h1>
        </div>
        <span className="tech-label text-charcoal/40">{accounts.length} total</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-charcoal/5 rounded-xl p-1 w-full sm:w-fit">
        <button
          onClick={() => setTab('staff')}
          className={`flex-1 sm:flex-initial px-4 sm:px-5 py-2 rounded-lg font-sans text-sm tracking-wider transition-all ${
            tab === 'staff' ? 'bg-white text-charcoal shadow-sm font-medium' : 'text-charcoal/50 hover:text-charcoal'
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            <Shield className="w-3.5 h-3.5" />
            Staff ({staffCount})
          </span>
        </button>
        <button
          onClick={() => setTab('customers')}
          className={`flex-1 sm:flex-initial px-4 sm:px-5 py-2 rounded-lg font-sans text-sm tracking-wider transition-all ${
            tab === 'customers' ? 'bg-white text-charcoal shadow-sm font-medium' : 'text-charcoal/50 hover:text-charcoal'
          }`}
        >
          <span className="flex items-center justify-center gap-2">
            <UsersIcon className="w-3.5 h-3.5" />
            Customers ({customerCount})
          </span>
        </button>
      </div>

      {/* Staff Tab */}
      {tab === 'staff' && (
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
          {loadingAccounts ? (
            <div className="p-6 space-y-4 animate-pulse">
              {[1, 2, 3].map((i) => <div key={i} className="h-14 bg-charcoal/5 rounded-xl" />)}
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50 border-b border-charcoal/5">
                      <th className="p-4 font-medium">User</th>
                      <th className="p-4 font-medium">Email</th>
                      <th className="p-4 font-medium">Role</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-sans divide-y divide-charcoal/5">
                    {staffAccounts.map((user) => {
                      const role = getRole(user.role);
                      const RoleIcon = role.icon;
                      return (
                        <tr key={user._id} className="hover:bg-charcoal/2 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                                {user.avatar ? (
                                  <Image 
                                    src={user.avatar} 
                                    alt={user.username || 'Avatar'} 
                                    fill 
                                    unoptimized 
                                    className="object-cover" 
                                  />
                                ) : (
                                  <UserCircle className="w-5 h-5 text-charcoal/40" />
                                )}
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
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${role.bg} ${role.text}`}>
                              <RoleIcon className="w-3 h-3" />
                              {role.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile card list */}
              <div className="md:hidden divide-y divide-charcoal/5">
                {staffAccounts.map((user) => {
                  const role = getRole(user.role);
                  const RoleIcon = role.icon;
                  return (
                    <div key={user._id} className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                            <UserCircle className="w-5 h-5 text-charcoal/40" />
                          </div>
                          <span className="font-medium text-sm">{user.username}</span>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${role.bg} ${role.text}`}>
                          <RoleIcon className="w-2.5 h-2.5" />
                          {role.label}
                        </span>
                      </div>
                      <p className="text-xs text-charcoal/50 pl-12">{user.email}</p>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* Customers Tab */}
      {tab === 'customers' && (
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
          {loadingCustomers && loadingAccounts ? (
            <div className="p-6 space-y-4 animate-pulse">
              {[1, 2, 3].map((i) => <div key={i} className="h-14 bg-charcoal/5 rounded-xl" />)}
            </div>
          ) : customers.length > 0 ? (
            <>
              {/* Desktop */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50 border-b border-charcoal/5">
                      <th className="p-4 font-medium">ID</th>
                      <th className="p-4 font-medium">Name</th>
                      <th className="p-4 font-medium">Email</th>
                      <th className="p-4 font-medium">Points</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-sans divide-y divide-charcoal/5">
                    {customers.map((c) => (
                      <tr key={c._id} className="hover:bg-charcoal/2 transition-colors">
                        <td className="p-4">
                          <span className="font-mono text-xs bg-charcoal/5 px-2 py-1 rounded">{c.customer_id}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                              <UserCircle className="w-5 h-5 text-charcoal/40" />
                            </div>
                            <span className="font-medium">{c.account_id?.username ?? '—'}</span>
                          </div>
                        </td>
                        <td className="p-4 text-charcoal/60">
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3 opacity-50" />{c.account_id?.email ?? '—'}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-serif italic text-gold">{c.loyalty_points.toLocaleString()}</span>
                          <span className="text-xs text-charcoal/40 ml-1">pts</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile */}
              <div className="md:hidden divide-y divide-charcoal/5">
                {customers.map((c) => (
                  <div key={c._id} className="p-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                          <UserCircle className="w-4 h-4 text-charcoal/40" />
                        </div>
                        <span className="font-medium text-sm">{c.account_id?.username ?? '—'}</span>
                      </div>
                      <span className="font-serif italic text-gold text-sm">{c.loyalty_points} pts</span>
                    </div>
                    <p className="text-xs text-charcoal/50 pl-11">{c.account_id?.email ?? '—'}</p>
                  </div>
                ))}
              </div>
            </>
          ) : customerAccounts.length > 0 ? (
            <>
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50 border-b border-charcoal/5">
                      <th className="p-4 font-medium">User</th>
                      <th className="p-4 font-medium">Email</th>
                      <th className="p-4 font-medium">Role</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-sans divide-y divide-charcoal/5">
                    {customerAccounts.map((user) => (
                      <tr key={user._id} className="hover:bg-charcoal/2 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                              <UserCircle className="w-5 h-5 text-charcoal/40" />
                            </div>
                            <span className="font-medium">{user.username}</span>
                          </div>
                        </td>
                        <td className="p-4 text-charcoal/60">{user.email}</td>
                        <td className="p-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-charcoal/10 text-charcoal/60">
                            <UserCircle className="w-3 h-3" /> Customer
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="md:hidden divide-y divide-charcoal/5">
                {customerAccounts.map((user) => (
                  <div key={user._id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-charcoal/5 flex items-center justify-center">
                        <UserCircle className="w-4 h-4 text-charcoal/40" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{user.username}</p>
                        <p className="text-xs text-charcoal/50">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-charcoal/10 text-charcoal/60">Customer</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="p-12 text-center space-y-3">
              <UsersIcon className="w-10 h-10 mx-auto text-charcoal/15" />
              <p className="text-sm font-sans text-charcoal/40">No customers yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
