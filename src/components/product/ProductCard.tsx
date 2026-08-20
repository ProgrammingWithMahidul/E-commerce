'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Heart, Eye, Check } from 'lucide-react';
import { DemoProduct } from '@/lib/demo-data';
import { formatCurrency } from '@/lib/utils';
import StarRating from './StarRating';
import { toast } from 'sonner';

interface ProductCardProps {
  product: DemoProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const mainImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice!) / product.price) * 100)
    : 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock === 0) {
      toast.error('This product is out of stock.');
      return;
    }

    setAdding(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      });

      if (res.ok) {
        setAdded(true);
        toast.success(`Added "${product.name}" to cart!`);
        window.dispatchEvent(new Event('cart-updated'));
        setTimeout(() => setAdded(false), 2000);
      } else {
        toast.error('Failed to add product to cart');
      }
    } catch {
      toast.error('Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      const data = await res.json();
      setWishlisted(data.isWishlisted);
      toast.success(data.isWishlisted ? 'Added to Wishlist' : 'Removed from Wishlist');
      window.dispatchEvent(new Event('cart-updated'));
    } catch {
      toast.error('Failed to update wishlist');
    }
  };

  return (
    <div className="group relative glass-card rounded-2xl overflow-hidden flex flex-col h-full border border-slate-800/80 hover:border-indigo-500/40">
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-900">
        <Link href={`/products/${product.slug}`}>
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white bg-gradient-to-r from-pink-600 to-rose-600 rounded-lg shadow-md">
              -{discountPercent}% OFF
            </span>
          )}
          {product.isFeatured && (
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-950/80 border border-amber-500/40 rounded-lg">
              Featured
            </span>
          )}
          {product.stock === 0 && (
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-red-300 bg-red-950/90 border border-red-500/40 rounded-lg">
              Out of Stock
            </span>
          )}
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-90 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleToggleWishlist}
            className={`p-2 rounded-xl glass-panel text-slate-300 hover:text-pink-400 transition-all ${
              wishlisted ? 'bg-pink-600/30 text-pink-400 border-pink-500/50' : ''
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-pink-500 text-pink-500' : ''}`} />
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="p-2 rounded-xl glass-panel text-slate-300 hover:text-indigo-400 transition-all"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Category & Brand */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-1.5">
            <span>{product.categoryName || 'General'}</span>
            {product.brandName && <span className="text-indigo-400">{product.brandName}</span>}
          </div>

          {/* Title */}
          <Link href={`/products/${product.slug}`} className="block group-hover:text-indigo-400 transition-colors">
            <h3 className="font-semibold text-sm text-slate-100 line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        <div>
          {/* Ratings */}
          <div className="mb-3">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue />
          </div>

          {/* Pricing & Add to Cart */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-white">
                  {formatCurrency(product.discountPrice ?? product.price)}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-slate-500 line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={adding || product.stock === 0}
              className={`p-2.5 rounded-xl font-semibold text-xs flex items-center gap-1.5 transition-all ${
                product.stock === 0
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : added
                  ? 'bg-emerald-600 text-white'
                  : 'gradient-btn text-white shadow-lg shadow-indigo-500/20'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span className="hidden sm:inline">Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden sm:inline">Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
