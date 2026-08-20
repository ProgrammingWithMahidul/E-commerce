'use client';

import React, { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  RefreshCw,
  Minus,
  Plus,
  Check,
  Star,
  MessageSquare,
  ChevronRight,
  Zap,
} from 'lucide-react';
import StarRating from '@/components/product/StarRating';
import ProductCard from '@/components/product/ProductCard';
import { DemoProduct, DemoReview } from '@/lib/demo-data';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();

  const [product, setProduct] = useState<DemoProduct | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<DemoProduct[]>([]);
  const [reviews, setReviews] = useState<DemoReview[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
  const [wishlisted, setWishlisted] = useState(false);

  // New Review Form State
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, [slug]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${slug}`);
      if (!res.ok) {
        setProduct(null);
        return;
      }
      const data: DemoProduct = await res.json();
      setProduct(data);
      if (data.images?.[0]?.url) {
        setSelectedImage(data.images[0].url);
      }

      // Fetch Reviews
      const revRes = await fetch(`/api/reviews?productId=${data.id}`);
      if (revRes.ok) {
        const revData = await revRes.json();
        setReviews(revData);
      }

      // Fetch Related Products in same category
      const relRes = await fetch(`/api/products?category=${data.categoryId}&limit=4`);
      if (relRes.ok) {
        const relData = await relRes.json();
        setRelatedProducts((relData.products || []).filter((p: DemoProduct) => p.id !== data.id));
      }
    } catch (err) {
      console.error('Error loading product details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (buyNow: boolean = false) => {
    if (!product || product.stock === 0) return;

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity }),
      });

      if (res.ok) {
        toast.success(`Added ${quantity} x "${product.name}" to cart!`);
        window.dispatchEvent(new Event('cart-updated'));
        if (buyNow) {
          router.push('/cart');
        }
      } else {
        toast.error('Failed to add item to cart');
      }
    } catch {
      toast.error('Cart action failed');
    }
  };

  const handleToggleWishlist = async () => {
    if (!product) return;
    try {
      const res = await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      const data = await res.json();
      setWishlisted(data.isWishlisted);
      toast.success(data.isWishlisted ? 'Added to Wishlist' : 'Removed from Wishlist');
    } catch {
      toast.error('Wishlist update failed');
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !newComment.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          rating: newRating,
          comment: newComment,
        }),
      });

      if (res.ok) {
        toast.success('Thank you! Your product review has been posted.');
        setNewComment('');
        fetchProductDetails();
      } else {
        toast.error('Failed to post review');
      }
    } catch {
      toast.error('Review submission error');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-96 rounded-3xl bg-slate-900 animate-pulse border border-slate-800" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Product Not Found</h2>
        <p className="text-slate-400 text-xs">The requested product could not be located in our catalog.</p>
        <Link href="/shop" className="gradient-btn px-6 py-2.5 rounded-xl text-xs font-bold text-white inline-block">
          Return to Shop
        </Link>
      </div>
    );
  }

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb Trail */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-indigo-400">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop" className="hover:text-indigo-400">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full rounded-3xl overflow-hidden glass-panel border border-slate-800 bg-slate-900">
            <img
              src={selectedImage || product.images?.[0]?.url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Thumbnail switcher */}
          {product.images && product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(img.url)}
                  className={`w-20 h-20 rounded-xl overflow-hidden glass-panel border transition-all shrink-0 ${
                    selectedImage === img.url ? 'border-indigo-500 ring-2 ring-indigo-500/40' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.alt || product.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Buying Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                {product.categoryName || 'General'}
              </span>
              <span className="text-slate-400 font-mono">SKU: {product.sku}</span>
            </div>

            <h1 className="text-3xl font-extrabold text-white leading-tight">{product.name}</h1>
          </div>

          {/* Star Rating & Review Count */}
          <div className="flex items-center gap-4 py-2 border-y border-slate-800/80">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue size={18} />
            <span className="text-slate-600">|</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
              <Check className="w-4 h-4" />
              Verified Authentic
            </span>
          </div>

          {/* Price & Stock */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-white">
                {formatCurrency(product.discountPrice ?? product.price)}
              </span>
              {hasDiscount && (
                <span className="text-base text-slate-500 line-through">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            <div>
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  In Stock ({product.stock} units available)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{product.description}</p>

          {/* Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-4">
              <label className="text-xs font-bold text-slate-300 uppercase">Quantity:</label>
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={product.stock === 0}
                  className="p-2.5 text-slate-400 hover:text-white"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-bold text-xs text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={product.stock === 0}
                  className="p-2.5 text-slate-400 hover:text-white"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => handleAddToCart(false)}
                disabled={product.stock === 0}
                className="gradient-btn px-6 py-3.5 rounded-2xl font-bold text-xs text-white flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add To Cart</span>
              </button>

              <button
                onClick={() => handleAddToCart(true)}
                disabled={product.stock === 0}
                className="px-6 py-3.5 rounded-2xl font-bold text-xs text-indigo-300 bg-indigo-600/20 border border-indigo-500/40 hover:bg-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Zap className="w-4 h-4 text-indigo-400" />
                <span>Buy Now</span>
              </button>
            </div>

            <button
              onClick={handleToggleWishlist}
              className={`w-full py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                wishlisted
                  ? 'bg-pink-600/20 text-pink-400 border-pink-500/40'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-pink-500 text-pink-500' : ''}`} />
              <span>{wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
            </button>
          </div>

          {/* Guarantee Badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-[11px] text-slate-400 text-center">
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <Truck className="w-4 h-4 text-indigo-400 mx-auto mb-1" />
              <span>Fast Shipping</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <ShieldCheck className="w-4 h-4 text-purple-400 mx-auto mb-1" />
              <span>2 Year Warranty</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
              <RefreshCw className="w-4 h-4 text-pink-400 mx-auto mb-1" />
              <span>30-Day Return</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Specifications vs Customer Reviews */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex border-b border-slate-800 gap-6">
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 font-bold text-sm transition-all border-b-2 ${
              activeTab === 'specs' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 font-bold text-sm transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'reviews' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            <span>Customer Reviews</span>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-xs font-mono">{reviews.length}</span>
          </button>
        </div>

        {activeTab === 'specs' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specifications ? (
              Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="flex justify-between py-2 px-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                  <span className="text-slate-400 font-medium">{key}</span>
                  <span className="text-white font-semibold">{val}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400">Standard specifications apply.</p>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Post Review Form */}
            <form onSubmit={handleSubmitReview} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>Write a Product Review</span>
              </h4>

              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-slate-300">Your Rating:</label>
                <StarRating rating={newRating} interactive onRate={(r) => setNewRating(r)} size={20} />
              </div>

              <textarea
                rows={3}
                placeholder="Share your experience regarding performance, build quality, and value..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />

              <button
                type="submit"
                disabled={submittingReview}
                className="gradient-btn px-5 py-2.5 rounded-xl text-xs font-bold text-white disabled:opacity-50"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>

            {/* Review List */}
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{rev.userName}</span>
                    <StarRating rating={rev.rating} size={12} />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6">
          <h3 className="text-xl font-bold text-white">Related Products</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
