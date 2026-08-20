'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Mail, ArrowRight, ShieldCheck, Truck, RefreshCw, Headphones } from 'lucide-react';
import { toast } from 'sonner';

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Thank you for subscribing! Check your inbox for exclusive deals.');
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      {/* Value Proposition Highlights */}
      <div className="border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-4 p-3 rounded-2xl glass-card">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Free Express Shipping</h4>
              <p className="text-slate-400 text-xs mt-0.5">On all orders over $150 worldwide</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 rounded-2xl glass-card">
            <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Secure Encrypted Payments</h4>
              <p className="text-slate-400 text-xs mt-0.5">256-bit Stripe SSL protection</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 rounded-2xl glass-card">
            <div className="w-12 h-12 rounded-xl bg-pink-600/20 border border-pink-500/30 flex items-center justify-center text-pink-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">30-Day Easy Returns</h4>
              <p className="text-slate-400 text-xs mt-0.5">Hassle-free money back guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 rounded-2xl glass-card">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">24/7 Dedicated Support</h4>
              <p className="text-slate-400 text-xs mt-0.5">Expert customer service team</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand Overview */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <div className="w-9 h-9 rounded-xl gradient-btn flex items-center justify-center text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="gradient-text text-2xl font-black">AURA</span>
          </Link>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            Aura is a modern, high-end e-commerce platform curated for premium electronics, designer apparel, luxury timepieces, and home living. Experience seamless shopping, instant fulfillment, and elite customer service.
          </p>

          <form onSubmit={handleSubscribe} className="pt-2">
            <label className="block text-xs font-semibold text-white mb-2">Subscribe to our VIP Newsletter</label>
            <div className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="gradient-btn px-4 py-2 text-white font-semibold rounded-xl flex items-center gap-1.5 shrink-0"
              >
                <span>Join</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Quick Navigation</h4>
          <ul className="space-y-2.5">
            <li><Link href="/" className="hover:text-indigo-400 transition-colors">Home Page</Link></li>
            <li><Link href="/shop" className="hover:text-indigo-400 transition-colors">Shop Catalog</Link></li>
            <li><Link href="/shop?category=electronics" className="hover:text-indigo-400 transition-colors">Electronics & Audio</Link></li>
            <li><Link href="/shop?category=fashion" className="hover:text-indigo-400 transition-colors">Designer Apparel</Link></li>
            <li><Link href="/shop?category=accessories" className="hover:text-indigo-400 transition-colors">Luxury Accessories</Link></li>
          </ul>
        </div>

        {/* Account & Orders */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Customer Portal</h4>
          <ul className="space-y-2.5">
            <li><Link href="/dashboard" className="hover:text-indigo-400 transition-colors">My Profile</Link></li>
            <li><Link href="/dashboard" className="hover:text-indigo-400 transition-colors">Order History & Tracking</Link></li>
            <li><Link href="/dashboard/wishlist" className="hover:text-indigo-400 transition-colors">My Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-indigo-400 transition-colors">Shopping Cart</Link></li>
            <li><Link href="/login" className="hover:text-indigo-400 transition-colors">Customer Login</Link></li>
          </ul>
        </div>

        {/* Customer Support & Policies */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Help & Legal</h4>
          <ul className="space-y-2.5">
            <li><span className="hover:text-indigo-400 cursor-pointer">Shipping & Delivery Policy</span></li>
            <li><span className="hover:text-indigo-400 cursor-pointer">Returns & Exchanges</span></li>
            <li><span className="hover:text-indigo-400 cursor-pointer">Privacy Policy</span></li>
            <li><span className="hover:text-indigo-400 cursor-pointer">Terms & Conditions</span></li>
            <li><span className="hover:text-indigo-400 cursor-pointer">Contact Support</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500">
            &copy; {new Date().getFullYear()} Aura Commercial E-Commerce Platform. All rights reserved. Powered by Next.js & Stripe.
          </p>
          <div className="flex items-center gap-3 text-slate-400 text-xs">
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 font-mono">VISA</span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 font-mono">Mastercard</span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 font-mono">Stripe</span>
            <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 font-mono">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
