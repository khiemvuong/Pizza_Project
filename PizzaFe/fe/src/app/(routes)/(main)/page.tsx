'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/services/productService';

export default function HomePage() {
  const explodeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: explodeRef, offset: ['start end', 'end start'] });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: productService.getAll,
  });

  // Show up to 3 featured products in the gallery
  const featuredProducts = products.filter((p) => p.status === 'Available').slice(0, 3);

  const yCrust = useTransform(scrollYProgress, [0.3, 0.6], [0, 150]);
  const ySauce = useTransform(scrollYProgress, [0.3, 0.6], [0, 50]);
  const yCheese = useTransform(scrollYProgress, [0.3, 0.6], [0, -50]);
  const yToppings = useTransform(scrollYProgress, [0.3, 0.6], [0, -150]);
  const opacityText = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-charcoal rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} className="space-y-8">
            <div className="space-y-2">
              <p className="tech-label text-gold">FIG. 1 — The Signature</p>
              <h1 className="text-6xl md:text-8xl font-serif leading-none tracking-tight">
                Truffle <br />
                <span className="cursive text-7xl md:text-9xl text-gold -ml-4">Symphony</span>
              </h1>
            </div>
            <p className="font-sans text-lg md:text-xl text-charcoal/80 max-w-md font-light leading-relaxed">
              A masterpiece of culinary architecture. Hand-stretched artisanal crust, black truffle
              cream, fior di latte, and 24-month aged Parmigiano-Reggiano.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <Link
                href="/products"
                className="group flex items-center gap-4 bg-charcoal text-cream px-8 py-4 rounded-full hover:bg-gold transition-colors duration-500"
              >
                <span className="font-sans text-sm tracking-widest uppercase">Order Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex flex-col">
                <span className="font-serif text-2xl">380,000₫</span>
                <span className="tech-label">Size: 30cm</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.5, ease: 'easeOut' }} className="relative">
            <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-2xl border border-charcoal/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000" alt="Truffle Symphony Pizza" className="w-full h-full object-cover" />
            </div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="absolute top-1/4 -right-8 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg border border-charcoal/10">
              <p className="tech-label">01 — Black Truffle</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }} className="absolute bottom-1/4 -left-8 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg border border-charcoal/10">
              <p className="tech-label">02 — Artisanal Crust</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Explode Section */}
      <section ref={explodeRef} className="min-h-[150vh] bg-dark text-cream relative overflow-hidden py-32">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_70%)]" />
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div style={{ opacity: opacityText }} className="space-y-8 z-20">
              <p className="tech-label text-gold">Deconstruction</p>
              <h2 className="text-5xl md:text-7xl font-serif leading-tight">
                Anatomy of <br />
                <span className="cursive text-gold">Perfection</span>
              </h2>
              <div className="space-y-6 font-sans font-light text-cream/70 max-w-md">
                {[
                  { layer: '04', title: 'The Crown', desc: 'Fresh basil, extra virgin olive oil, and shaved truffles.' },
                  { layer: '03', title: 'The Melt', desc: 'Fior di latte mozzarella, melting perfectly into the sauce.' },
                  { layer: '02', title: 'The Heart', desc: 'San Marzano tomato sauce, slow-cooked for 6 hours.' },
                  { layer: '01', title: 'The Foundation', desc: '72-hour fermented dough, baked at 450°C for 90 seconds.' },
                ].map((l) => (
                  <div key={l.layer} className="border-l border-gold/30 pl-4">
                    <p className="tech-label text-gold mb-1">Layer {l.layer} — {l.title}</p>
                    <p>{l.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="relative h-150 w-full flex items-center justify-center">
              <motion.div style={{ y: yToppings, rotateX: 60, rotateZ: -45 }} className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-gold/50 bg-dark/40 backdrop-blur-sm flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)] z-40 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-8 h-12 bg-emerald-800/80 rounded-full rotate-45 blur-[1px]" />
                <div className="absolute bottom-1/3 right-1/4 w-10 h-14 bg-emerald-700/80 rounded-full -rotate-12 blur-[1px]" />
                <span className="tech-label text-gold relative z-10 bg-dark/50 px-3 py-1 rounded-full backdrop-blur-md">04 — The Crown</span>
              </motion.div>
              <motion.div style={{ y: yCheese, rotateX: 60, rotateZ: -45 }} className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-cream/30 bg-cream/10 backdrop-blur-md flex items-center justify-center z-30 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white/40 rounded-full blur-md" />
                </div>
                <span className="tech-label text-cream/80 relative z-10 bg-dark/50 px-3 py-1 rounded-full backdrop-blur-md">03 — The Melt</span>
              </motion.div>
              <motion.div style={{ y: ySauce, rotateX: 60, rotateZ: -45 }} className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-red-900/50 bg-red-900/20 backdrop-blur-md flex items-center justify-center z-20 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#7f1d1d_0%,transparent_80%)] opacity-50" />
                <span className="tech-label text-red-200/80 relative z-10 bg-dark/50 px-3 py-1 rounded-full backdrop-blur-md">02 — The Heart</span>
              </motion.div>
              <motion.div style={{ y: yCrust, rotateX: 60, rotateZ: -45 }} className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full border border-[#8B4513]/50 bg-[#8B4513]/20 backdrop-blur-md flex items-center justify-center z-10 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_60%,#4a2511_100%)] opacity-80" />
                <span className="tech-label text-[#e6b381]/80 relative z-10 bg-dark/50 px-3 py-1 rounded-full backdrop-blur-md">01 — The Foundation</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <p className="tech-label text-gold">The Collection</p>
            <h2 className="text-5xl font-serif">Artisanal Creations</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProducts.map((pizza, idx) => (
              <motion.div
                key={pizza._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-4/5 overflow-hidden rounded-2xl mb-6">
                  <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pizza.image ?? ''} alt={pizza.product_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Link href={`/product/${pizza._id}`} className="bg-white text-charcoal px-6 py-2 rounded-full font-sans text-xs tracking-widest uppercase hover:bg-gold hover:text-white transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-2xl">{pizza.product_name}</h3>
                    <span className="font-sans text-sm font-medium">{pizza.price.toLocaleString()}₫</span>
                  </div>
                  <p className="font-sans text-sm text-charcoal/60 font-light">{pizza.description}</p>
                  <p className="tech-label mt-2">{pizza.menu_name}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <Link href="/products" className="inline-flex items-center gap-4 border border-charcoal px-8 py-4 rounded-full hover:bg-charcoal hover:text-cream transition-colors duration-300">
              <span className="font-sans text-sm tracking-widest uppercase">View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
