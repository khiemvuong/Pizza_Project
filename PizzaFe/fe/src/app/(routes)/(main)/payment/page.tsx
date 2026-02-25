'use client';

import { useState } from 'react';
import { MapPin, CreditCard, Wallet, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery', icon: Wallet },
  { id: 'momo', label: 'MoMo', icon: CreditCard },
  { id: 'vnpay', label: 'VNPay', icon: CreditCard },
];

export default function PaymentPage() {
  const { items, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    clearCart();
    toast.success('Order placed successfully!');
    router.push('/order-success');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-24">
        <div className="text-center space-y-4">
          <p className="font-serif text-3xl">Your cart is empty</p>
          <Link href="/products" className="tech-label text-gold hover:underline block">Browse Menu →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <p className="tech-label text-gold">Checkout</p>
          <h1 className="font-serif text-4xl mt-1">Complete Your Order</h1>
        </div>

        <form onSubmit={handleOrder} className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — delivery + payment */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-2xl p-6 border border-charcoal/5 shadow-sm space-y-5">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-gold" />
                <h2 className="font-serif text-xl">Delivery Details</h2>
              </div>
              {[
                { label: 'Full Name', value: name, setter: setName, placeholder: 'John Doe', type: 'text' },
                { label: 'Phone Number', value: phone, setter: setPhone, placeholder: '+84 123 456 789', type: 'tel' },
                { label: 'Delivery Address', value: address, setter: setAddress, placeholder: '123 Culinary Ave, District 1, HCMC', type: 'text' },
              ].map(({ label, value, setter, placeholder, type }) => (
                <div key={label} className="space-y-1">
                  <label className="tech-label block">{label}</label>
                  <input
                    type={type}
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={placeholder}
                    required
                    className="w-full px-4 py-3 bg-cream border border-charcoal/15 rounded-xl font-sans text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                  />
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 border border-charcoal/5 shadow-sm space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="w-5 h-5 text-gold" />
                <h2 className="font-serif text-xl">Payment Method</h2>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === id ? 'border-gold bg-gold/5' : 'border-charcoal/10 hover:border-charcoal/30'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${paymentMethod === id ? 'text-gold' : 'text-charcoal/50'}`} />
                    <span className="text-xs font-sans tracking-wide text-center">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right — order summary */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-charcoal/5 shadow-sm space-y-5">
              <h2 className="font-serif text-xl">Order Summary</h2>
              <div className="space-y-4 divide-y divide-charcoal/5">
                {items.map((item) => (
                  <div key={`${item.productId}__${item.sizeId}`} className="flex gap-3 pt-4 first:pt-0">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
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
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-base leading-tight truncate">{item.product_name}</p>
                      <p className="text-xs text-charcoal/50 font-sans mt-0.5">{item.sizeLabel} × {item.quantity}</p>
                    </div>
                    <span className="font-sans text-sm font-medium shrink-0">{(item.price * item.quantity).toLocaleString()}₫</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-charcoal/10 pt-4 space-y-2">
                <div className="flex justify-between text-sm font-sans text-charcoal/60 tracking-widest uppercase">
                  <span>Subtotal</span><span>{total.toLocaleString()}₫</span>
                </div>
                <div className="flex justify-between text-sm font-sans text-charcoal/60 tracking-widest uppercase">
                  <span>Delivery</span><span className="text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between font-serif text-xl pt-2 border-t border-charcoal/10">
                  <span>Total</span><span>{total.toLocaleString()}₫</span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-charcoal text-cream py-4 rounded-xl font-sans text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300 disabled:opacity-60"
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" /> : <><span>Place Order</span><ArrowRight className="w-4 h-4" /></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
