import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { formatPkr } from '../data/listings';
import { getListingReviewStats } from '../data/reviews';
import { DeviceListing, DeviceReview } from '../types/marketplace';
import { DeviceImage } from './DeviceImage';
import { DeviceReviewsSection } from './DeviceReviewsSection';
import { PriceHistoryChart } from './PriceHistoryChart';

interface DeviceDetailModalProps {
  listing: DeviceListing | null;
  reviews: DeviceReview[];
  onAddReview: (review: DeviceReview) => void;
  onClose: () => void;
  onBookInspectionForDevice: (listing: DeviceListing) => void;
  onVerifyDevice: (listing: DeviceListing) => void;
}

export function DeviceDetailModal({
  listing,
  reviews,
  onAddReview,
  onClose,
  onBookInspectionForDevice,
  onVerifyDevice,
}: DeviceDetailModalProps) {
  const [showPhone, setShowPhone] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [offerSubmitted, setOfferSubmitted] = useState(false);

  useEffect(() => {
    setShowPhone(false);
    setOfferAmount('');
    setBuyerPhone('');
    setOfferSubmitted(false);
  }, [listing?.id]);

  const reviewStats = useMemo(
    () => (listing ? getListingReviewStats(listing.id, reviews) : null),
    [listing, reviews]
  );

  if (!listing) return null;

  const handleOfferSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!offerAmount.trim() || !buyerPhone.trim()) return;
    setOfferSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div className="bg-white rounded-xl max-w-[1040px] w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 font-mono-tabular">
              Ad ID: {listing.id} · Posted {listing.postedAt}
            </p>
            <h2
              id="detail-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate"
            >
              {listing.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Close device details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Photo + Seller Contact + Offer */}
          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
              <DeviceImage
                src={listing.imageUrl}
                alt={listing.title}
                category={listing.category}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Contiguous Price & Seller Action Box */}
            <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-4">
              <div>
                <span className="text-xs font-medium text-slate-500">Asking Price</span>
                <p className="font-mono-tabular text-2xl font-bold text-[#0F7B47] mt-0.5">
                  {formatPkr(listing.pricePkr)}
                </p>
              </div>

              <div className="text-sm text-slate-700 space-y-1.5 border-t border-slate-200 pt-3">
                <p className="font-semibold text-slate-900">{listing.sellerName}</p>
                <p className="flex items-center gap-1.5 text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>
                    {listing.area}, {listing.city}
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  {listing.verifiedSeller ? 'CNIC & Phone Verified Seller' : 'Standard Registered Seller'}
                </p>
                {reviewStats && reviewStats.reviewCount > 0 && (
                  <p className="flex items-center gap-1.5 text-xs text-slate-700 tabular-nums pt-0.5">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span className="font-semibold text-slate-900">
                      {reviewStats.avgSellerRating.toFixed(1)}/5 Seller Rating
                    </span>
                    <span className="text-slate-500">
                      ({reviewStats.reviewCount} {reviewStats.reviewCount === 1 ? 'review' : 'reviews'})
                    </span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowPhone((prev) => !prev)}
                className="w-full py-2.5 px-4 bg-[#0F7B47] hover:bg-[#0B6138] text-white text-sm font-semibold rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span className="font-mono-tabular">
                  {showPhone ? listing.sellerPhone : 'Show Seller Phone Number'}
                </span>
              </button>

              {!offerSubmitted ? (
                <form onSubmit={handleOfferSubmit} className="pt-3 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs font-semibold text-slate-700">Send Direct Offer</p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min="10000"
                      required
                      value={offerAmount}
                      onChange={(e) => setOfferAmount(e.target.value)}
                      placeholder="Offer (PKR)"
                      className="px-3 py-2 text-sm border border-slate-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                    />
                    <input
                      type="tel"
                      required
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="px-3 py-2 text-sm border border-slate-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 px-4 bg-[#0F1B2E] hover:bg-[#192D4D] text-white text-xs font-semibold rounded transition-colors cursor-pointer"
                  >
                    Submit Offer to Seller
                  </button>
                </form>
              ) : (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-900">
                  Offer of <span className="font-mono-tabular font-semibold">{formatPkr(Number(offerAmount))}</span> sent to {listing.sellerName}. They will contact you on {buyerPhone}.
                </div>
              )}
            </div>

            {/* Quick Verification CTA */}
            <div className="border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">IMEI / Serial Reference</p>
                <p className="text-xs text-slate-500 font-mono-tabular mt-0.5">
                  {listing.imeiOrSerialMasked}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onVerifyDevice(listing)}
                className="px-3 py-2 text-xs font-semibold border border-slate-300 hover:border-slate-400 text-slate-800 rounded transition-colors cursor-pointer whitespace-nowrap"
              >
                Check PTA / Serial
              </button>
            </div>
          </div>

          {/* Right Column: Specs + 120-Point PakTech Inspection Report */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                Device Specifications
              </h3>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 border border-slate-200 rounded-lg p-4 bg-white text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Condition</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">
                    {listing.conditionType === 'new' ? 'Brand New (Sealed)' : `Used (${listing.conditionGrade})`}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Storage</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{listing.storage}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Processor / RAM</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{listing.ramOrChip}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Battery Health</dt>
                  <dd className="font-medium text-slate-900 mt-0.5 tabular-nums">
                    {listing.batteryHealth}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">PTA Status</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">{listing.ptaStatus}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Accessories &amp; Warranty</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">
                    {listing.accessories} · {listing.warranty}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                Seller Notes
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{listing.description}</p>
            </div>

            {/* 30-Day Price History Chart */}
            <PriceHistoryChart listing={listing} />

            {/* 120-Point Inspection Report Section */}
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              {listing.pakTechInspected && listing.inspectionReport ? (
                <div>
                  <div className="bg-[#0F1B2E] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <h3 className="font-display text-base font-bold">
                          Elect.PK 120-Point Inspection Report
                        </h3>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        Report {listing.inspectionReport.reportId} · {listing.inspectionReport.inspectedBy} · {listing.inspectionReport.inspectionCenter}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono-tabular text-2xl font-bold text-emerald-400">
                        {listing.inspectionReport.overallScore.toFixed(1)}/10
                      </span>
                      <p className="text-xs text-slate-300">
                        Grade {listing.inspectionReport.grade} · {listing.inspectionReport.inspectedAt}
                      </p>
                    </div>
                  </div>

                  {/* Core Verification Summary Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50 border-b border-slate-200 text-xs">
                    <div className="p-3 flex items-center gap-2 text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#0F7B47] shrink-0" />
                      <span>Original Parts Verified</span>
                    </div>
                    <div className="p-3 flex items-center gap-2 text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#0F7B47] shrink-0" />
                      <span>
                        {listing.category === 'mobile'
                          ? 'Factory Water Seal Intact'
                          : 'Zero Logic Board Rework'}
                      </span>
                    </div>
                    <div className="p-3 flex items-center gap-2 text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#0F7B47] shrink-0" />
                      <span>IMEI / Serial Matched</span>
                    </div>
                  </div>

                  {/* Detailed Inspection Categories */}
                  <div className="divide-y divide-slate-200">
                    {listing.inspectionReport.categories.map((cat) => (
                      <div key={cat.name} className="p-4">
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <h4 className="text-sm font-semibold text-slate-900">{cat.name}</h4>
                          <span className="font-mono-tabular text-xs font-bold text-[#0F7B47]">
                            {cat.score.toFixed(1)} / 10
                          </span>
                        </div>
                        <div className="space-y-2">
                          {cat.checks.map((item) => (
                            <div
                              key={item.label}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                            >
                              <span className="font-medium text-slate-800">{item.label}</span>
                              <span className="text-slate-600">
                                <span
                                  className={`font-semibold mr-1.5 ${
                                    item.status === 'Pass'
                                      ? 'text-[#0F7B47]'
                                      : 'text-amber-700'
                                  }`}
                                >
                                  [{item.status}]
                                </span>
                                {item.detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-base">
                      <ClipboardCheck className="w-5 h-5 text-[#B71C1C]" />
                      <span>Not Yet Inspected by Elect.PK</span>
                    </div>
                    <p className="text-xs text-slate-600 max-w-md leading-relaxed">
                      Protect your purchase. Book an Elect.PK 120-point engineer inspection before paying the seller—available at our city labs or doorstep.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookInspectionForDevice(listing)}
                    className="px-4 py-2.5 bg-[#0F7B47] hover:bg-[#0B6138] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book Inspection for This Device
                  </button>
                </div>
              )}
            </div>

            {/* Buyer Reviews & Seller Ratings */}
            <DeviceReviewsSection
              listingId={listing.id}
              sellerName={listing.sellerName}
              reviews={reviews}
              onAddReview={onAddReview}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
