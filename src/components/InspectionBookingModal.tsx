import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, ClipboardCheck, X } from 'lucide-react';
import { CATEGORY_LABELS, CITIES, formatPkr } from '../data/listings';
import { CityName, DeviceCategory, InspectionBooking } from '../types/marketplace';

interface InspectionBookingModalProps {
  isOpen: boolean;
  initialMode?: 'inspection' | 'sell_for_me';
  prefillDeviceModel?: string;
  prefillCategory?: DeviceCategory;
  prefillCity?: CityName;
  onClose: () => void;
  onBookingConfirmed: (booking: InspectionBooking) => void;
}

const FEE_BY_CATEGORY: Record<DeviceCategory, number> = {
  mobile: 1500,
  smartwatch: 1500,
  tablet: 2000,
  laptop: 2500,
  computer: 3000,
};

export function InspectionBookingModal({
  isOpen,
  initialMode = 'inspection',
  prefillDeviceModel = '',
  prefillCategory = 'mobile',
  prefillCity = 'Lahore',
  onClose,
  onBookingConfirmed,
}: InspectionBookingModalProps) {
  const [mode, setMode] = useState<'inspection' | 'sell_for_me'>(initialMode);
  const [deviceType, setDeviceType] = useState<DeviceCategory>(prefillCategory);
  const [deviceModel, setDeviceModel] = useState(prefillDeviceModel);
  const [city, setCity] = useState<CityName>(prefillCity);
  const [serviceLocation, setServiceLocation] = useState<
    'Home / Office Visit' | 'PakTech Inspection Lab'
  >('PakTech Inspection Lab');
  const [preferredDate, setPreferredDate] = useState('2026-11-24');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<InspectionBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setDeviceType(prefillCategory);
      setDeviceModel(prefillDeviceModel);
      setCity(prefillCity);
      setConfirmedBooking(null);
    }
  }, [isOpen, initialMode, prefillCategory, prefillDeviceModel, prefillCity]);

  if (!isOpen) return null;

  const baseFee = FEE_BY_CATEGORY[deviceType] ?? 2000;
  const totalFee =
    mode === 'sell_for_me'
      ? 2000
      : serviceLocation === 'Home / Office Visit'
        ? baseFee + 500
        : baseFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!deviceModel.trim() || !customerName.trim() || !customerPhone.trim()) return;

    const booking: InspectionBooking = {
      bookingId: `EPK-${Math.floor(100000 + Math.random() * 899999)}`,
      mode,
      deviceType,
      deviceModel: deviceModel.trim(),
      city,
      serviceLocation,
      preferredDate,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      feePkr: totalFee,
      createdAt: 'Just now',
    };

    setConfirmedBooking(booking);
    onBookingConfirmed(booking);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspection-modal-title"
    >
      <div className="bg-white rounded-xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="w-5 h-5 text-[#0F7B47]" />
            <div>
              <h2 id="inspection-modal-title" className="font-display text-lg font-bold text-slate-900">
                {mode === 'inspection'
                  ? 'Book Elect.PK 120-Point Inspection'
                  : 'Elect.PK Sell It For Me'}
              </h2>
              <p className="text-xs text-slate-500">
                Certified diagnostics for Mobiles, Laptops, Tablets, Computers &amp; Smartwatches
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close inspection booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 space-y-5">
            <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3">
              <div className="flex items-center gap-2 text-[#0F7B47] font-display font-bold text-base">
                <CheckCircle2 className="w-5 h-5" />
                <span>Booking Confirmed — {confirmedBooking.bookingId}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Our senior {confirmedBooking.city} tech engineer will confirm your slot via call on{' '}
                <strong className="font-mono-tabular">{confirmedBooking.customerPhone}</strong>.
              </p>
              <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-emerald-200 text-xs">
                <div>
                  <dt className="text-slate-500">Service</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {confirmedBooking.mode === 'inspection'
                      ? '120-Point Elect.PK Inspection'
                      : 'Sell It For Me Concierge'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Device ({CATEGORY_LABELS[confirmedBooking.deviceType]})</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {confirmedBooking.deviceModel}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Location &amp; Date</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {confirmedBooking.serviceLocation === 'PakTech Inspection Lab'
                      ? 'Elect.PK Inspection Lab'
                      : confirmedBooking.serviceLocation}{' '}
                    · {confirmedBooking.preferredDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Inspection Fee</dt>
                  <dd className="font-mono-tabular font-bold text-[#0F7B47] mt-0.5">
                    {formatPkr(confirmedBooking.feePkr)}
                  </dd>
                </div>
              </dl>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-[#0F1B2E] hover:bg-[#192D4D] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Service Mode Switch */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setMode('inspection')}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'inspection'
                    ? 'bg-white text-[#0F1B2E] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Buyer / Seller Inspection
              </button>
              <button
                type="button"
                onClick={() => setMode('sell_for_me')}
                className={`py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'sell_for_me'
                    ? 'bg-white text-[#0F1B2E] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sell It For Me
              </button>
            </div>

            <div>
              <label htmlFor="insp-cat" className="block text-xs font-semibold text-slate-700 mb-1">
                Device Category
              </label>
              <select
                id="insp-cat"
                value={deviceType}
                onChange={(e) => setDeviceType(e.target.value as DeviceCategory)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              >
                <option value="mobile">Mobile Phone (PKR 1,500 at Lab)</option>
                <option value="smartwatch">Smartwatch (PKR 1,500 at Lab)</option>
                <option value="tablet">Tablet / iPad (PKR 2,000 at Lab)</option>
                <option value="laptop">Laptop / MacBook (PKR 2,500 at Lab)</option>
                <option value="computer">Desktop Computer / PC (PKR 3,000 at Lab)</option>
              </select>
            </div>

            <div>
              <label htmlFor="insp-model" className="block text-xs font-semibold text-slate-700 mb-1">
                Device Brand &amp; Model
              </label>
              <input
                id="insp-model"
                type="text"
                required
                value={deviceModel}
                onChange={(e) => setDeviceModel(e.target.value)}
                placeholder="e.g. iPhone 15 Pro, iPad Pro M4, Gaming PC, Apple Watch Ultra 2"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="insp-city" className="block text-xs font-semibold text-slate-700 mb-1">
                  City
                </label>
                <select
                  id="insp-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value as CityName)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="insp-loc" className="block text-xs font-semibold text-slate-700 mb-1">
                  Inspection Location
                </label>
                <select
                  id="insp-loc"
                  value={serviceLocation}
                  onChange={(e) =>
                    setServiceLocation(
                      e.target.value as 'Home / Office Visit' | 'PakTech Inspection Lab'
                    )
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                >
                  <option value="PakTech Inspection Lab">Elect.PK Inspection Lab</option>
                  <option value="Home / Office Visit">Home / Office Visit (+PKR 500)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="insp-date" className="block text-xs font-semibold text-slate-700 mb-1">
                  Preferred Date
                </label>
                <input
                  id="insp-date"
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                />
              </div>
              <div>
                <label htmlFor="insp-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  id="insp-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                />
              </div>
              <div>
                <label htmlFor="insp-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  id="insp-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
                />
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 block">
                  {mode === 'sell_for_me' ? 'Managed Selling & Inspection Fee' : 'Total Inspection Fee'}
                </span>
                <span className="font-mono-tabular text-lg font-bold text-[#0F7B47]">
                  {formatPkr(totalFee)}
                </span>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0F7B47] hover:bg-[#0B6138] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
