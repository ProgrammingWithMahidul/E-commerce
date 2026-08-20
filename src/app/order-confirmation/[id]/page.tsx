'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Package,
  Truck,
  Clock,
  Printer,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Check,
} from 'lucide-react';
import { DemoOrder } from '@/lib/demo-data';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${id}`);
      if (res.ok) {
        const data = await res.json();
        setOrder(data);
      }
    } catch {
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="h-96 rounded-3xl bg-slate-900 animate-pulse border border-slate-800" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Order Details Not Found</h2>
        <Link href="/shop" className="gradient-btn px-6 py-2.5 rounded-xl text-xs font-bold text-white inline-block">
          Return to Shop
        </Link>
      </div>
    );
  }

  const steps = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
  const currentStepIndex = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 2;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Top Banner */}
      <div className="glass-panel rounded-3xl p-8 border border-emerald-500/30 text-center space-y-4 bg-gradient-to-b from-emerald-950/40 via-slate-900 to-slate-950">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 animate-bounce" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white">Order Placed Successfully!</h1>
          <p className="text-xs text-slate-300 mt-1">
            Order Reference: <strong className="text-amber-400 font-mono">{order.orderNumber}</strong>
          </p>
        </div>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          We have sent a confirmation email to <strong className="text-white">{order.customerEmail}</strong>. Your items are being prepared for dispatch.
        </p>
      </div>

      {/* Live Order Tracking Roadmap */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Live Order Status Progress</h3>
        <div className="flex items-center justify-between pt-2">
          {steps.map((stepName, idx) => {
            const isCompleted = idx <= currentStepIndex;
            const isCurrent = idx === currentStepIndex;

            return (
              <div key={stepName} className="flex flex-col items-center gap-1.5 flex-1 relative">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all z-10 ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                      : 'bg-slate-900 text-slate-600 border border-slate-800'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <span className={`text-[11px] font-semibold uppercase ${isCurrent ? 'text-indigo-400' : 'text-slate-500'}`}>
                  {stepName}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details Table */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Purchased Items</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Placed on {formatDate(order.createdAt)}</p>
          </div>
          <button
            onClick={() => window.print()}
            className="px-3.5 py-1.5 rounded-xl glass-panel text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 border border-slate-700"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Receipt</span>
          </button>
        </div>

        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-xs pb-3 border-b border-slate-800/60 last:border-0">
              <div className="flex items-center gap-3">
                <img
                  src={item.productImage || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80'}
                  alt={item.productName}
                  className="w-12 h-12 rounded-xl object-cover bg-slate-900"
                />
                <div>
                  <h4 className="font-bold text-white">{item.productName}</h4>
                  <p className="text-slate-400">Qty: {item.quantity} x {formatCurrency(item.price)}</p>
                </div>
              </div>
              <span className="font-bold text-white">{formatCurrency(item.total)}</span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
            <span className="font-bold text-indigo-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              Delivery Address:
            </span>
            <p className="text-white font-medium">{order.customerName}</p>
            <p className="text-slate-400 leading-relaxed">{order.shippingAddress}</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span className="text-white">{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>Shipping</span>
              <span className="text-white">{order.shippingFee === 0 ? 'FREE' : formatCurrency(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Tax</span>
              <span className="text-white">{formatCurrency(order.tax)}</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-black">
              <span className="text-white">Total Paid</span>
              <span className="text-amber-400">{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <Link
          href="/dashboard"
          className="gradient-btn px-6 py-3 rounded-2xl text-xs font-bold text-white flex items-center gap-2 shadow-lg shadow-indigo-500/20"
        >
          <span>View Customer Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
