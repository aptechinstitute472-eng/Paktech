import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { formatPkr } from '../data/listings';
import { DeviceListing } from '../types/marketplace';

interface PriceHistoryPoint {
  dateLabel: string;
  fullDate: string;
  marketAvgPkr: number;
}

interface PriceHistoryChartProps {
  listing: DeviceListing;
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function generate30DayHistory(listing: DeviceListing): PriceHistoryPoint[] {
  const seed = hashSeed(`${listing.id}-${listing.title}-${listing.conditionType}`);
  const endDate = new Date(2026, 10, 23); // Nov 23, 2026
  const basePrice = listing.pricePkr;

  // Market average typically sits slightly above or near asking price for good deals
  const marketAnchorOffset = ((seed % 7) - 2) * 0.008; // -1.6% to +3.2%
  const endMarketPrice = basePrice * (1 + marketAnchorOffset);
  const startDrift =
    listing.conditionType === 'new'
      ? ((seed % 5) - 1) * 0.004
      : 0.018 + (seed % 4) * 0.006; // used tech gently depreciates over 30d

  const points: PriceHistoryPoint[] = [];
  const startMarketPrice = endMarketPrice * (1 + startDrift);

  for (let dayOffset = 29; dayOffset >= 0; dayOffset -= 1) {
    const d = new Date(endDate);
    d.setDate(endDate.getDate() - dayOffset);

    const progress = (29 - dayOffset) / 29;
    const trendValue = startMarketPrice + (endMarketPrice - startMarketPrice) * progress;

    // Deterministic micro-oscillation representing daily marketplace listings variance
    const waveA = Math.sin((29 - dayOffset) * 0.45 + (seed % 11)) * 0.007;
    const waveB = Math.cos((29 - dayOffset) * 0.9 + (seed % 7)) * 0.004;
    const rawValue = trendValue * (1 + waveA + waveB);
    const roundedPkr = Math.round(rawValue / 500) * 500;

    const monthShort = d.toLocaleString('en-US', { month: 'short' });
    const dayNum = d.getDate();

    points.push({
      dateLabel: `${monthShort} ${dayNum}`,
      fullDate: `${monthShort} ${dayNum}, ${d.getFullYear()}`,
      marketAvgPkr: roundedPkr,
    });
  }

  return points;
}

export function PriceHistoryChart({ listing }: PriceHistoryChartProps) {
  const [range, setRange] = useState<'30d' | '7d'>('30d');

  const allPoints = useMemo(() => generate30DayHistory(listing), [listing]);
  const visiblePoints = useMemo(
    () => (range === '7d' ? allPoints.slice(-7) : allPoints),
    [allPoints, range]
  );

  const stats = useMemo(() => {
    const prices = allPoints.map((p) => p.marketAvgPkr);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const avg30d = Math.round(
      prices.reduce((acc, val) => acc + val, 0) / prices.length / 500
    ) * 500;
    const firstPrice = prices[0];
    const lastPrice = prices[prices.length - 1];
    const pctChange = ((lastPrice - firstPrice) / firstPrice) * 100;
    const diffFromAvg = listing.pricePkr - avg30d;

    const domainMin = Math.floor((Math.min(minPrice, listing.pricePkr) * 0.97) / 5000) * 5000;
    const domainMax = Math.ceil((Math.max(maxPrice, listing.pricePkr) * 1.03) / 5000) * 5000;

    return {
      minPrice,
      maxPrice,
      avg30d,
      pctChange,
      diffFromAvg,
      domainMin,
      domainMax,
    };
  }, [allPoints, listing.pricePkr]);

  const absDiff = Math.abs(stats.diffFromAvg);
  const dealLabel =
    absDiff < 1500
      ? 'Aligned with 30d market average'
      : stats.diffFromAvg < 0
        ? `${formatPkr(absDiff)} below 30d market avg`
        : `${formatPkr(absDiff)} above 30d market avg`;

  const isTrendDown = stats.pctChange <= 0;

  return (
    <div className="border border-slate-200 rounded-lg bg-white overflow-hidden">
      <div className="px-4 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            30-Day Model Price History
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Elect.PK Pakistan market average vs this listing&apos;s asking price
          </p>
        </div>

        <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-md border border-slate-200">
          <button
            type="button"
            onClick={() => setRange('30d')}
            className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
              range === '30d'
                ? 'bg-white text-[#0F1B2E] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            30 Days
          </button>
          <button
            type="button"
            onClick={() => setRange('7d')}
            className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
              range === '7d'
                ? 'bg-white text-[#0F1B2E] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            7 Days
          </button>
        </div>
      </div>

      {/* Key 30-day comparison metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50 border-b border-slate-200 text-xs">
        <div className="p-3.5">
          <span className="text-slate-500 block">30-Day Market Avg</span>
          <span className="font-mono-tabular text-sm font-bold text-slate-900 mt-0.5 block">
            {formatPkr(stats.avg30d)}
          </span>
        </div>
        <div className="p-3.5">
          <span className="text-slate-500 block">30-Day Range (Low – High)</span>
          <span className="font-mono-tabular text-sm font-semibold text-slate-900 mt-0.5 block">
            {(stats.minPrice / 1000).toFixed(0)}k – {(stats.maxPrice / 1000).toFixed(0)}k
          </span>
        </div>
        <div className="p-3.5">
          <span className="text-slate-500 block">30-Day Trend &amp; Deal Check</span>
          <div className="flex items-center gap-1.5 mt-0.5">
            {isTrendDown ? (
              <TrendingDown className="w-3.5 h-3.5 text-[#0F7B47] shrink-0" />
            ) : (
              <TrendingUp className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            )}
            <span
              className={`font-mono-tabular font-semibold ${
                isTrendDown ? 'text-[#0F7B47]' : 'text-amber-700'
              }`}
            >
              {stats.pctChange > 0 ? '+' : ''}
              {stats.pctChange.toFixed(1)}%
            </span>
            <span className="text-slate-600 truncate">· {dealLabel}</span>
          </div>
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="p-4">
        <div className="h-[220px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={visiblePoints}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id={`priceFill-${listing.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0F7B47" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#0F7B47" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="dateLabel"
                tick={{ fontSize: 11, fill: '#64748B' }}
                tickLine={false}
                axisLine={{ stroke: '#CBD5E1' }}
                minTickGap={24}
              />
              <YAxis
                domain={[stats.domainMin, stats.domainMax]}
                tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
                tick={{ fontSize: 11, fill: '#64748B' }}
                tickLine={false}
                axisLine={false}
                width={44}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const point = payload[0].payload as PriceHistoryPoint;
                  const diff = listing.pricePkr - point.marketAvgPkr;
                  return (
                    <div className="bg-[#0F1B2E] text-white px-3 py-2 rounded-md shadow-lg text-xs border border-white/10 space-y-1">
                      <p className="text-slate-300 font-medium">{point.fullDate}</p>
                      <p className="font-mono-tabular font-bold text-emerald-400">
                        Market Avg: {formatPkr(point.marketAvgPkr)}
                      </p>
                      <p className="font-mono-tabular text-slate-200">
                        Asking Price: {formatPkr(listing.pricePkr)} (
                        {diff === 0
                          ? 'Same'
                          : diff < 0
                            ? `${formatPkr(Math.abs(diff))} lower`
                            : `${formatPkr(diff)} higher`}
                        )
                      </p>
                    </div>
                  );
                }}
              />
              <ReferenceLine
                y={listing.pricePkr}
                stroke="#B71C1C"
                strokeDasharray="4 4"
                strokeWidth={1.5}
              />
              <Area
                type="monotone"
                dataKey="marketAvgPkr"
                stroke="#0F7B47"
                strokeWidth={2}
                fillOpacity={1}
                fill={`url(#priceFill-${listing.id})`}
                activeDot={{ r: 4, fill: '#0F7B47', stroke: '#FFFFFF', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chart Legend */}
        <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#0F7B47] inline-block" />
              <span>Model Market Avg</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 border-t-2 border-dashed border-[#B71C1C] inline-block" />
              <span className="font-mono-tabular">
                This Listing ({formatPkr(listing.pricePkr)})
              </span>
            </span>
          </div>
          <span className="text-slate-500">Updated daily across PK cities</span>
        </div>
      </div>
    </div>
  );
}
