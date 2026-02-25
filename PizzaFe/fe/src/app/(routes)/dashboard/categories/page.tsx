'use client';

import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { menuService } from '@/services/productService';
import toast from 'react-hot-toast';

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['menus'],
    queryFn: menuService.getAll,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="tech-label text-gold">Management</p>
          <h1 className="font-serif text-3xl mt-1">Categories (Menus)</h1>
        </div>
        <button
          onClick={() => toast('Create category modal — connect your API')}
          className="flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Category
        </button>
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
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Description</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm font-sans divide-y divide-charcoal/5">
            {categories.map((cat) => (
              <tr key={cat._id} className="hover:bg-charcoal/2 transition-colors">
                <td className="p-4 font-serif text-lg">{cat.menu_name}</td>
                <td className="p-4 text-charcoal/50 text-sm">{cat.description ?? '—'}</td>
                <td className="p-4">
                  <div className="flex gap-3">
                    <button onClick={() => toast('Edit category modal')} className="p-1.5 hover:text-gold transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => toast.error('Delete category')} className="p-1.5 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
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
