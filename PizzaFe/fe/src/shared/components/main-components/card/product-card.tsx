'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { DEFAULT_SIZES } from '@/types/product.types';
import AddToCartButton from '@/shared/components/ui/AddToCartButton';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  index?: number;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
  index = 0,
}: ProductCardProps) {
  const [selectedSizeId, setSelectedSizeId] = useState('M');

  const currentSize = DEFAULT_SIZES.find((s) => s.id === selectedSizeId)!;
  const currentPrice = Math.round(price * currentSize.multiplier);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group flex flex-col"
    >
      {/* Image */}
      <Link href={`/product/${id}`} className="block relative aspect-square overflow-hidden rounded-full mb-8 border border-charcoal/5 shadow-xl">
        {image && (
          <Image
            src={image}
            alt={name}
            fill
            unoptimized
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}
        <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-colors duration-500" />
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <Link href={`/product/${id}`}>
            <h3 className="font-serif text-2xl pr-4 hover:text-gold transition-colors">{name}</h3>
          </Link>
          <span className="font-serif italic text-gold text-xl tracking-wider shrink-0">{currentPrice.toLocaleString()}₫</span>
        </div>
        <p className="font-sans text-sm text-charcoal/60 font-light mb-6 flex-1">{description}</p>

        {/* Size Selector */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-charcoal/10 pb-4">
            <div className="flex gap-2">
              {DEFAULT_SIZES.map((size) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSizeId(size.id)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-sans text-xs transition-colors ${
                    selectedSizeId === size.id
                      ? 'bg-charcoal text-cream'
                      : 'bg-white text-charcoal hover:bg-charcoal/5 border border-charcoal/10'
                  }`}
                >
                  {size.id}
                </button>
              ))}
            </div>
            <span className="tech-label text-charcoal/50">{currentSize.cm}</span>
          </div>
          <AddToCartButton
            productId={id}
            productName={name}
            price={currentPrice}
            image={image}
            sizeId={currentSize.id}
            sizeLabel={currentSize.cm}
            className="w-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
