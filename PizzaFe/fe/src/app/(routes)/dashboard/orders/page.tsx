'use client';

import { useQuery } from '@tanstack/react-query';
import { orderService } from '@/services/orderService';

const STATUS_STYLES: Record<string, string> = {
  Delivered: 'bg-emerald-100 text-emerald-700',
  Processing: 'bg-amber-100 text-amber-700',
  Shipping: 'bg-blue-100 text-blue-700',
  Pending: 'bg-charcoal/10 text-charcoal',
  Cancelled: 'bg-red-100 text-red-700',
  Paid: 'bg-emerald-100 text-emerald-700',
};

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => orderService.getAll(),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="tech-label text-gold">Management</p>
          <h1 className="font-serif text-3xl mt-1">Orders</h1>
        </div>
        <div className="flex gap-3">
          {['All', 'Pending', 'Processing', 'Shipping', 'Delivered', 'Paid', 'Cancelled'].map((s) => (
            <button key={s} className="px-4 py-1.5 rounded-full border border-charcoal/15 text-xs font-sans tracking-widest uppercase hover:bg-charcoal hover:text-cream transition-colors">
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-6 space-y-4 animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => <div key={i} className="h-14 bg-charcoal/5 rounded-xl" />)}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-charcoal/5 text-xs uppercase tracking-widest text-charcoal/50 border-b border-charcoal/5">
                  {['Order ID', 'Delivery', 'Items', 'Total', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="p-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-sm font-sans divide-y divide-charcoal/5">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-charcoal/2 transition-colors">
                    <td className="p-4 font-medium">{order._id.slice(-8).toUpperCase()}</td>
                    <td className="p-4 text-charcoal/60">{order.delivery_type}</td>
                    <td className="p-4 text-charcoal/60 truncate max-w-50">{order.items.length} item(s)</td>
                    <td className="p-4 font-medium">{order.finalPrice.toLocaleString()}₫</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[order.status] ?? ''}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="text-xs text-gold hover:underline font-sans tracking-widest uppercase">
                        Update
                      </button>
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
