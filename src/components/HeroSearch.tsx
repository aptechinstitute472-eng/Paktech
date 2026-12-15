import { FormEvent } from 'react';
import { Search } from 'lucide-react';
import { CITIES, HERO_IMAGE_URL } from '../data/listings';
import { ConditionType, DeviceCategory, MarketplaceMode } from '../types/marketplace';

interface HeroSearchProps {
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  selectedCity: string;
  onCityChange: (city: string) => void;
  maxPrice: string;
  onMaxPriceChange: (price: string) => void;
  selectedCategory: 'all' | DeviceCategory;
  onCategoryChange: (cat: 'all' | DeviceCategory) => void;
  selectedCondition: 'all' | ConditionType;
  onConditionChange: (cond: 'all' | ConditionType) => void;
  activeMode: MarketplaceMode;
  onModeChange: (mode: MarketplaceMode) => void;
  onSearchSubmit: () => void;
}

const CATEGORY_TABS: { id: 'all' | DeviceCategory; label: string }[] = [
  { id: 'all', label: 'All Devices' },
  { id: 'mobile', label: 'Mobile Phones' },
  { id: 'laptop', label: 'Laptops' },
  { id: 'tablet', label: 'Tablets' },
  { id: 'computer', label: 'Computers' },
  { id: 'smartwatch', label: 'Smartwatches' },
];

export function HeroSearch({
  searchQuery,
  onSearchQueryChange,
  selectedCity,
  onCityChange,
  maxPrice,
  onMaxPriceChange,
  selectedCategory,
  onCategoryChange,
  selectedCondition,
  onConditionChange,
  activeMode,
  onModeChange,
  onSearchSubmit,
}: HeroSearchProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="top"
      className="relative bg-[#0F1B2E] text-white overflow-hidden border-b border-slate-200"
    >
      {/* Background image with measured contrast scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={HERO_IMAGE_URL}
          alt="Elect.PK certified electronics inspection workbench"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1524]/95 via-[#0F1B2E]/88 to-[#0F1B2E]/75" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-white [text-wrap:balance]">
            Buy &amp; Sell Certified Electronics Across Pakistan on Elect.PK
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Shop used and brand new Mobile Phones, Laptops, Tablets, Computers, and Smartwatches backed by 120-point inspection reports and PTA verification.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-wrap items-center p-1 bg-white/10 rounded-lg border border-white/15 gap-0.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onCategoryChange(tab.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-white text-[#0F1B2E] shadow-sm'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Used vs New Condition Selector */}
          <div className="inline-flex items-center p-1 bg-white/10 rounded-lg border border-white/15">
            <button
              type="button"
              onClick={() => onConditionChange('all')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCondition === 'all'
                  ? 'bg-white text-[#0F1B2E] shadow-sm'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Used &amp; New
            </button>
            <button
              type="button"
              onClick={() => onConditionChange('used')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCondition === 'used'
                  ? 'bg-white text-[#0F1B2E] shadow-sm'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Used
            </button>
            <button
              type="button"
              onClick={() => onConditionChange('new')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCondition === 'new'
                  ? 'bg-white text-[#0F1B2E] shadow-sm'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Brand New
            </button>
          </div>

          {/* Marketplace Modes: Inspection Mode & Verified Mode */}
          <div className="inline-flex items-center p-1 bg-white/10 rounded-lg border border-white/15">
            <button
              type="button"
              onClick={() => onModeChange('browse')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'browse'
                  ? 'bg-white text-[#0F1B2E] shadow-sm'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              All Listings
            </button>
            <button
              type="button"
              onClick={() => onModeChange('inspection')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'inspection'
                  ? 'bg-[#0F7B47] text-white shadow-sm'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Inspection Mode
            </button>
            <button
              type="button"
              onClick={() => onModeChange('verified')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeMode === 'verified'
                  ? 'bg-[#1D4ED8] text-white shadow-sm'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              Verified Mode
            </button>
          </div>
        </div>

        {/* Multi-field search bar */}
        <form
          onSubmit={handleSubmit}
          className="mt-4 bg-white rounded-lg shadow-xl p-2 grid grid-cols-1 md:grid-cols-12 gap-2 text-slate-900"
        >
          <div className="md:col-span-5 flex items-center px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200">
            <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search iPhone 15, MacBook, iPad Pro, Gaming PC, Watch Ultra..."
              aria-label="Search device model or brand"
              className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
            />
          </div>

          <div className="md:col-span-3 flex items-center px-3 py-2 border-b md:border-b-0 md:border-r border-slate-200">
            <label htmlFor="hero-city" className="sr-only">
              City
            </label>
            <select
              id="hero-city"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="w-full text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="All">All Cities (Pakistan)</option>
              {CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex items-center px-3 py-2">
            <label htmlFor="hero-budget" className="sr-only">
              Maximum Price
            </label>
            <select
              id="hero-budget"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              className="w-full text-sm text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="">Any Price</option>
              <option value="150000">Under PKR 150k</option>
              <option value="250000">Under PKR 250k</option>
              <option value="400000">Under PKR 400k</option>
              <option value="550000">Under PKR 550k</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-full min-h-[42px] px-4 py-2.5 bg-[#0F7B47] hover:bg-[#0B6138] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
