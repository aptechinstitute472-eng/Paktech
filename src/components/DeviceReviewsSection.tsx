import { FormEvent, useMemo, useState } from 'react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { CITIES } from '../data/listings';
import { getListingReviewStats } from '../data/reviews';
import { CityName, DeviceReview } from '../types/marketplace';

interface DeviceReviewsSectionProps {
  listingId: string;
  sellerName: string;
  reviews: DeviceReview[];
  onAddReview: (review: DeviceReview) => void;
}

function StarDisplay({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  const rounded = Math.round(rating);

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${iconClass} ${
            star <= rounded ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
          }`}
        />
      ))}
    </div>
  );
}

function StarPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
}) {
  return (
    <div>
      <span className="block text-xs font-semibold text-slate-700 mb-1.5">{label}</span>
      <div className="inline-flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            aria-label={`Rate ${label} ${star} out of 5`}
            className="p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Star
              className={`w-5 h-5 ${
                star <= value ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
              }`}
            />
          </button>
        ))}
        <span className="ml-2 text-xs font-mono-tabular font-semibold text-slate-700">
          {value}/5
        </span>
      </div>
    </div>
  );
}

export function DeviceReviewsSection({
  listingId,
  sellerName,
  reviews,
  onAddReview,
}: DeviceReviewsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [filterRating, setFilterRating] = useState<'all' | '5' | '4' | 'low'>('all');

  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCity, setReviewerCity] = useState<CityName>('Lahore');
  const [sellerRating, setSellerRating] = useState(5);
  const [conditionRating, setConditionRating] = useState(5);
  const [verifiedPurchase, setVerifiedPurchase] = useState(true);
  const [comment, setComment] = useState('');

  const listingReviews = useMemo(
    () => reviews.filter((r) => r.listingId === listingId),
    [reviews, listingId]
  );

  const stats = useMemo(
    () => getListingReviewStats(listingId, reviews),
    [listingId, reviews]
  );

  const filteredReviews = useMemo(() => {
    if (filterRating === 'all') return listingReviews;
    if (filterRating === '5') return listingReviews.filter((r) => r.overallRating >= 4.5);
    if (filterRating === '4') {
      return listingReviews.filter((r) => r.overallRating >= 3.5 && r.overallRating < 4.5);
    }
    return listingReviews.filter((r) => r.overallRating < 3.5);
  }, [listingReviews, filterRating]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !comment.trim()) return;

    const overallRating = Number(((sellerRating + conditionRating) / 2).toFixed(1));
    const newReview: DeviceReview = {
      id: `REV-${Math.floor(1000 + Math.random() * 9000)}`,
      listingId,
      reviewerName: reviewerName.trim(),
      reviewerCity,
      overallRating,
      sellerRating,
      conditionAccuracyRating: conditionRating,
      comment: comment.trim(),
      createdAt: '23 Nov 2026',
      verifiedPurchase,
    };

    onAddReview(newReview);
    setReviewerName('');
    setComment('');
    setSellerRating(5);
    setConditionRating(5);
    setShowForm(false);
  };

  return (
    <div className="border border-slate-200 rounded-lg bg-white overflow-hidden">
      {/* Section Header */}
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            Buyer Reviews &amp; Seller Ratings
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Feedback on {sellerName} and device condition accuracy
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="px-3.5 py-2 text-xs font-semibold bg-[#0F1B2E] hover:bg-[#192D4D] text-white rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
        >
          <MessageSquarePlus className="w-3.5 h-3.5" />
          <span>{showForm ? 'Cancel Review' : 'Write a Review'}</span>
        </button>
      </div>

      {/* Aggregate Rating Summary */}
      {stats.reviewCount > 0 ? (
        <div className="p-5 bg-slate-50 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-4 space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="font-mono-tabular text-3xl font-bold text-slate-900">
                {stats.averageRating.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500 font-mono-tabular">/ 5.0</span>
            </div>
            <StarDisplay rating={stats.averageRating} size="md" />
            <p className="text-xs text-slate-600 tabular-nums pt-0.5">
              Based on {stats.reviewCount} customer {stats.reviewCount === 1 ? 'review' : 'reviews'}
            </p>
          </div>

          <div className="sm:col-span-8 space-y-3 text-xs">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-slate-700">
                  Seller Communication &amp; Honesty
                </span>
                <span className="font-mono-tabular font-bold text-slate-900">
                  {stats.avgSellerRating.toFixed(1)} / 5.0
                </span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F7B47] rounded-full"
                  style={{ width: `${(stats.avgSellerRating / 5) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-slate-700">
                  Device Condition Accuracy
                </span>
                <span className="font-mono-tabular font-bold text-slate-900">
                  {stats.avgConditionRating.toFixed(1)} / 5.0
                </span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F1B2E] rounded-full"
                  style={{ width: `${(stats.avgConditionRating / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
          No buyer reviews submitted for this listing yet. Be the first to review the seller and device condition.
        </div>
      )}

      {/* Write a Review Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="p-5 bg-[#F8FAFC] border-b border-slate-200 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rev-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Your Name
              </label>
              <input
                id="rev-name"
                type="text"
                required
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Hamza Tariq"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>

            <div>
              <label htmlFor="rev-city" className="block text-xs font-semibold text-slate-700 mb-1">
                City
              </label>
              <select
                id="rev-city"
                value={reviewerCity}
                onChange={(e) => setReviewerCity(e.target.value as CityName)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <StarPicker
              label="Seller Experience"
              value={sellerRating}
              onChange={setSellerRating}
            />
            <StarPicker
              label="Device Condition Accuracy"
              value={conditionRating}
              onChange={setConditionRating}
            />
          </div>

          <div>
            <label htmlFor="rev-comment" className="block text-xs font-semibold text-slate-700 mb-1">
              Review Feedback (Seller &amp; Condition)
            </label>
            <textarea
              id="rev-comment"
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Did battery health, screen, box, and PTA status match the ad? How was the seller?"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedPurchase}
                onChange={(e) => setVerifiedPurchase(e.target.checked)}
                className="w-4 h-4 accent-[#0F7B47]"
              />
              <span>I inspected or purchased this device</span>
            </label>

            <button
              type="submit"
              className="px-4 py-2 bg-[#0F7B47] hover:bg-[#0B6138] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              Submit Review
            </button>
          </div>
        </form>
      )}

      {/* Rating Filter Controls + Review Feed */}
      {listingReviews.length > 0 && (
        <div>
          <div className="px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilterRating('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                filterRating === 'all'
                  ? 'bg-[#0F1B2E] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              All ({listingReviews.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterRating('5')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                filterRating === '5'
                  ? 'bg-[#0F1B2E] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              5 Stars
            </button>
            <button
              type="button"
              onClick={() => setFilterRating('4')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                filterRating === '4'
                  ? 'bg-[#0F1B2E] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              4 Stars
            </button>
            <button
              type="button"
              onClick={() => setFilterRating('low')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                filterRating === 'low'
                  ? 'bg-[#0F1B2E] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              3 Stars &amp; Below
            </button>
          </div>

          {filteredReviews.length === 0 ? (
            <div className="p-5 text-xs text-slate-500">
              No reviews match this rating filter.
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {filteredReviews.map((rev) => (
                <div key={rev.id} className="p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-900">{rev.reviewerName}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600">{rev.reviewerCity}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">{rev.createdAt}</span>
                      {rev.verifiedPurchase && (
                        <>
                          <span className="text-slate-400">·</span>
                          <span className="font-semibold text-[#0F7B47]">
                            Verified Meetup / Buyer
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <StarDisplay rating={rev.overallRating} />
                      <span className="font-mono-tabular text-xs font-bold text-slate-900">
                        {rev.overallRating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">{rev.comment}</p>

                  <p className="text-xs text-slate-500 font-mono-tabular">
                    Seller Rating: {rev.sellerRating}/5 · Condition Accuracy: {rev.conditionAccuracyRating}/5
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
