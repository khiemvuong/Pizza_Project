'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useCartStore } from '@/store/cartStore';
import { DEFAULT_SIZES } from '@/types/product.types';
import type { Product } from '@/types';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addItem, toggleCart } = useCartStore();
  const [selectedSizeId, setSelectedSizeId] = useState('M');

  const currentSize = DEFAULT_SIZES.find((s) => s.id === selectedSizeId)!;
  const currentPrice = Math.round(product.price * currentSize.multiplier);

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      product_name: product.product_name,
      price: currentPrice,
      quantity: 1,
      image: product.image ?? undefined,
    });
    toast.success(`${product.product_name} added to cart!`);
    toggleCart();
  };

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-charcoal/60 hover:text-charcoal transition-colors mb-12 font-sans text-sm tracking-widest uppercase"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square rounded-full overflow-hidden shadow-2xl border border-charcoal/5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image ?? ''}
              alt={product.product_name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <p className="tech-label text-gold mb-2">{product.menu_name}</p>
              <h1 className="font-serif text-5xl leading-tight">{product.product_name}</h1>
            </div>
            <p className="font-sans text-charcoal/70 font-light leading-relaxed text-lg">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-4">
              <p className="tech-label">Select Size</p>
              <div className="flex gap-4">
                {DEFAULT_SIZES.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`flex flex-col items-center gap-1 w-20 py-3 rounded-2xl border-2 transition-all ${
                      selectedSizeId === size.id
                        ? 'border-charcoal bg-charcoal text-cream'
                        : 'border-charcoal/10 hover:border-charcoal/40'
                    }`}
                  >
                    <span className="font-sans font-semibold">{size.id}</span>
                    <span className="text-xs opacity-70">{size.cm}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-charcoal/10">
              <div>
                <p className="tech-label">Total Price</p>
                <span className="font-serif text-4xl">
                  {currentPrice.toLocaleString()}₫
                </span>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex items-center gap-3 bg-charcoal text-cream px-8 py-4 rounded-full hover:bg-gold transition-colors duration-300"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="font-sans text-sm tracking-widest uppercase">
                  Add to Cart
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
