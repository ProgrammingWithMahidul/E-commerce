'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Check,
  User,
  MapPin,
  ShoppingBag,
  CreditCard,
  Lock,
  ArrowRight,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';
import { CartItemState } from '@/lib/store';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [cartItems, setCartItems] = useState<CartItemState[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Step 1 Customer Info
  const [fullName, setFullName] = useState('Alexander Vance');
  const [email, setEmail] = useState('customer@eshop.com');
  const [phone, setPhone] = useState('+1 (555) 019-1234');

  // Step 2 Shipping Address
  const [street, setStreet] = useState('742 Evergreen Terrace');
  const [city, setCity] = useState('Springfield');
  const [state, setState] = useState('OR');
  const [postalCode, setPostalCode] = useState('97477');
  const [country, setCountry] = useState('United States');

  // Payment choice
  const [paymentMethod, setPaymentMethod] = useState('stripe');

  useEffect(() => {
    fetchCart();
    fetchUserSession();
  }, []);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cart');
      const data = await res.json();
      if (Array.isArray(data)) setCartItems(data);
    } catch {
      toast.error('Failed to load checkout items');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setFullName(data.user.name || '');
        setEmail(data.user.email || '');
        if (data.user.phone) setPhone(data.user.phone);
      }
    } catch {}
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.product.discountPrice ?? item.product.price) * item.quantity,
    0
  );
  const shippingFee = subtotal > 150 ? 0 : 15;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const grandTotal = subtotal + shippingFee + tax;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep === 1) {
      if (!fullName || !email || !phone) {
        toast.error('Please complete all customer details');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (!street || !city || !state || !postalCode || !country) {
        toast.error('Please complete all shipping address fields');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      setCurrentStep(4);
    }
  };

  const handleCompletePayment = async () => {
    setSubmitting(true);
    try {
      const shippingAddressFormatted = `${street}, ${city}, ${state} ${postalCode}, ${country}`;

      // 1. Create order in database
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fullName,
          customerEmail: email,
          customerPhone: phone,
          shippingAddress: shippingAddressFormatted,
          items: cartItems.map((i) => ({
            productId: i.productId,
            productName: i.product.name,
            productImage: i.product.images?.[0]?.url || '',
            price: i.product.discountPrice ?? i.product.price,
            quantity: i.quantity,
          })),
          subtotal,
          shippingFee,
          tax,
          totalAmount: grandTotal,
          paymentMethod: 'Stripe',
        }),
      });

      if (!orderRes.ok) {
        toast.error('Failed to create order');
        setSubmitting(false);
        return;
      }

      const orderData = await orderRes.json();

      // 2. Initiate Stripe Payment Checkout Session
      const stripeRes = await fetch('/api/payment/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: orderData.id,
          orderNumber: orderData.orderNumber,
          totalAmount: grandTotal,
          customerEmail: email,
          items: cartItems.map((i) => ({
            productName: i.product.name,
            price: i.product.discountPrice ?? i.product.price,
            quantity: i.quantity,
            productImage: i.product.images?.[0]?.url,
          })),
        }),
      });

      const stripeSession = await stripeRes.json();

      if (stripeSession.url) {
        window.dispatchEvent(new Event('cart-updated'));
        router.push(stripeSession.url);
      } else {
        router.push(`/order-confirmation/${orderData.id}?success=true`);
      }
    } catch (err) {
      toast.error('Payment processing failed');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="h-96 rounded-3xl bg-slate-900 animate-pulse border border-slate-800" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <h1 className="text-3xl font-black text-white text-center">Secure Checkout</h1>

      {/* Progress Step Bar */}
      <div className="flex items-center justify-between max-w-2xl mx-auto px-4">
        {[
          { num: 1, label: 'Customer', icon: User },
          { num: 2, label: 'Shipping', icon: MapPin },
          { num: 3, label: 'Summary', icon: ShoppingBag },
          { num: 4, label: 'Payment', icon: CreditCard },
        ].map((step) => {
          const Icon = step.icon;
          const isDone = currentStep > step.num;
          const isCurrent = currentStep === step.num;

          return (
            <div key={step.num} className="flex flex-col items-center gap-1.5 z-10">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs transition-all ${
                  isDone
                    ? 'bg-emerald-600 text-white'
                    : isCurrent
                    ? 'gradient-btn text-white ring-4 ring-indigo-500/30'
                    : 'bg-slate-900 text-slate-500 border border-slate-800'
                }`}
              >
                {isDone ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-xs font-semibold ${isCurrent ? 'text-indigo-400' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Step Form Container */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
          {currentStep === 1 && (
            <form onSubmit={handleNextStep} className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-400" />
                <span>Step 1 — Customer Information</span>
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="gradient-btn px-6 py-3 rounded-xl font-bold text-xs text-white flex items-center gap-2 shadow-lg shadow-indigo-500/20"
                >
                  <span>Continue to Shipping</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {currentStep === 2 && (
            <form onSubmit={handleNextStep} className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-400" />
                <span>Step 2 — Shipping Address</span>
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">State / Division</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Country</label>
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  className="gradient-btn px-6 py-3 rounded-xl font-bold text-xs text-white flex items-center gap-2"
                >
                  <span>Review Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-400" />
                <span>Step 3 — Order Review</span>
              </h3>

              {/* Items List */}
              <div className="space-y-3 border-y border-slate-800 py-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.images?.[0]?.url}
                        alt={item.product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-900"
                      />
                      <div>
                        <p className="font-semibold text-white">{item.product.name}</p>
                        <p className="text-slate-400 font-mono text-[11px]">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-white">
                      {formatCurrency((item.product.discountPrice ?? item.product.price) * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Shipping Address Preview */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs space-y-1">
                <p className="font-bold text-indigo-400">Deliver To:</p>
                <p className="text-white font-medium">{fullName} ({email})</p>
                <p className="text-slate-400">{street}, {city}, {state} {postalCode}, {country}</p>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="gradient-btn px-6 py-3 rounded-xl font-bold text-xs text-white flex items-center gap-2"
                >
                  <span>Proceed to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-indigo-400" />
                <span>Step 4 — Payment Processing</span>
              </h3>

              <div className="p-5 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 text-xs space-y-2">
                <div className="flex items-center gap-2 text-indigo-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>Stripe Secure Payment Gateway</span>
                </div>
                <p className="text-slate-300">
                  Clicking Complete Payment will initiate Stripe Checkout for <strong>{formatCurrency(grandTotal)}</strong>. Your card details are processed under 256-bit SSL encryption.
                </p>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  disabled={submitting}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleCompletePayment}
                  disabled={submitting}
                  className="gradient-btn px-8 py-3.5 rounded-2xl font-bold text-xs text-white flex items-center gap-2 shadow-xl shadow-indigo-500/30 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  <span>{submitting ? 'Processing Payment...' : 'Complete Payment'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Summary */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 self-start">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-3">
            Summary ({cartItems.length} Items)
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span className="text-white font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Shipping Fee</span>
              <span className="text-white font-medium">
                {shippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : formatCurrency(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Tax (8%)</span>
              <span className="text-white font-medium">{formatCurrency(tax)}</span>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
              <span className="text-sm font-bold text-white">Grand Total</span>
              <span className="text-2xl font-black text-white">{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
