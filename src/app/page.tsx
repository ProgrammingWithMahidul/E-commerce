'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  Award,
  ChevronRight,
  ShoppingBag,
  Star,
} from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { DemoProduct, DemoCategory } from '@/lib/demo-data';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<DemoProduct[]>([]);
  const [categories, setCategories] = useState<DemoCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch('/api/products?limit=8'),
          fetch('/api/categories'),
        ]);
        const prodData = await prodRes.json();
        const catData = await catRes.json();

        if (prodData.products) setFeaturedProducts(prodData.products);
        if (Array.isArray(catData)) setCategories(catData);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Next-Gen Commerce Experience</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
                Elevate Your <span className="gradient-text">Lifestyle</span> With Premium Essentials.
              </h1>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Discover flagship wireless audio gear, Italian handcrafted leathercraft, Swiss chronographs, and intelligent home design with instant worldwide shipping.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/shop"
                  className="gradient-btn px-8 py-3.5 rounded-2xl font-bold text-sm text-white shadow-xl shadow-indigo-500/25 flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/shop?category=electronics"
                  className="px-8 py-3.5 rounded-2xl font-bold text-sm text-slate-200 glass-panel hover:bg-slate-800/80 transition-all border border-slate-700/80 w-full sm:w-auto justify-center"
                >
                  Featured Audio
                </Link>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="relative">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl glass-panel p-3 border border-slate-700/60 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80"
                  alt="Aura Headphones Hero"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-slate-700/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">Featured Pick</span>
                    <h3 className="text-sm font-bold text-white">Aura Studio Headphones</h3>
                    <p className="text-xs text-amber-400 font-semibold">$299.99 <span className="text-slate-500 line-through font-normal">$349.99</span></p>
                  </div>
                  <Link
                    href="/products/aura-studio-wireless-headphones"
                    className="p-3 rounded-xl gradient-btn text-white shadow-lg shadow-indigo-500/30"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Curated Categories</h2>
            <p className="text-slate-400 text-xs mt-1">Browse through our meticulously organized collections</p>
          </div>
          <Link href="/shop" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden glass-card aspect-square border border-slate-800 flex flex-col justify-end p-4 text-left"
            >
              <img
                src={cat.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80'}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="relative z-10">
                <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">
              <Zap className="w-3.5 h-3.5" />
              <span>Trending Arrivals</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">Top Rated Products</h2>
          </div>
          <Link href="/shop" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
            <span>Explore Shop</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="h-80 rounded-2xl bg-slate-900 animate-pulse border border-slate-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promotional Discount Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden glass-panel p-8 sm:p-12 border border-indigo-500/30 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950">
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-bold uppercase tracking-wider">
              Limited Time Voucher
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Get Extra 20% OFF Your First Purchase
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              Use code <strong className="text-amber-400 font-mono text-base bg-slate-900 px-2 py-0.5 rounded border border-amber-500/40">SUMMER20</strong> at checkout to unlock instant savings on flagship products.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="gradient-btn px-6 py-3 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 shadow-lg shadow-indigo-500/30"
              >
                <span>Claim Discount Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
            <Award className="w-3.5 h-3.5" />
            <span>Trusted by Thousands</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">What Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              "The Aura noise-canceling headphones are on par with $500 flagship studio equipment. Delivery arrived in 48 hours in immaculate packaging!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-600 font-bold text-white text-xs flex items-center justify-center">
                AV
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Alexander Vance</h4>
                <p className="text-[10px] text-slate-400">Verified Buyer</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              "Italian leather executive tote quality is surreal. Full grain craftsmanship and padded laptop protection. Will definitely order again!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-600 font-bold text-white text-xs flex items-center justify-center">
                SM
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Sophia Martinez</h4>
                <p className="text-[10px] text-slate-400">Verified Buyer</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-1 text-amber-400 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              "Stripe checkout process was seamless. Tracked my order status live from processing to delivery. Truly a commercial-grade experience!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-pink-600 font-bold text-white text-xs flex items-center justify-center">
                DR
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">David Reed</h4>
                <p className="text-[10px] text-slate-400">Verified Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
