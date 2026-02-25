'use client';

import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  price: number;
  image?: string;
  sizeId: string;
  sizeLabel: string;
  className?: string;
  variant?: 'default' | 'filled';
  quantity?: number;
}

export default function AddToCartButton({
  productId,
  productName,
  price,
  image,
  sizeId,
  sizeLabel,
  className = '',
  variant = 'default',
  quantity = 1,
}: AddToCartButtonProps) {
  const { addItem } = useCartStore();

  const handleClick = () => {
    addItem({
      productId,
      product_name: productName,
      price,
      quantity,
      image,
      sizeId,
      sizeLabel,
    });
    toast.success(`${productName} (${sizeId}) x${quantity} added to cart!`);
  };

  const baseClasses =
    variant === 'filled'
      ? 'bg-charcoal text-cream hover:bg-gold'
      : 'bg-white border border-charcoal/20 text-charcoal hover:bg-gold hover:text-white hover:border-gold';

  return (
    <button
      onClick={handleClick}
      className={`flex items-center justify-center gap-2 py-4 rounded-xl transition-all duration-300 ${baseClasses} ${className}`}
    >
      <ShoppingBag className="w-4 h-4" />
      <span className="font-sans text-sm tracking-widest uppercase">Add to Cart</span>
    </button>
  );
}
