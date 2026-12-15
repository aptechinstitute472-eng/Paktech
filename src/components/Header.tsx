import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { DeviceCategory } from '../types/marketplace';

interface HeaderProps {
  selectedCategory: 'all' | DeviceCategory;
  onSelectCategory: (cat: 'all' | DeviceCategory) => void;
  onOpenPostAd: () => void;
}

const NAV_CATEGORIES: { id: DeviceCategory; label: string }[] = [
  { id: 'mobile', label: 'Mobile Phones' },
  { id: 'laptop', label: 'Laptops' },
  { id: 'tablet', label: 'Tablets' },
  { id: 'computer', label: 'Computers' },
  { id: 'smartwatch', label: 'Smartwatches' },
];

export function Header({
  selectedCategory,
  onSelectCategory,
  onOpenPostAd,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (cat: 'all' | DeviceCategory) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F1B2E] text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-brand text-2xl sm:text-[26px] font-bold tracking-[0.03em] leading-none text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
        >
          Elect<span className="font-semibold text-[#F87171]">.PK</span>
        </a>

        {/* Zone 2: 5 concise single-line category nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
          {NAV_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                selectedCategory === item.id ? 'text-white underline underline-offset-4' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPostAd}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#B71C1C] hover:bg-[#991515] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Post an Ad
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-slate-200 hover:text-white rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#13223A] border-t border-white/10 px-4 py-3 space-y-1">
          {NAV_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded ${
                selectedCategory === item.id
                  ? 'bg-white/10 text-white'
                  : 'text-slate-100 hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
