'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import Link from 'next/link';
import { DEFAULT_SIZES } from '@/types/product.types';
import type { Product } from '@/types';
import QuantityInput from '@/shared/components/ui/QuantityInput';
import AddToCartButton from '@/shared/components/ui/AddToCartButton';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSizeId, setSelectedSizeId] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const currentSize = DEFAULT_SIZES.find((s) => s.id === selectedSizeId)!;
  const unitPrice = Math.round(product.price * currentSize.multiplier);
  const currentPrice = unitPrice * quantity;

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
            {product.image && (
              <Image
                src={product.image}
                alt={product.product_name}
                fill
                unoptimized
                className="object-cover"
              />
            )}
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
                {DEFAULT_SIZES.map((size) => {
                  const isSelected = selectedSizeId === size.id;
                  return (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`relative flex flex-col items-center gap-1 w-24 py-3 rounded-2xl border-2 transition-all overflow-hidden ${
                        isSelected
                          ? 'border-transparent text-charcoal'
                          : 'border-charcoal/10 hover:border-charcoal/40 bg-white text-charcoal'
                      }`}
                    >
                      {/* Animated Active Border */}
                      {isSelected && (
                        <motion.div
                          layoutId="activeSizePill"
                          className="absolute inset-0 rounded-2xl border-2 border-charcoal bg-white/50"
                          initial={false}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      
                      {/* Floating Checkmark in Top Right */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0, x: 10, y: -10 }}
                            animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                            exit={{ scale: 0, opacity: 0, x: 10, y: -10 }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            className="absolute top-2 right-2 bg-charcoal text-cream rounded-full p-0.5"
                          >
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Content */}
                      <span className="relative z-10 font-sans font-semibold text-lg flex items-center gap-1.5">
                        {size.id}
                      </span>
                      <span className="relative z-10 text-xs text-charcoal/60 font-medium">
                        {size.cm}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-charcoal/10">
              <div>
                <p className="tech-label mb-2">Total Price</p>
                <div className="flex items-center gap-6">
                  <span className="font-serif italic text-gold text-4xl tracking-wider">
                    {currentPrice.toLocaleString()}₫
                  </span>
                  <QuantityInput 
                    quantity={quantity} 
                    onQuantityChange={setQuantity} 
                    size="lg" 
                  />
                </div>
              </div>
              <AddToCartButton
                productId={product._id}
                productName={product.product_name}
                price={unitPrice}
                image={product.image ?? undefined}
                sizeId={currentSize.id}
                sizeLabel={currentSize.cm}
                quantity={quantity}
                variant="filled"
                className="px-8 rounded-full h-14"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
