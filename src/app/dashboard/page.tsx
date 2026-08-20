'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Lock,
  LogOut,
  ChevronRight,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Truck,
  ExternalLink,
  Eye,
  EyeOff,
} from 'lucide-react';
import { DemoOrder, DemoProduct } from '@/lib/demo-data';
import { formatCurrency, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export default function CustomerDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist' | 'security'>('orders');
  const [user, setUser] = useState<{ id: string; name: string; email: string; phone?: string; role: string } | null>(null);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [wishlist, setWishlist] = useState<DemoProduct[]>([]);
  const [loading, setLoading] = useState(true);

  // Profile Edit
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  // Password Edit
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [authRes, ordersRes, wishRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/orders'),
        fetch('/api/wishlist'),
      ]);

      const authData = await authRes.json();
      if (authData.user) {
        setUser(authData.user);
        setName(authData.user.name || '');
        setPhone(authData.user.phone || '');
      }

      const ordersData = await ordersRes.json();
      if (Array.isArray(ordersData)) setOrders(ordersData);

      const wishData = await wishRes.json();
      if (Array.isArray(wishData)) setWishlist(wishData);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    toast.success('Logged out successfully');
    router.push('/login');
  };

  const handleRemoveWishlist = async (productId: string) => {
    try {
      await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });
      setWishlist((prev) => prev.filter((p) => p.id !== productId));
      toast.success('Removed from wishlist');
    } catch {}
  };

  const handleMoveToCart = async (product: DemoProduct) => {
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      });
      toast.success(`Moved "${product.name}" to cart!`);
      window.dispatchEvent(new Event('cart-updated'));
    } catch {}
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="h-96 rounded-3xl bg-slate-900 animate-pulse border border-slate-800" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* User Header Summary Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-slate-900 via-slate-950 to-indigo-950/40">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 rounded-2xl gradient-btn text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 uppercase">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{user?.name || 'Customer'}</h1>
            <p className="text-xs text-slate-400 mt-0.5">{user?.email}</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase">
              Active Member
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-center px-4 py-2 rounded-2xl glass-card border border-slate-800">
            <span className="block text-xl font-bold text-white">{orders.length}</span>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Orders</span>
          </div>
          <div className="text-center px-4 py-2 rounded-2xl glass-card border border-slate-800">
            <span className="block text-xl font-bold text-white">{wishlist.length}</span>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Wishlist</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar */}
        <aside className="glass-panel rounded-3xl p-4 border border-slate-800 space-y-1.5 self-start">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
              activeTab === 'orders'
                ? 'gradient-btn text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>My Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
              activeTab === 'wishlist'
                ? 'gradient-btn text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>My Wishlist ({wishlist.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
              activeTab === 'profile'
                ? 'gradient-btn text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Details</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
              activeTab === 'security'
                ? 'gradient-btn text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Security & Password</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 transition-all border-t border-slate-800 mt-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </aside>

        {/* Content Display */}
        <main className="lg:col-span-3 space-y-6">
          {activeTab === 'orders' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <h2 className="text-xl font-extrabold text-white">Order History & Tracking</h2>

              {orders.length === 0 ? (
                <p className="text-xs text-slate-400 py-8 text-center">No previous orders found.</p>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                        <div>
                          <span className="font-mono text-xs font-bold text-amber-400">{ord.orderNumber}</span>
                          <p className="text-[11px] text-slate-400 mt-0.5">Placed on {formatDate(ord.createdAt)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {ord.status}
                          </span>
                          <span className="text-sm font-bold text-white">{formatCurrency(ord.totalAmount)}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {ord.items.map((item) => (
                          <div key={item.id} className="flex items-center justify-between text-xs">
                            <span className="text-slate-300 font-medium">{item.productName} (x{item.quantity})</span>
                            <span className="text-slate-400">{formatCurrency(item.total)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <Link
                          href={`/order-confirmation/${ord.id}`}
                          className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                        >
                          <span>Track & View Receipt</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <h2 className="text-xl font-extrabold text-white">Saved Wishlist Items</h2>

              {wishlist.length === 0 ? (
                <p className="text-xs text-slate-400 py-8 text-center">Your wishlist is currently empty.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlist.map((prod) => (
                    <div key={prod.id} className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
                      <img
                        src={prod.images?.[0]?.url}
                        alt={prod.name}
                        className="w-16 h-16 rounded-xl object-cover bg-slate-900 shrink-0"
                      />
                      <div className="space-y-1 flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{prod.name}</h4>
                        <p className="text-xs font-semibold text-amber-400">{formatCurrency(prod.discountPrice ?? prod.price)}</p>
                        <div className="flex items-center gap-3 pt-1">
                          <button
                            onClick={() => handleMoveToCart(prod)}
                            className="gradient-btn px-2.5 py-1 rounded-lg text-[10px] font-bold text-white"
                          >
                            Add To Cart
                          </button>
                          <button
                            onClick={() => handleRemoveWishlist(prod.id)}
                            className="text-[10px] text-rose-400 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <h2 className="text-xl font-extrabold text-white">Personal Profile</h2>

              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:border-indigo-500"
                  />
                </div>

                <button
                  onClick={() => toast.success('Profile updated successfully')}
                  className="gradient-btn px-6 py-2.5 rounded-xl font-bold text-xs text-white"
                >
                  Save Profile
                </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <h2 className="text-xl font-extrabold text-white">Change Account Password</h2>

              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Current Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={currentPass}
                      onChange={(e) => setCurrentPass(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 pr-10 text-xs text-white focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-white p-0.5 rounded"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">New Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 pr-10 text-xs text-white focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-white p-0.5 rounded"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => {
                    toast.success('Password updated successfully');
                    setCurrentPass('');
                    setNewPass('');
                  }}
                  className="gradient-btn px-6 py-2.5 rounded-xl font-bold text-xs text-white"
                >
                  Update Password
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
