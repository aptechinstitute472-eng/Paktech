import { Trash2, X } from 'lucide-react';
import { formatPkr } from '../data/listings';
import { DeviceListing } from '../types/marketplace';
import { DeviceImage } from './DeviceImage';

interface CompareDrawerProps {
  isOpen: boolean;
  items: DeviceListing[];
  onRemoveItem: (id: string) => void;
  onSelectDevice: (listing: DeviceListing) => void;
  onClose: () => void;
}

export function CompareDrawer({
  isOpen,
  items,
  onRemoveItem,
  onSelectDevice,
  onClose,
}: CompareDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 id="compare-modal-title" className="font-display text-lg font-bold text-slate-900">
              Compare Electronics ({items.length}/3)
            </h2>
            <p className="text-xs text-slate-500">
              Side-by-side price, battery health, PTA status, and 120-point inspection comparison
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Close comparison modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-base font-semibold text-slate-900">
                No devices selected for comparison
              </p>
              <p className="text-sm text-slate-600">
                Click the Compare icon on up to 3 listings to compare specs side by side.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-3 pr-4 text-xs font-semibold text-slate-500 w-40 align-top">
                      Device
                    </th>
                    {items.map((item) => (
                      <th key={item.id} className="py-3 px-3 align-top w-56">
                        <div className="space-y-2">
                          <div className="aspect-[4/3] bg-slate-100 rounded overflow-hidden border border-slate-200">
                            <DeviceImage
                              src={item.imageUrl}
                              alt={item.title}
                              category={item.category}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectDevice(item);
                            }}
                            className="font-display text-sm font-bold text-slate-900 hover:text-[#B71C1C] text-left line-clamp-2 cursor-pointer"
                          >
                            {item.title}
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#B71C1C] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">Price</td>
                    {items.map((item) => (
                      <td
                        key={item.id}
                        className="py-3 px-3 font-mono-tabular font-bold text-[#0F7B47]"
                      >
                        {formatPkr(item.pricePkr)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">
                      Condition
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-slate-900 font-medium">
                        {item.conditionType === 'new' ? 'Brand New' : `Used (${item.conditionGrade})`}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">
                      Elect.PK Score
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-mono-tabular font-semibold">
                        {item.pakTechInspected && item.inspectionReport
                          ? `${item.inspectionReport.overallScore.toFixed(1)}/10 (Grade ${item.inspectionReport.grade})`
                          : 'Not Inspected'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">Location</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-slate-700">
                        {item.city}, {item.area}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">Storage</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-slate-900 font-medium">
                        {item.storage}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">
                      Processor / RAM
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-slate-700">
                        {item.ramOrChip}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">
                      Battery Health
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-mono-tabular text-slate-900">
                        {item.batteryHealth}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">PTA Status</td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-slate-900 font-medium">
                        {item.ptaStatus}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-xs font-semibold text-slate-500">
                      Box &amp; Warranty
                    </td>
                    {items.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-xs text-slate-600">
                        {item.accessories} · {item.warranty}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
