'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Tag,
  ShieldCheck,
  RotateCcw,
  Check,
} from 'lucide-react';
import { CartItemState } from '@/lib/store';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItemState[]>([]);
  const [loading, setLoading] = useState(true);

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponLoading, setCouponLoading] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      if (Array.isArray(data)) {
        setCartItems(data);
      }
    } catch {
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId: string, newQty: number) => {
    try {
      const res = await fetch('/api/cart', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, quantity: newQty }),
      });
      const data = await res.json();
      setCartItems(data);
      window.dispatchEvent(new Event('cart-updated'));
    } catch {
      toast.error('Quantity update failed');
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      const res = await fetch(`/api/cart?itemId=${itemId}`, { method: 'DELETE' });
      const data = await res.json();
      setCartItems(data);
      toast.success('Item removed from cart');
      window.dispatchEvent(new Event('cart-updated'));
    } catch {
      toast.error('Failed to remove item');
    }
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setCouponLoading(true);
    try {
      const subtotal = cartItems.reduce(
        (acc, item) => acc + (item.product.discountPrice ?? item.product.price) * item.quantity,
        0
      );
      const res = await fetch('/api/coupons/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode.trim(), subtotal }),
      });

      const data = await res.json();
      if (res.ok && data.valid) {
        setAppliedCoupon(data.coupon.code);
        setDiscountAmount(data.discount);
        toast.success(`Coupon "${data.coupon.code}" applied! Save ${formatCurrency(data.discount)}`);
      } else {
        toast.error(data.error || 'Invalid coupon code');
      }
    } catch {
      toast.error('Coupon validation error');
    } finally {
      setCouponLoading(false);
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.product.discountPrice ?? item.product.price) * item.quantity,
    0
  );

  const shippingFee = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const tax = Math.round((subtotal - discountAmount) * 0.08 * 100) / 100;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee + tax);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-80 rounded-3xl bg-slate-900 animate-pulse border border-slate-800" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl glass-panel border border-slate-800 flex items-center justify-center mx-auto text-indigo-400">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-white">Your Shopping Cart is Empty</h2>
        <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
          Looks like you haven't added any products to your cart yet. Explore our curated shop catalog to find luxury products!
        </p>
        <Link
          href="/shop"
          className="gradient-btn px-8 py-3.5 rounded-2xl font-bold text-xs text-white inline-flex items-center gap-2 shadow-xl shadow-indigo-500/20"
        >
          <span>Explore Catalog Now</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <h1 className="text-3xl font-black text-white">Shopping Cart ({cartItems.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Item Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            {cartItems.map((item) => {
              const price = item.product.discountPrice ?? item.product.price;
              const itemTotal = price * item.quantity;

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80'}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-2xl object-cover bg-slate-900 border border-slate-800 shrink-0"
                    />
                    <div className="space-y-1">
                      <Link
                        href={`/products/${item.product.slug}`}
                        className="text-xs sm:text-sm font-bold text-white hover:text-indigo-400 line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-[11px] text-slate-400">SKU: {item.product.sku}</p>
                      <p className="text-xs font-semibold text-white">{formatCurrency(price)}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-slate-800">
                    <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-slate-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-bold text-xs text-white">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-slate-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{formatCurrency(itemTotal)}</p>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-[11px] text-red-400 hover:text-red-300 flex items-center gap-1 mt-0.5 ml-auto"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center text-xs">
            <Link href="/shop" className="text-slate-400 hover:text-indigo-400 flex items-center gap-1 font-semibold">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* Order Summary & Coupon Card */}
        <div className="space-y-6">
          {/* Coupon Input Form */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <Tag className="w-4 h-4 text-indigo-400" />
              <span>Promo / Coupon Code</span>
            </div>

            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder="Try SUMMER20 or WELCOME10"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder:normal-case focus:border-indigo-500"
              />
              <button
                type="submit"
                disabled={couponLoading}
                className="gradient-btn px-4 py-2 text-xs font-bold text-white rounded-xl shrink-0 disabled:opacity-50"
              >
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center justify-between">
                <span>Applied Code: <strong>{appliedCoupon}</strong></span>
                <span className="font-bold">-{formatCurrency(discountAmount)}</span>
              </div>
            )}
          </div>

          {/* Grand Total Breakdown */}
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">{formatCurrency(subtotal)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>Coupon Discount</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-400">
                <span>Estimated Shipping</span>
                <span className="text-white font-medium">
                  {shippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : formatCurrency(shippingFee)}
                </span>
              </div>

              <div className="flex justify-between text-slate-400">
                <span>Estimated Tax (8%)</span>
                <span className="text-white font-medium">{formatCurrency(tax)}</span>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">Grand Total</span>
                <span className="text-2xl font-black text-white">{formatCurrency(grandTotal)}</span>
              </div>
            </div>

            <button
              onClick={() => router.push('/checkout')}
              className="w-full gradient-btn py-3.5 rounded-2xl font-bold text-xs text-white flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/25"
            >
              <span>Proceed To Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Guaranteed Safe & Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
