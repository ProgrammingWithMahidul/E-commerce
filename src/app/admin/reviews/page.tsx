'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, Trash2, Star } from 'lucide-react';
import StarRating from '@/components/product/StarRating';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/reviews?admin=true');
      const data = await res.json();
      if (Array.isArray(data)) setReviews(data);
    } catch {
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (id: string) => {
    try {
      await fetch(`/api/reviews?id=${id}`, { method: 'DELETE' });
      toast.success('Review deleted');
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch {}
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-black text-white">Review Moderation</h1>
        <p className="text-xs text-slate-400 mt-1">Moderate customer product ratings, feedback, and testimonials</p>
      </div>

      <div className="glass-panel rounded-3xl border border-slate-800 p-6 space-y-4">
        {reviews.length === 0 ? (
          <p className="text-xs text-slate-400 py-8 text-center">No reviews found.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-xs text-white">{rev.userName}</span>
                    <span className="text-[10px] text-slate-400 ml-2">{formatDate(rev.createdAt)}</span>
                  </div>
                  <StarRating rating={rev.rating} size={14} />
                </div>
                <p className="text-xs text-slate-300 italic">{rev.comment}</p>
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleDeleteReview(rev.id)}
                    className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Review</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
