import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import { BRANDS, CATEGORY_LABELS, CITIES } from '../data/listings';
import { CityName, ConditionType, DeviceCategory, DeviceListing, PtaStatus } from '../types/marketplace';

interface PostAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateListing: (listing: DeviceListing) => void;
}

const DEFAULT_IMAGES: Record<DeviceCategory, Record<string, string>> = {
  mobile: {
    Apple: './src/assets/images/iphone_15_pro_1795437655642.jpg',
    Samsung: './src/assets/images/samsung_s24_ultra_1795437656205.jpg',
    Google: './src/assets/images/pixel_8_pro_1795437655919.jpg',
    default: './src/assets/images/iphone_15_pro_1795437655642.jpg',
  },
  laptop: {
    Apple: './src/assets/images/macbook_pro_m3_1795437655801.jpg',
    Lenovo: './src/assets/images/thinkpad_x1_laptop_1795437656447.jpg',
    Dell: './src/assets/images/macbook_pro_m3_1795437655801.jpg',
    HP: './src/assets/images/thinkpad_x1_laptop_1795437656447.jpg',
    default: './src/assets/images/macbook_pro_m3_1795437655801.jpg',
  },
  tablet: {
    default: './src/assets/images/ipad_pro_tablet_1795441835716.jpg',
  },
  computer: {
    default: './src/assets/images/gaming_desktop_pc_1795441835745.jpg',
  },
  smartwatch: {
    default: './src/assets/images/apple_watch_ultra_1795441836695.jpg',
  },
};

const ALL_CATEGORIES: DeviceCategory[] = ['mobile', 'laptop', 'tablet', 'computer', 'smartwatch'];

