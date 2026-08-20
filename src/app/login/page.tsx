'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShoppingBag, Lock, Mail, ArrowRight, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const performLogin = async (loginEmail: string, loginPass: string) => {
    if (!loginEmail || !loginPass) {
      toast.error('Please fill in all credentials');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(`Welcome back, ${data.user.name}!`);
        window.dispatchEvent(new Event('cart-updated'));

        setTimeout(() => {
          if (redirectUrl) {
            window.location.href = redirectUrl;
          } else if (data.user.role === 'ADMIN') {
            window.location.href = '/admin';
          } else {
            window.location.href = '/dashboard';
          }
        }, 500);
      } else {
        toast.error(data.error || 'Invalid email or password');
      }
    } catch {
      toast.error('Login error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLogin(email, password);
  };

  const handleQuickDemoCustomer = () => {
    setEmail('customer@eshop.com');
    setPassword('customer123');
    performLogin('customer@eshop.com', 'customer123');
  };

  const handleQuickDemoAdmin = () => {
    setEmail('admin@eshop.com');
    setPassword('admin123');
    performLogin('admin@eshop.com', 'admin123');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-black">
            <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center text-white">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="gradient-text text-3xl font-black">AURA</span>
          </Link>
          <h2 className="text-2xl font-extrabold text-white">Sign In to Your Account</h2>
          <p className="text-xs text-slate-400">Access your orders, wishlist, and profile settings</p>
        </div>

        {/* Demo Login Fast Action Box */}
        <div className="glass-panel p-4 rounded-2xl border border-indigo-500/30 text-xs space-y-2">
          <p className="font-bold text-indigo-400 flex items-center gap-1">
            <ShieldAlert className="w-4 h-4" />
            Instant 1-Click Demo Login:
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleQuickDemoCustomer}
              className="flex-1 py-2 px-3 rounded-xl bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/30 text-[11px] font-bold border border-indigo-500/30 transition-all flex items-center justify-center gap-1"
            >
              <span>Customer Demo</span>
            </button>
            <button
              type="button"
              onClick={handleQuickDemoAdmin}
              className="flex-1 py-2 px-3 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-[11px] font-bold border border-amber-500/30 transition-all flex items-center justify-center gap-1"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Admin Portal Demo</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleLoginSubmit} className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-300">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="customer@eshop.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white focus:border-indigo-500"
              />
              <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-semibold text-slate-300">Password</label>
              <Link href="/forgot-password" className="text-[11px] text-indigo-400 hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-9 pr-10 text-xs text-white focus:border-indigo-500"
              />
              <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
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

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-900 border-slate-800 text-indigo-600"
              />
              <span className="text-slate-300">Remember Me</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full gradient-btn py-3 rounded-2xl font-bold text-xs text-white flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 disabled:opacity-50"
          >
            <span>{submitting ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-400">
          Don't have an account yet?{' '}
          <Link href="/register" className="text-indigo-400 font-bold hover:underline">
            Register Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-400">Loading page...</div>}>
      <LoginContent />
    </Suspense>
  );
}
