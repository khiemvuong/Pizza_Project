'use client';

import { motion } from 'framer-motion';
import { Users, TrendingUp, DollarSign, Package } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '@/services/orderService';

const STATS = [
  { title: 'Total Revenue', value: '24,500,000₫', icon: DollarSign, trend: '+12%', color: 'emerald' },
  { title: 'Orders Today', value: '145', icon: Package, trend: '+5%', color: 'amber' },
  { title: 'Active Tables', value: '12/20', icon: Users, trend: 'Busy', color: 'blue' },
  { title: 'Avg. Order Value', value: '320,000₫', icon: TrendingUp, trend: '+2%', color: 'emerald' },
];

const STATUS_STYLES: Record<string, string> = {
  Delivered: 'bg-emerald-100 text-emerald-700',
  Processing: 'bg-amber-100 text-amber-700',
  Shipping: 'bg-blue-100 text-blue-700',
  Pending: 'bg-charcoal/10 text-charcoal',
  Cancelled: 'bg-red-100 text-red-700',
  Paid: 'bg-emerald-100 text-emerald-700',
};

export default function DashboardPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => orderService.getAll(),
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="tech-label text-gold">Overview</p>
        <h1 className="font-serif text-2xl md:text-3xl mt-1">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STATS.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-charcoal/5 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-charcoal/5 rounded-xl">
                <stat.icon className="w-5 h-5 text-charcoal" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                stat.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                'bg-blue-50 text-blue-600'
              }`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1">{stat.title}</p>
            <h3 className="font-serif text-2xl">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-charcoal/5 flex items-center justify-between">
          <h2 className="font-serif text-xl">Recent Orders</h2>
          <a href="/dashboard/orders" className="tech-label text-gold hover:underline">View all →</a>
        </div>
        {isLoading ? (
          <div className="p-6 space-y-4 animate-pulse">
            {[1, 2, 3].map((i) => <div key={i} className="h-12 bg-charcoal/5 rounded-xl" />)}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50">
                  {['Order ID', 'Delivery', 'Items', 'Total', 'Status'].map((h) => (
                    <th key={h} className="p-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm font-sans divide-y divide-charcoal/5">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-charcoal/2 transition-colors">
                    <td className="p-4 font-medium">{order._id.slice(-8).toUpperCase()}</td>
                    <td className="p-4 text-charcoal/60">{order.delivery_type}</td>
                    <td className="p-4 text-charcoal/60 truncate max-w-xs">{order.items.length} item(s)</td>
                    <td className="p-4 font-serif italic text-gold">{order.finalPrice.toLocaleString()}₫</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[order.status] ?? ''}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