export function PostAdModal({ isOpen, onClose, onCreateListing }: PostAdModalProps) {
  const [category, setCategory] = useState<DeviceCategory>('mobile');
  const [conditionType, setConditionType] = useState<ConditionType>('used');
  const [brand, setBrand] = useState('Apple');
  const [title, setTitle] = useState('');
  const [city, setCity] = useState<CityName>('Lahore');
  const [area, setArea] = useState('');
  const [pricePkr, setPricePkr] = useState('');
  const [storage, setStorage] = useState('256 GB');
  const [ramOrChip, setRamOrChip] = useState('');
  const [batteryHealth, setBatteryHealth] = useState('94%');
  const [ptaStatus, setPtaStatus] = useState<PtaStatus>('PTA Approved');
  const [accessories, setAccessories] = useState('Original Box & Charger');
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [description, setDescription] = useState('');
  const [requestInspection, setRequestInspection] = useState(true);

  if (!isOpen) return null;

  const handleCategorySwitch = (nextCat: DeviceCategory) => {
    setCategory(nextCat);
    if (nextCat === 'mobile') {
      setPtaStatus('PTA Approved');
      setStorage('256 GB');
      setRamOrChip('8 GB RAM');
    } else if (nextCat === 'laptop' || nextCat === 'computer') {
      setPtaStatus('N/A (Exempt Device)');
      setStorage('512 GB NVMe');
      setRamOrChip('Core i7 13th Gen · 16 GB');
    } else if (nextCat === 'tablet') {
      setPtaStatus('N/A (Exempt Device)');
      setStorage('256 GB');
      setRamOrChip('Apple M4 · 8 GB');
    } else {
      setPtaStatus('N/A (Exempt Device)');
      setStorage('64 GB');
      setRamOrChip('Wearable SiP · GPS');
    }
  };

  const handleConditionSwitch = (nextCond: ConditionType) => {
    setConditionType(nextCond);
    if (nextCond === 'new') {
      setBatteryHealth('100% (0 Cycles · Sealed)');
      setAccessories('Factory Sealed Box & Official Warranty');
    } else {
      setBatteryHealth('94%');
      setAccessories('Original Box & Charger');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(pricePkr);
    if (!title.trim() || !numericPrice || !sellerName.trim() || !sellerPhone.trim()) {
      return;
    }

    const id = `EPK-${Math.floor(1000 + Math.random() * 9000)}`;
    const imageUrl =
      DEFAULT_IMAGES[category][brand] || DEFAULT_IMAGES[category].default;

    const newListing: DeviceListing = {
      id,
      category,
      conditionType,
      brand,
      title: title.trim(),
      pricePkr: numericPrice,
      city,
      area: area.trim() || 'Main Commercial Area',
      postedAt: 'Just now',
      imageUrl,
      storage: storage.trim() || '256 GB',
      ramOrChip: ramOrChip.trim() || (category === 'mobile' ? '8 GB RAM' : '16 GB RAM'),
      batteryHealth: batteryHealth.trim() || (conditionType === 'new' ? '100% (0 Cycles)' : '94%'),
      ptaStatus,
      conditionGrade:
        conditionType === 'new'
          ? '10/10 Brand New'
          : requestInspection
            ? '9.4/10'
            : 'Seller Stated',
      accessories: accessories.trim() || 'Device & Charger',
      warranty:
        conditionType === 'new'
          ? '1 Year Official Manufacturer Warranty'
          : requestInspection
            ? '7-Day Elect.PK Check Warranty'
            : 'Seller Checking Warranty',
      verifiedSeller: true,
      pakTechInspected: requestInspection,
      sellItForMe: false,
      sellerName: sellerName.trim(),
      sellerPhone: sellerPhone.trim(),
      imeiOrSerialMasked: category === 'mobile' ? '35910244••••801' : 'EPK9X21••K8',
      description:
        description.trim() ||
        (conditionType === 'new'
          ? 'Brand new factory-sealed stock available for verification at pickup.'
          : 'Clean personal-use device available for buyer physical check and verification.'),
      inspectionReport: requestInspection
        ? {
            reportId: `EPK-${city.slice(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 89999)}`,
            inspectedBy: 'Engr. Elect.PK Field Specialist',
            inspectionCenter: `Elect.PK Lab — ${city}`,
            inspectedAt: '23 Nov 2026',
            overallScore: conditionType === 'new' ? 10.0 : 9.4,
            grade: conditionType === 'new' ? 'A+' : 'A',
            originalPartsVerified: true,
            waterSealIntact: true,
            imeiSerialMatched: true,
            categories: [
              {
                name: 'Hardware, Display & Battery Audit',
                score: conditionType === 'new' ? 10.0 : 9.4,
                checks: [
                  {
                    label: 'Display Uniformity & Input Hardware',
                    status: 'Pass',
                    detail: 'Zero dead pixels, original parts verified',
                  },
                  {
                    label: 'Battery / Power & Thermals',
                    status: 'Pass',
                    detail: `${batteryHealth.trim() || '94%'} capacity confirmed`,
                  },
                  {
                    label: 'IMEI / Serial & Lock Status',
                    status: 'Pass',
                    detail: `${ptaStatus} — clean activation status`,
                  },
                ],
              },
            ],
          }
        : undefined,
    };

    onCreateListing(newListing);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-ad-title"
    >
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 id="post-ad-title" className="font-display text-lg font-bold text-slate-900">
              Post Your Electronics Ad on Elect.PK
            </h2>
            <p className="text-xs text-slate-500">
              List Used or Brand New Mobile Phones, Laptops, Tablets, Computers &amp; Smartwatches
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close Post Ad dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Device Category & Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-category" className="block text-xs font-semibold text-slate-700 mb-2">
                Device Category
              </label>
              <select
                id="ad-category"
                value={category}
                onChange={(e) => handleCategorySwitch(e.target.value as DeviceCategory)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              >
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Condition
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => handleConditionSwitch('used')}
                  className={`py-1.5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    conditionType === 'used'
                      ? 'bg-white text-[#0F1B2E] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Used
                </button>
                <button
                  type="button"
                  onClick={() => handleConditionSwitch('new')}
                  className={`py-1.5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    conditionType === 'new'
                      ? 'bg-white text-[#0F1B2E] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Brand New
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-brand" className="block text-xs font-semibold text-slate-700 mb-1">
                Brand
              </label>
              <select
                id="ad-brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              >
                {BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ad-price" className="block text-xs font-semibold text-slate-700 mb-1">
                Asking Price (PKR)
              </label>
              <input
                id="ad-price"
                type="number"
                required
                min="5000"
                value={pricePkr}
                onChange={(e) => setPricePkr(e.target.value)}
                placeholder="e.g. 265000"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ad-title" className="block text-xs font-semibold text-slate-700 mb-1">
              Device Model &amp; Title
            </label>
            <input
              id="ad-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. iPad Pro M4 256GB / Apple Watch Ultra 2 / RTX 4070 PC"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-city" className="block text-xs font-semibold text-slate-700 mb-1">
                City
              </label>
              <select
                id="ad-city"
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
              <label htmlFor="ad-area" className="block text-xs font-semibold text-slate-700 mb-1">
                Neighborhood / Area
              </label>
              <input
                id="ad-area"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Gulberg III / Clifton / F-10"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="ad-storage" className="block text-xs font-semibold text-slate-700 mb-1">
                Storage
              </label>
              <input
                id="ad-storage"
                type="text"
                value={storage}
                onChange={(e) => setStorage(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
            <div>
              <label htmlFor="ad-chip" className="block text-xs font-semibold text-slate-700 mb-1">
                RAM / Processor
              </label>
              <input
                id="ad-chip"
                type="text"
                value={ramOrChip}
                onChange={(e) => setRamOrChip(e.target.value)}
                placeholder="e.g. M4 · 16 GB"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
            <div>
              <label htmlFor="ad-battery" className="block text-xs font-semibold text-slate-700 mb-1">
                Battery / Power
              </label>
              <input
                id="ad-battery"
                type="text"
                value={batteryHealth}
                onChange={(e) => setBatteryHealth(e.target.value)}
                placeholder="e.g. 94% (120 Cycles)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-pta" className="block text-xs font-semibold text-slate-700 mb-1">
                PTA / Lock Status
              </label>
              <select
                id="ad-pta"
                value={ptaStatus}
                onChange={(e) => setPtaStatus(e.target.value as PtaStatus)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              >
                <option value="PTA Approved">PTA Approved</option>
                <option value="Non-PTA (Factory Unlocked)">Non-PTA (Factory Unlocked)</option>
                <option value="JV / Carrier Locked">JV / Carrier Locked</option>
                <option value="N/A (Exempt Device)">N/A (Exempt Device)</option>
              </select>
            </div>
            <div>
              <label htmlFor="ad-acc" className="block text-xs font-semibold text-slate-700 mb-1">
                Box &amp; Accessories
              </label>
              <input
                id="ad-acc"
                type="text"
                value={accessories}
                onChange={(e) => setAccessories(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ad-seller" className="block text-xs font-semibold text-slate-700 mb-1">
                Your Name
              </label>
              <input
                id="ad-seller"
                type="text"
                required
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
            <div>
              <label htmlFor="ad-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number
              </label>
              <input
                id="ad-phone"
                type="tel"
                required
                value={sellerPhone}
                onChange={(e) => setSellerPhone(e.target.value)}
                placeholder="+92 3XX XXXXXXX"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ad-desc" className="block text-xs font-semibold text-slate-700 mb-1">
              Condition &amp; Notes
            </label>
            <textarea
              id="ad-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe physical condition, repair history, or reason for selling..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
            />
          </div>

          <label className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={requestInspection}
              onChange={(e) => setRequestInspection(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#0F7B47]"
            />
            <span className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-slate-900 block">
                Attach Elect.PK 120-Point Certified Inspection Report
              </strong>
              Inspected ads sell up to 3x faster with higher buyer trust across Lahore, Karachi &amp; Islamabad.
            </span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold bg-[#B71C1C] hover:bg-[#991515] text-white rounded-md transition-colors cursor-pointer"
            >
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
