'use client';

import { useQuery } from '@tanstack/react-query';
import { productService } from '@/services/productService';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AllProductsPage() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="tech-label text-gold">Management</p>
          <h1 className="font-serif text-3xl mt-1">Products</h1>
        </div>
        <button
          onClick={() => toast('Create product modal — connect your API here')}
          className="flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Product
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-pulse">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-48 bg-white rounded-2xl border border-charcoal/5" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl border border-charcoal/5 shadow-sm overflow-hidden group"
            >
              <div className="relative h-40 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.image ?? ''} alt={product.product_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => toast('Edit modal — connect your API')} className="p-2 bg-white rounded-lg shadow hover:bg-gold hover:text-white transition-colors">
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button onClick={() => toast.error('Delete modal — connect your API')} className="p-2 bg-white rounded-lg shadow hover:bg-red-500 hover:text-white transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                {product.status === 'Unavailable' && (
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-sans px-2 py-1 rounded-full">Unavailable</span>
                )}
              </div>
              <div className="p-4 space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-lg leading-tight">{product.product_name}</h3>
                  <span className="font-sans text-sm font-medium shrink-0">{product.price.toLocaleString()}₫</span>
                </div>
                <p className="text-xs font-sans text-charcoal/50 line-clamp-2">{product.description}</p>
                <span className="inline-block mt-2 bg-charcoal/5 text-charcoal/60 text-xs font-sans px-2 py-1 rounded-full">{product.menu_name}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
