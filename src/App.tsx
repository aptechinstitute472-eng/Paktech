import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Mail,
  RotateCcw,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { CompareDrawer } from './components/CompareDrawer';
import { DeviceDetailModal } from './components/DeviceDetailModal';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { InspectionBookingModal } from './components/InspectionBookingModal';
import { ListingCard } from './components/ListingCard';
import { PostAdModal } from './components/PostAdModal';
import { PtaVerifyModal } from './components/PtaVerifyModal';
import { ServicesStrip } from './components/ServicesStrip';
import {
  BRANDS,
  CATEGORY_PLURAL_LABELS,
  CITIES,
  INITIAL_LISTINGS,
} from './data/listings';
import { getListingReviewStats, INITIAL_REVIEWS } from './data/reviews';
import {
  CityName,
  ConditionType,
  DeviceCategory,
  DeviceListing,
  DeviceReview,
  InspectionBooking,
  MarketplaceMode,
} from './types/marketplace';

const STORAGE_KEYS = {
  listings: 'electpk_listings_v3',
  saved: 'electpk_saved_v3',
  compare: 'electpk_compare_v3',
  bookings: 'electpk_bookings_v3',
  reviews: 'electpk_reviews_v3',
};

type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'score_desc';

export default function App() {
  const [listings, setListings] = useState<DeviceListing[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.listings);
      return saved ? (JSON.parse(saved) as DeviceListing[]) : INITIAL_LISTINGS;
    } catch {
      return INITIAL_LISTINGS;
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.saved);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.compare);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<InspectionBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.bookings);
      return saved ? (JSON.parse(saved) as InspectionBooking[]) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<DeviceReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.reviews);
      return saved ? (JSON.parse(saved) as DeviceReview[]) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Filter, Condition & Mode state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | DeviceCategory>('all');
  const [selectedCondition, setSelectedCondition] = useState<'all' | ConditionType>('all');
  const [activeMode, setActiveMode] = useState<MarketplaceMode>('browse');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Modals & Drawers
  const [activeListing, setActiveListing] = useState<DeviceListing | null>(null);
  const [postAdOpen, setPostAdOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [verifyPrefill, setVerifyPrefill] = useState('');

  const [inspectionModal, setInspectionModal] = useState<{
    open: boolean;
    mode: 'inspection' | 'sell_for_me';
    deviceModel: string;
    category: DeviceCategory;
    city: CityName;
  }>({
    open: false,
    mode: 'inspection',
    deviceModel: '',
    category: 'mobile',
    city: 'Lahore',
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const listingsSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings));
    } catch {
      // ignore storage quota errors
    }
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  const showNotice = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4500);
  };

  const scrollToListings = () => {
    listingsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeaderCategory = (cat: 'all' | DeviceCategory) => {
    setSelectedCategory(cat);
    setSavedOnly(false);
    if (cat !== 'all') {
      scrollToListings();
    }
  };

  const handleActivateInspectionMode = () => {
    setActiveMode('inspection');
    setSavedOnly(false);
    scrollToListings();
  };

  const handleActivateVerifiedMode = () => {
    setActiveMode('verified');
    setSavedOnly(false);
    scrollToListings();
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showNotice('You can compare up to 3 devices at a time.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleCreateListing = (newListing: DeviceListing) => {
    setListings((prev) => [newListing, ...prev]);
    setSelectedCategory('all');
    setSelectedCondition('all');
    setActiveMode('browse');
    setSelectedCity('All');
    setSelectedBrand('All');
    setSavedOnly(false);
    showNotice(`Ad ${newListing.id} published to Elect.PK marketplace.`);
    scrollToListings();
  };

  const handleBookingConfirmed = (booking: InspectionBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleAddReview = (review: DeviceReview) => {
    setReviews((prev) => [review, ...prev]);
    showNotice('Thank you! Your review has been published.');
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCondition('all');
    setActiveMode('browse');
    setSelectedCity('All');
    setSelectedBrand('All');
    setMaxPrice('');
    setSavedOnly(false);
    setSortBy('newest');
  };

  const filteredListings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const maxBudget = maxPrice ? Number(maxPrice) : Infinity;

    const filtered = listings.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (selectedCondition !== 'all' && item.conditionType !== selectedCondition) return false;
      if (selectedCity !== 'All' && item.city !== selectedCity) return false;
      if (selectedBrand !== 'All' && item.brand !== selectedBrand) return false;
      if (item.pricePkr > maxBudget) return false;

      if (activeMode === 'inspection' && !item.pakTechInspected) return false;
      if (
        activeMode === 'verified' &&
        (!item.verifiedSeller ||
          (item.ptaStatus !== 'PTA Approved' && item.ptaStatus !== 'N/A (Exempt Device)'))
      ) {
        return false;
      }

      if (savedOnly && !savedIds.includes(item.id)) return false;

      if (query) {
        const haystack = `${item.title} ${item.brand} ${item.category} ${item.conditionType} ${item.city} ${item.area} ${item.ramOrChip} ${item.storage}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price_asc') return a.pricePkr - b.pricePkr;
      if (sortBy === 'price_desc') return b.pricePkr - a.pricePkr;
      if (sortBy === 'score_desc') {
        const scoreA = a.inspectionReport?.overallScore ?? 0;
        const scoreB = b.inspectionReport?.overallScore ?? 0;
        return scoreB - scoreA;
      }
      return 0;
    });
  }, [
    listings,
    searchQuery,
    selectedCategory,
    selectedCondition,
    activeMode,
    selectedCity,
    selectedBrand,
    maxPrice,
    savedOnly,
    savedIds,
    sortBy,
  ]);

  const compareItems = useMemo(
    () => listings.filter((item) => compareIds.includes(item.id)),
    [listings, compareIds]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCondition !== 'all' ||
    activeMode !== 'browse' ||
    selectedCity !== 'All' ||
    selectedBrand !== 'All' ||
    maxPrice !== '' ||
    savedOnly;

  const conditionPrefix =
    selectedCondition === 'new'
      ? 'Brand New '
      : selectedCondition === 'used'
        ? 'Used '
        : 'Used & New ';

  const categoryTitle =
    selectedCategory === 'all'
      ? 'Electronics'
      : CATEGORY_PLURAL_LABELS[selectedCategory];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-slate-900">
      <Header
        selectedCategory={selectedCategory}
        onSelectCategory={handleHeaderCategory}
        onOpenPostAd={() => setPostAdOpen(true)}
      />

      <main className="flex-1">
        <HeroSearch
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedCondition={selectedCondition}
          onConditionChange={setSelectedCondition}
          activeMode={activeMode}
          onModeChange={setActiveMode}
          onSearchSubmit={scrollToListings}
        />

        <ServicesStrip
          onOpenPostAd={() => setPostAdOpen(true)}
          onOpenSellForMe={() =>
            setInspectionModal({
              open: true,
              mode: 'sell_for_me',
              deviceModel: '',
              category: selectedCategory === 'all' ? 'mobile' : selectedCategory,
              city: 'Lahore',
            })
          }
          onOpenInspection={() =>
            setInspectionModal({
              open: true,
              mode: 'inspection',
              deviceModel: '',
              category: selectedCategory === 'all' ? 'mobile' : selectedCategory,
              city: 'Lahore',
            })
          }
          onOpenVerify={() => {
            setVerifyPrefill('');
            setVerifyOpen(true);
          }}
        />

        {/* Marketplace Catalog Section */}
        <section
          ref={listingsSectionRef}
          className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8"
        >
          {/* Active Mode Contextual Banner (Inspection Mode or Verified Mode) */}
          {activeMode === 'inspection' && (
            <div className="mb-6 bg-[#0F1B2E] text-white rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <h3 className="font-display text-base font-bold">
                    Inspection Mode Active — 120-Point Certified Devices
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  Showing devices with full Elect.PK lab diagnostics (OLED uniformity, battery cycles, water-seal vacuum test, and hardware stress score).
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setInspectionModal({
                      open: true,
                      mode: 'inspection',
                      deviceModel: '',
                      category: selectedCategory === 'all' ? 'mobile' : selectedCategory,
                      city: 'Lahore',
                    })
                  }
                  className="px-4 py-2 bg-[#0F7B47] hover:bg-[#0B6138] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book New Inspection
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('browse')}
                  className="px-3 py-2 border border-white/25 hover:bg-white/10 text-white text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Exit Mode
                </button>
              </div>
            </div>
          )}

          {activeMode === 'verified' && (
            <div className="mb-6 bg-[#0F1B2E] text-white rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
                  <h3 className="font-display text-base font-bold">
                    Verified Mode Active — CNIC Verified &amp; PTA Compliant
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  Showing only CNIC-verified sellers with DIRBS PTA-approved phones and exempt electronics. Run any IMEI or serial number check before buying.
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setVerifyPrefill('');
                    setVerifyOpen(true);
                  }}
                  className="px-4 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Verify IMEI / Serial
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('browse')}
                  className="px-3 py-2 border border-white/25 hover:bg-white/10 text-white text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Exit Mode
                </button>
              </div>
            </div>
          )}

          {/* Section Header + Inline Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F1B2E]">
                {conditionPrefix}
                {categoryTitle}
                {activeMode === 'inspection'
                  ? ' — Inspection Mode'
                  : activeMode === 'verified'
                    ? ' — Verified Mode'
                    : ''}
              </h2>
              <p className="text-sm text-slate-600 mt-1 tabular-nums">
                Showing {filteredListings.length}{' '}
                {filteredListings.length === 1 ? 'listing' : 'listings'}
                {selectedCity !== 'All' ? ` in ${selectedCity}` : ' across Pakistan'}
                {bookings.length > 0
                  ? ` · ${bookings.length} active inspection booking${bookings.length > 1 ? 's' : ''}`
                  : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Saved Ads Filter Button */}
              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`px-3 py-2 text-xs font-semibold rounded-md border flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  savedOnly
                    ? 'bg-[#B71C1C] border-[#B71C1C] text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={savedOnly ? 'currentColor' : 'none'} />
                <span>Saved ({savedIds.length})</span>
              </button>

              {/* Compare Trigger Button */}
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="px-3 py-2 text-xs font-semibold rounded-md border bg-white border-slate-300 text-slate-700 hover:border-slate-400 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap tabular-nums"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare ({compareIds.length}/3)</span>
              </button>

              {/* Sort Dropdown */}
              <label htmlFor="sort-listings" className="sr-only">
                Sort listings
              </label>
              <select
                id="sort-listings"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2 text-xs font-semibold bg-white border border-slate-300 rounded-md text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0F1B2E] cursor-pointer"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="score_desc">Sort: Highest Inspection Score</option>
                <option value="price_asc">Sort: Price Low to High</option>
                <option value="price_desc">Sort: Price High to Low</option>
              </select>
            </div>
          </div>

          {/* Condition + Mode + Brand Toolbar */}
          <div className="py-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Interactive Used / New & Mode Switcher */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-1 bg-slate-200/80 rounded-md">
                  <button
                    type="button"
                    onClick={() => setSelectedCondition('all')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      selectedCondition === 'all'
                        ? 'bg-white text-[#0F1B2E] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    All Conditions
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCondition('used')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      selectedCondition === 'used'
                        ? 'bg-white text-[#0F1B2E] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Used
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCondition('new')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      selectedCondition === 'new'
                        ? 'bg-white text-[#0F1B2E] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Brand New
                  </button>
                </div>

                <div className="inline-flex items-center p-1 bg-slate-200/80 rounded-md">
                  <button
                    type="button"
                    onClick={() => setActiveMode('browse')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      activeMode === 'browse'
                        ? 'bg-white text-[#0F1B2E] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Standard View
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode('inspection')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      activeMode === 'inspection'
                        ? 'bg-[#0F7B47] text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Inspection Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode('verified')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      activeMode === 'verified'
                        ? 'bg-[#1D4ED8] text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Verified Mode
                  </button>
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B71C1C] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {/* Brand Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedBrand('All')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedBrand === 'All'
                    ? 'bg-[#0F1B2E] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                All Brands
              </button>
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    selectedBrand === brand
                      ? 'bg-[#0F1B2E] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Listings Grid */}
          {filteredListings.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
              <p className="font-display text-lg font-bold text-slate-900">
                No matching electronics found
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing your category, city, brand, or condition filter—or post your own ad to list a device on Elect.PK.
              </p>
              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-4 py-2 text-sm font-semibold bg-[#0F1B2E] text-white rounded-md hover:bg-[#192D4D] transition-colors cursor-pointer"
                >
                  Show All Listings
                </button>
                <button
                  type="button"
                  onClick={() => setPostAdOpen(true)}
                  className="px-4 py-2 text-sm font-semibold border border-slate-300 text-slate-800 rounded-md hover:border-slate-400 transition-colors cursor-pointer"
                >
                  Post an Ad
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  activeMode={activeMode}
                  reviewStats={getListingReviewStats(listing.id, reviews)}
                  isSaved={savedIds.includes(listing.id)}
                  isCompared={compareIds.includes(listing.id)}
                  onToggleSave={handleToggleSave}
                  onToggleCompare={handleToggleCompare}
                  onSelect={setActiveListing}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer with Elect.PK Categories & Author Contact Info */}
      <footer className="bg-[#0F1B2E] text-slate-300 border-t border-white/10 mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="font-brand text-2xl font-bold tracking-[0.03em] leading-none text-white">
              Elect<span className="font-semibold text-[#F87171]">.PK</span>
            </p>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              Pakistan&apos;s trusted marketplace for inspected used and brand new Mobile Phones, Laptops, Tablets, Computers, and Smartwatches.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 space-y-1 text-xs">
              <p className="text-slate-200 font-medium">
                Author: Aryan Jan Baloch
              </p>
              <a
                href="mailto:balocharyanjan@gmail.com"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white underline underline-offset-2"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>balocharyanjan@gmail.com</span>
              </a>
            </div>
          </div>

          <div>
            <p className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">
              Browse Categories
            </p>
            <ul className="space-y-2 text-xs">
              {(['mobile', 'laptop', 'tablet', 'computer', 'smartwatch'] as DeviceCategory[]).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleHeaderCategory(cat)}
                      className="hover:text-white cursor-pointer"
                    >
                      {CATEGORY_PLURAL_LABELS[cat]}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">
              Elect.PK Modes &amp; Services
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={handleActivateInspectionMode}
                  className="hover:text-white cursor-pointer"
                >
                  Inspection Mode (120-Point)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleActivateVerifiedMode}
                  className="hover:text-white cursor-pointer"
                >
                  Verified Mode (PTA &amp; CNIC)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    setInspectionModal({
                      open: true,
                      mode: 'sell_for_me',
                      deviceModel: '',
                      category: 'mobile',
                      city: 'Lahore',
                    })
                  }
                  className="hover:text-white cursor-pointer"
                >
                  Sell It For Me
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white mb-3 text-xs uppercase tracking-wider">
              Inspection Cities
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {CITIES.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSelectedCity(city);
                    scrollToListings();
                  }}
                  className="text-left hover:text-white cursor-pointer"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 sm:px-6 text-center text-xs text-slate-400">
          © 2026 Elect.PK · Created by Aryan Jan Baloch · Contact:{' '}
          <a
            href="mailto:balocharyanjan@gmail.com"
            className="text-slate-200 hover:text-white underline underline-offset-2"
          >
            balocharyanjan@gmail.com
          </a>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-[#0F1B2E] text-white px-4 py-3 rounded-lg shadow-lg border border-white/15 flex items-center gap-2.5 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modals & Drawers */}
      <DeviceDetailModal
        listing={activeListing}
        reviews={reviews}
        onAddReview={handleAddReview}
        onClose={() => setActiveListing(null)}
        onBookInspectionForDevice={(device) => {
          setActiveListing(null);
          setInspectionModal({
            open: true,
            mode: 'inspection',
            deviceModel: device.title,
            category: device.category,
            city: device.city,
          });
        }}
        onVerifyDevice={(device) => {
          setActiveListing(null);
          const presetKey =
            device.id === 'EPK-9041'
              ? '358492019881441'
              : device.id === 'EPK-9042'
                ? 'C02YM490Q6L4'
                : device.imeiOrSerialMasked.replace(/•/g, '0');
          setVerifyPrefill(presetKey);
          setVerifyOpen(true);
        }}
      />

      <PostAdModal
        isOpen={postAdOpen}
        onClose={() => setPostAdOpen(false)}
        onCreateListing={handleCreateListing}
      />

      <InspectionBookingModal
        isOpen={inspectionModal.open}
        initialMode={inspectionModal.mode}
        prefillDeviceModel={inspectionModal.deviceModel}
        prefillCategory={inspectionModal.category}
        prefillCity={inspectionModal.city}
        onClose={() => setInspectionModal((prev) => ({ ...prev, open: false }))}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <PtaVerifyModal
        isOpen={verifyOpen}
        prefillIdentifier={verifyPrefill}
        onClose={() => setVerifyOpen(false)}
      />

      <CompareDrawer
        isOpen={compareOpen}
        items={compareItems}
        onRemoveItem={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onSelectDevice={(device) => setActiveListing(device)}
        onClose={() => setCompareOpen(false)}
      />
    </div>
  );
}
