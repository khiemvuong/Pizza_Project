'use client';

import { useQuery } from '@tanstack/react-query';
import ProductCard from '@/shared/components/main-components/card/product-card';
import { productService } from '@/services/productService';
import { menuService } from '@/services/productService';

export default function ProductsPage() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });

  const { data: menus = [] } = useQuery({
    queryKey: ['menus'],
    queryFn: menuService.getAll,
  });

  const categories = ['All', ...menus.map((m) => m.menu_name)];

  return (
    <div className="min-h-screen bg-cream pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <p className="tech-label text-gold">Our Menu</p>
          <h1 className="text-6xl font-serif">The Collection</h1>
          <p className="font-sans text-charcoal/60 max-w-xl mx-auto font-light">
            Each pizza is crafted with 72-hour fermented dough and baked in our 450°C wood-fired oven.
          </p>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-5 py-2 rounded-full border border-charcoal/20 font-sans text-sm tracking-widest uppercase hover:bg-charcoal hover:text-cream transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-4 animate-pulse">
                <div className="aspect-square rounded-full bg-charcoal/10" />
                <div className="h-6 bg-charcoal/10 rounded w-2/3" />
                <div className="h-4 bg-charcoal/5 rounded w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {products.filter((p) => p.status === 'Available').map((product, idx) => (
              <ProductCard
                key={product._id}
                id={product._id}
                name={product.product_name}
                description={product.description || ''}
                price={product.price}
                image={product.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800'}
                index={idx}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
