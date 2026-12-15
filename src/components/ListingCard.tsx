import { Bookmark, CheckCircle2, Scale, ShieldCheck, Star } from 'lucide-react';
import { CATEGORY_LABELS, formatPkr } from '../data/listings';
import { DeviceListing, ListingReviewStats, MarketplaceMode } from '../types/marketplace';
import { DeviceImage } from './DeviceImage';

interface ListingCardProps {
  listing: DeviceListing;
  activeMode: MarketplaceMode;
  reviewStats?: ListingReviewStats;
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onSelect: (listing: DeviceListing) => void;
}

export function ListingCard({
  listing,
  activeMode,
  reviewStats,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onSelect,
}: ListingCardProps) {
  return (
    <article className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Studio Image (4:3) */}
      <div
        onClick={() => onSelect(listing)}
        className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
      >
        <DeviceImage
          src={listing.imageUrl}
          alt={listing.title}
          category={listing.category}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {listing.pakTechInspected && listing.inspectionReport && (
          <div className="absolute bottom-2.5 left-2.5 bg-[#0F1B2E]/90 backdrop-blur-xs text-white px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1.5 tabular-nums">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              Elect.PK Inspected {listing.inspectionReport.overallScore.toFixed(1)}/10
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          {/* Clean unboxed metadata with typographic separators */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">
              {listing.conditionType === 'new' ? 'Brand New' : 'Used'} · {listing.brand} ·{' '}
              {CATEGORY_LABELS[listing.category]}
            </span>
            <span>{listing.postedAt}</span>
          </div>

          <h3
            onClick={() => onSelect(listing)}
            className="mt-1 font-display text-base font-semibold text-slate-900 leading-snug line-clamp-2 cursor-pointer hover:text-[#B71C1C] transition-colors"
          >
            {listing.title}
          </h3>

          <p className="mt-2 font-mono-tabular text-lg font-bold text-[#0F7B47]">
            {formatPkr(listing.pricePkr)}
          </p>

          {/* Unboxed metadata with typographic separators */}
          <div className="mt-2 text-xs text-slate-600 space-y-1">
            <p className="truncate">
              {listing.city}, {listing.area}
            </p>
            <p className="truncate tabular-nums">
              {listing.storage} · Battery {listing.batteryHealth.split(' ')[0]} · {listing.ptaStatus}
            </p>
            {reviewStats && reviewStats.reviewCount > 0 ? (
              <p className="flex items-center gap-1.5 text-slate-700 tabular-nums pt-0.5">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                <span className="font-semibold text-slate-900">
                  {reviewStats.averageRating.toFixed(1)}
                </span>
                <span className="text-slate-500">
                  ({reviewStats.reviewCount} {reviewStats.reviewCount === 1 ? 'review' : 'reviews'}) · Seller {reviewStats.avgSellerRating.toFixed(1)}
                </span>
              </p>
            ) : (
              <p className="text-slate-400 pt-0.5">No customer reviews yet</p>
            )}
          </div>

          {/* Mode-specific inline proof lines */}
          {activeMode === 'inspection' && listing.inspectionReport && (
            <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs text-slate-700 space-y-0.5 tabular-nums">
              <p className="font-semibold text-[#0F7B47]">
                Report {listing.inspectionReport.reportId} · Grade {listing.inspectionReport.grade}
              </p>
              <p className="text-slate-500 truncate">
                {listing.inspectionReport.inspectedBy} · {listing.inspectionReport.inspectionCenter}
              </p>
            </div>
          )}

          {activeMode === 'verified' && (
            <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs text-slate-700 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
              <span className="truncate font-medium text-slate-800">
                CNIC Verified · {listing.ptaStatus} · {listing.imeiOrSerialMasked}
              </span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect(listing)}
            className="flex-1 py-2 px-3 bg-[#0F1B2E] hover:bg-[#1A2D4D] text-white text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            {listing.pakTechInspected ? 'View Report & Details' : 'View Details'}
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(listing.id)}
            aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
            title={isCompared ? 'Remove from Compare' : 'Compare Device'}
            className={`p-2 rounded border text-xs font-medium transition-colors cursor-pointer ${
              isCompared
                ? 'bg-[#0F1B2E] border-[#0F1B2E] text-white'
                : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <Scale className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(listing.id)}
            aria-label={isSaved ? 'Remove from saved ads' : 'Save ad'}
            title={isSaved ? 'Saved' : 'Save Ad'}
            className={`p-2 rounded border text-xs font-medium transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#B71C1C] border-[#B71C1C] text-white'
                : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </article>
  );
}
