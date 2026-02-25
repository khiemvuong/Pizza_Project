'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import QuantityInput from '@/shared/components/ui/QuantityInput';
import Image from 'next/image';

export default function CartPopUpModal() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-dark/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
              <div>
                <h2 className="font-serif text-2xl tracking-wide">Your Order</h2>
                <p className="tech-label mt-1">{items.length} item{items.length !== 1 ? 's' : ''}</p>
              </div>
              <button
                onClick={toggleCart}
                className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-charcoal/50 space-y-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p className="font-sans text-sm tracking-widest uppercase">Your cart is empty</p>
                  <button
                    onClick={toggleCart}
                    className="text-gold text-sm font-sans tracking-widest uppercase hover:underline"
                  >
                    Browse Menu →
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.productId}__${item.sizeId}`} className="flex gap-4">
                    <div className="w-24 h-24 bg-charcoal/5 rounded-xl overflow-hidden shrink-0">
                      <div className="relative w-full h-full">
                        {item.image && (
                          <Image 
                            src={item.image} 
                            alt={item.product_name} 
                            fill 
                            unoptimized 
                            className="object-cover" 
                          />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-serif text-lg leading-tight">{item.product_name}</h3>
                        <p className="tech-label text-gold mt-0.5">{item.sizeId} — {item.sizeLabel}</p>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <QuantityInput
                          quantity={item.quantity}
                          onQuantityChange={(newQ) => updateQuantity(item.productId, item.sizeId, newQ)}
                          size="md"
                        />
                        <div className="flex items-center gap-4">
                          <span className="font-serif font-medium">
                            {(item.price * item.quantity).toLocaleString()}₫
                          </span>
                          <button
                            onClick={() => removeItem(item.productId, item.sizeId)}
                            className="p-2 text-charcoal/40 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-charcoal/10 space-y-5">
                {/* Subtotal */}
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs tracking-widest uppercase text-charcoal/50">Subtotal</span>
                  <span className="font-serif italic text-gold text-xl tracking-wider">{total.toLocaleString()}₫</span>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/payment"
                  onClick={toggleCart}
                  className="block w-full text-center bg-charcoal text-cream py-4 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300"
                >
                  Checkout — {total.toLocaleString()}₫
                </Link>

                {/* Payment Methods */}
                <div className="space-y-2 pt-1">
                  <p className="text-center text-[10px] uppercase tracking-[0.3em] text-charcoal/30 font-sans">
                    We accept
                  </p>
                  <div className="flex justify-center gap-3">
                    <span className="px-4 py-1.5 rounded-full border border-charcoal/10 text-[11px] font-sans font-medium text-charcoal/60 tracking-wider uppercase hover:border-gold/40 hover:text-gold transition-colors">
                      COD
                    </span>
                    <span className="px-4 py-1.5 rounded-full border border-charcoal/10 text-[11px] font-sans font-medium text-charcoal/60 tracking-wider uppercase hover:border-gold/40 hover:text-gold transition-colors">
                      VNPay
                    </span>
                    <span className="px-4 py-1.5 rounded-full border border-charcoal/10 text-[11px] font-sans font-medium text-charcoal/60 tracking-wider uppercase hover:border-gold/40 hover:text-gold transition-colors">
                      MoMo
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
