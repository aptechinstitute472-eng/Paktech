import { ClipboardCheck, ShieldCheck, Tag } from 'lucide-react';

interface ServicesStripProps {
  onOpenPostAd: () => void;
  onOpenSellForMe: () => void;
  onOpenInspection: () => void;
  onOpenVerify: () => void;
}

export function ServicesStrip({
  onOpenPostAd,
  onOpenSellForMe,
  onOpenInspection,
  onOpenVerify,
}: ServicesStripProps) {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-1 pt-8 pb-4">
      <div className="bg-white border border-slate-200 rounded-lg divide-y md:divide-y-0 md:divide-x divide-slate-200 grid grid-cols-1 md:grid-cols-3">
        {/* Service 1: Post Ad / Sell It For Me */}
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[#0F1B2E]">
              <Tag className="w-5 h-5 text-[#B71C1C] shrink-0" />
              <h2 className="font-display text-lg font-bold">Sell Used or New Tech</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Post a free listing on Elect.PK in 60 seconds or let our engineers inspect, photograph, and sell it for you.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenPostAd}
              className="px-4 py-2 text-sm font-semibold bg-[#B71C1C] hover:bg-[#991515] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Post Your Ad
            </button>
            <button
              type="button"
              onClick={onOpenSellForMe}
              className="px-4 py-2 text-sm font-semibold border border-slate-300 hover:border-slate-400 text-slate-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Sell It For Me
            </button>
          </div>
        </div>

        {/* Service 2: 120-Point Inspection */}
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[#0F1B2E]">
              <ClipboardCheck className="w-5 h-5 text-[#0F7B47] shrink-0" />
              <h2 className="font-display text-lg font-bold">120-Point Elect.PK Inspection</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Verify battery cycles, OLED uniformity, GPU thermals, and original hardware before paying any seller.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              From PKR 1,500 · Home or Lab
            </span>
            <button
              type="button"
              onClick={onOpenInspection}
              className="px-4 py-2 text-sm font-semibold bg-[#0F7B47] hover:bg-[#0B6138] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Book Inspection
            </button>
          </div>
        </div>

        {/* Service 3: PTA & Serial Verification */}
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 text-[#0F1B2E]">
              <ShieldCheck className="w-5 h-5 text-[#1E40AF] shrink-0" />
              <h2 className="font-display text-lg font-bold">PTA &amp; Serial Verification</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Check IMEI DIRBS approval, FBR customs tax estimate, iCloud/MDM locks, and hardware warranty status.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs font-medium text-slate-500">
              Instant IMEI &amp; Serial Check
            </span>
            <button
              type="button"
              onClick={onOpenVerify}
              className="px-4 py-2 text-sm font-semibold bg-[#0F1B2E] hover:bg-[#192D4D] text-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Verify IMEI / Serial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
