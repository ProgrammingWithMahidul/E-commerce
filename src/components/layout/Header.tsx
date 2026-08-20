'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  ShieldAlert,
  LogOut,
  ChevronDown,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react';
import { toast } from 'sonner';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([]);

  const fetchAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      setUser(data.user);
    } catch {
      setUser(null);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await fetch('/api/cart');
      const items = await res.json();
      if (Array.isArray(items)) {
        const count = items.reduce((acc, item) => acc + item.quantity, 0);
        setCartCount(count);
      }
    } catch {}
  };

  const fetchWishlist = async () => {
    try {
      const res = await fetch('/api/wishlist');
      const items = await res.json();
      if (Array.isArray(items)) {
        setWishlistCount(items.length);
      }
    } catch {}
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      if (Array.isArray(data)) setCategories(data);
    } catch {}
  };

  useEffect(() => {
    fetchAuth();
    fetchCart();
    fetchWishlist();
    fetchCategories();

    // Listen for custom cart & wishlist updates
    const handleCartUpdate = () => {
      fetchCart();
      fetchWishlist();
    };
    window.addEventListener('cart-updated', handleCartUpdate);
    return () => window.removeEventListener('cart-updated', handleCartUpdate);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      toast.success('Logged out successfully');
      router.push('/login');
    } catch {
      toast.error('Logout failed');
    }
  };

  // Hide main header on Admin pages (Admin layout has its own header)
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xs py-1.5 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        <span>Summer Sale Live! Get 20% OFF with code <strong>SUMMER20</strong> on orders over $100</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight shrink-0">
            <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="gradient-text font-black text-2xl">AURA</span>
          </Link>

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link
              href="/"
              className={`hover:text-indigo-400 transition-colors ${pathname === '/' ? 'text-indigo-400 font-semibold' : ''}`}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className={`hover:text-indigo-400 transition-colors ${pathname.startsWith('/shop') ? 'text-indigo-400 font-semibold' : ''}`}
            >
              Shop Catalog
            </Link>
            
            {/* Category Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-indigo-400 transition-colors py-2">
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="absolute top-full left-0 hidden group-hover:block w-48 py-2 glass-panel rounded-xl shadow-2xl border border-slate-700/60 z-50">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/shop?category=${cat.slug}`}
                    className="block px-4 py-2 text-xs hover:bg-indigo-600/20 hover:text-indigo-300 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold px-2.5 py-1 bg-amber-500/10 rounded-lg border border-amber-500/30"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-xs relative">
            <input
              type="text"
              placeholder="Search products, brands, SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-full py-1.5 pl-9 pr-4 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          {/* Action Icons & User Menu */}
          <div className="flex items-center gap-3">
            {/* Wishlist */}
            <Link
              href="/dashboard/wishlist"
              className="relative p-2 rounded-xl text-slate-300 hover:text-pink-400 hover:bg-slate-800/60 transition-all"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart */}
            <Link
              href="/cart"
              className="relative p-2 rounded-xl text-slate-300 hover:text-indigo-400 hover:bg-slate-800/60 transition-all flex items-center gap-2"
              title="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-lg">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-slate-300">Cart</span>
            </Link>

            {/* Account Dropdown */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-200 hover:bg-slate-700/80 transition-all"
                >
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xs text-white uppercase">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden md:inline text-xs font-medium max-w-[100px] truncate">{user.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 py-2 glass-panel rounded-xl shadow-2xl border border-slate-700/80 z-50">
                    <div className="px-4 py-2 border-b border-slate-800/80">
                      <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-slate-300 hover:bg-indigo-600/20 hover:text-indigo-300"
                    >
                      My Profile & Orders
                    </Link>
                    <Link
                      href="/dashboard/wishlist"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-xs text-slate-300 hover:bg-indigo-600/20 hover:text-indigo-300"
                    >
                      My Wishlist
                    </Link>
                    {user.role === 'ADMIN' && (
                      <Link
                        href="/admin"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-xs text-amber-400 hover:bg-amber-500/20 font-semibold"
                      >
                        Admin Portal
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-red-500/10 flex items-center gap-2 border-t border-slate-800/80 mt-1"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/admin"
                  className="hidden sm:flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 rounded-lg border border-amber-500/30"
                  title="Admin Portal Access"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </Link>
                <Link
                  href="/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-white rounded-lg hover:bg-slate-800/60 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-3.5 py-1.5 text-xs font-semibold text-white gradient-btn rounded-xl shadow-md shadow-indigo-500/20"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800/80 glass-panel px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 pl-9 pr-4 text-xs text-white"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-indigo-400"
          >
            Home
          </Link>
          <Link
            href="/shop"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-200 hover:text-indigo-400"
          >
            Shop Catalog
          </Link>
          <div className="py-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Categories</span>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800/60 text-xs text-slate-300 hover:bg-indigo-600/30"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {user?.role === 'ADMIN' && (
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-bold text-amber-400"
            >
              Admin Dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
