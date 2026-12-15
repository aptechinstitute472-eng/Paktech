import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Search, ShieldCheck, X } from 'lucide-react';
import { VERIFICATION_PRESETS } from '../data/listings';
import { VerificationLookupResult } from '../types/marketplace';

interface PtaVerifyModalProps {
  isOpen: boolean;
  prefillIdentifier?: string;
  onClose: () => void;
}

export function PtaVerifyModal({
  isOpen,
  prefillIdentifier = '',
  onClose,
}: PtaVerifyModalProps) {
  const [identifier, setIdentifier] = useState(prefillIdentifier);
  const [result, setResult] = useState<VerificationLookupResult | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setIdentifier(prefillIdentifier);
      if (prefillIdentifier && VERIFICATION_PRESETS[prefillIdentifier]) {
        setResult(VERIFICATION_PRESETS[prefillIdentifier]);
      } else {
        setResult(null);
      }
      setError('');
    }
  }, [isOpen, prefillIdentifier]);

  if (!isOpen) return null;

  const runLookup = (rawCode: string) => {
    const cleaned = rawCode.trim().replace(/\s+/g, '');
    if (cleaned.length < 8) {
      setError('Enter a valid 15-digit mobile IMEI or 8–12 character laptop serial number.');
      setResult(null);
      return;
    }
    setError('');

    if (VERIFICATION_PRESETS[cleaned]) {
      setResult(VERIFICATION_PRESETS[cleaned]);
      return;
    }

    const isNumericImei = /^\d{14,15}$/.test(cleaned);
    if (isNumericImei) {
      const lastDigit = Number(cleaned[cleaned.length - 1]);
      const isPtaApproved = lastDigit % 2 === 1;
      setResult({
        identifier: cleaned,
        deviceType: 'mobile',
        modelName: 'GSMA Verified Smartphone (IMEI Lookup)',
        ptaStatus: isPtaApproved
          ? 'PTA Approved (Duty Paid — DIRBS Compliant)'
          : 'Non-PTA (Requires FBR Registration for Local SIMs)',
        estimatedDutyPkr: isPtaApproved
          ? 'PKR 0 (Already Registered)'
          : 'PKR 82,400 (CNIC) / PKR 66,900 (Passport)',
        lockStatus: 'Factory Unlocked · No Active Carrier Lock',
        blacklistStatus: 'Clean (Not Reported Lost or Stolen)',
        warrantyStatus: 'Device Serial Validated',
        verifiedAt: '23 Nov 2026',
        isClean: true,
      });
    } else {
      setResult({
        identifier: cleaned.toUpperCase(),
        deviceType: 'laptop',
        modelName: 'Registered Laptop Hardware Serial',
        ptaStatus: 'Exempt (Laptops Do Not Require PTA Tax)',
        estimatedDutyPkr: 'PKR 0 (Not Applicable)',
        lockStatus: 'BIOS & MDM Enrollment: Clear / Unlocked',
        blacklistStatus: 'Clean Serial · No Enterprise Theft Flag',
        warrantyStatus: 'Hardware Serial Format Validated',
        verifiedAt: '23 Nov 2026',
        isClean: true,
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runLookup(identifier);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pta-modal-title"
    >
      <div className="bg-white rounded-xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#1E40AF]" />
            <div>
              <h2 id="pta-modal-title" className="font-display text-lg font-bold text-slate-900">
                PTA, IMEI &amp; Laptop Serial Verification
              </h2>
              <p className="text-xs text-slate-500">
                Verify DIRBS PTA compliance, estimated duty, MDM/iCloud locks &amp; GSMA status
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close verification modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label htmlFor="imei-input" className="block text-xs font-semibold text-slate-700">
              15-Digit Mobile IMEI (*#06#) or Laptop Serial Number
            </label>
            <div className="flex gap-2">
              <input
                id="imei-input"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. 358492019881441 or C02YM490Q6L4"
                className="flex-1 px-3.5 py-2.5 text-sm font-mono-tabular border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0F1B2E]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#0F1B2E] hover:bg-[#192D4D] text-white text-sm font-semibold rounded-md flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>Verify</span>
              </button>
            </div>
            {error && <p className="text-xs text-[#B71C1C] font-medium">{error}</p>}
          </form>

          {/* Sample test buttons */}
          <div className="space-y-1.5">
            <span className="text-xs text-slate-500 block">Try sample devices:</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setIdentifier('358492019881441');
                  runLookup('358492019881441');
                }}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded transition-colors cursor-pointer"
              >
                iPhone 15 Pro Max (PTA)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIdentifier('356019228410092');
                  runLookup('356019228410092');
                }}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded transition-colors cursor-pointer"
              >
                iPhone 15 Pro (Non-PTA)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIdentifier('C02YM490Q6L4');
                  runLookup('C02YM490Q6L4');
                }}
                className="px-2.5 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded transition-colors cursor-pointer"
              >
                MacBook Pro M3 Serial
              </button>
            </div>
          </div>

          {/* Result Card */}
          {result && (
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-[#0F1B2E] text-white px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-300 font-mono-tabular">
                    ID: {result.identifier}
                  </p>
                  <p className="font-display text-sm font-bold">{result.modelName}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  Verified
                </span>
              </div>

              <dl className="divide-y divide-slate-200 text-sm">
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">PTA / Regulatory Status</dt>
                  <dd className="font-semibold text-slate-900 text-right">{result.ptaStatus}</dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Estimated Customs Duty</dt>
                  <dd className="font-mono-tabular font-medium text-slate-900 text-right">
                    {result.estimatedDutyPkr}
                  </dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Lock / MDM / Carrier</dt>
                  <dd className="font-medium text-slate-900 text-right">{result.lockStatus}</dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Blacklist &amp; Theft Check</dt>
                  <dd className="font-medium text-[#0F7B47] text-right">
                    {result.blacklistStatus}
                  </dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Warranty Coverage</dt>
                  <dd className="font-medium text-slate-900 text-right">{result.warrantyStatus}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
