'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '@/shared/components/main-components/card/product-card';
import { productService } from '@/services/productService';
import { menuService } from '@/services/productService';
import PageHero from '@/shared/components/ui/PageHero';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });

  const { data: menus = [] } = useQuery({
    queryKey: ['menus'],
    queryFn: menuService.getAll,
  });

  const categories = ['All', ...menus.map((m) => m.menu_name)];

  const availableProducts = products.filter((p) => p.status === 'Available');
  const filteredProducts =
    activeCategory === 'All'
      ? availableProducts
      : availableProducts.filter((p) => p.menu_name === activeCategory);

  return (
    <div className="min-h-screen bg-cream">
      <PageHero
        label="Our Menu"
        title={<>The <span className="cursive text-gold">Collection</span></>}
        subtitle="Each pizza is crafted with 72-hour fermented dough and baked in our 450°C wood-fired oven. Hand-stretched, never machine-pressed."
      />

      <div className="max-w-7xl mx-auto px-6 pb-24">

        {/* Category pills */}
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full border font-sans text-sm tracking-widest uppercase transition-colors duration-300 ${
                activeCategory === cat
                  ? 'bg-charcoal text-cream border-charcoal'
                  : 'border-charcoal/20 text-charcoal/70 hover:bg-charcoal hover:text-cream'
              }`}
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
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-2xl text-charcoal/40">No pizzas found in this category.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="mt-4 text-gold font-sans text-sm tracking-widest uppercase hover:underline"
            >
              View All →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {filteredProducts.map((product, idx) => (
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
