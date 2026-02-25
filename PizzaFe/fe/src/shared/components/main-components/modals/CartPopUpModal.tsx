'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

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
                  <div key={item.productId} className="flex gap-4">
                    <div className="w-24 h-24 bg-charcoal/5 rounded-xl overflow-hidden shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.product_name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-serif text-lg leading-tight">{item.product_name}</h3>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2 bg-white border border-charcoal/10 rounded-full px-3 py-1">
                          <button
                            onClick={() =>
                              item.quantity === 1
                                ? removeItem(item.productId)
                                : updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="hover:text-gold transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="hover:text-gold transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-serif font-medium">
                          {(item.price * item.quantity).toLocaleString()}₫
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-charcoal/10 space-y-4">
                <div className="flex justify-between items-center text-sm font-sans tracking-widest uppercase text-charcoal/60">
                  <span>Subtotal</span>
                  <span className="text-charcoal font-medium">{total.toLocaleString()}₫</span>
                </div>
                <Link
                  href="/payment"
                  onClick={toggleCart}
                  className="block w-full text-center bg-charcoal text-cream py-4 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300"
                >
                  Checkout — {total.toLocaleString()}₫
                </Link>
                <div className="flex justify-center gap-4 pt-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/f/fe/MoMo_Logo.png"
                    alt="Momo"
                    className="h-6 opacity-40 hover:opacity-80 transition-opacity grayscale hover:grayscale-0"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://vnpay.vn/s1/statics.vnpay.vn/2023/9/06ncktiwd6dc1694418189687.png"
                    alt="VNPay"
                    className="h-6 opacity-40 hover:opacity-80 transition-opacity grayscale hover:grayscale-0"
                  />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
