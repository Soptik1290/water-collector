// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useUIStore } from '../../store/useUIStore';
import ipc from '../../lib/ipc';
import { useRainfallStore } from '../../store/useRainfallStore';

const MONTH_SHORT = ['Led', 'Úno', 'Bře', 'Dub', 'Kvě', 'Čvn', 'Čvc', 'Srp', 'Zář', 'Říj', 'Lis', 'Pro'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1a1d27',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      padding: '8px 12px',
      fontSize: '0.85rem',
    }}>
      <p style={{ color: '#9aa0a9', marginBottom: '4px' }}>{label}</p>
      <p style={{ color: '#34d399', fontWeight: 600 }}>
        {payload[0].value.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} {payload[0].payload.unit}
      </p>
    </div>
  );
};

export default function TrendChart() {
  const { unit } = useUIStore();
  const lastUpdate = useRainfallStore((s) => s.lastUpdate);
  const [data, setData] = useState<{ name: string; amount: number }[]>([]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;

        // Fetch at most 2 years of data (current + previous) to cover last 12 months
        const [currentYearData, prevYearData] = await Promise.all([
          ipc.getMonthlyData(currentYear),
          ipc.getMonthlyData(currentYear - 1),
        ]);

        if (cancelled) return;

        // Combine into lookup
        const lookup = new Map<string, number>();
        for (const r of prevYearData) {
          lookup.set(`${currentYear - 1}-${r.month}`, r.amount);
        }
        for (const r of currentYearData) {
          lookup.set(`${currentYear}-${r.month}`, r.amount);
        }

        // Build last 12 months
        const points: { name: string; amount: number }[] = [];
        for (let i = 11; i >= 0; i--) {
          const d = new Date(currentYear, currentMonth - 1 - i, 1);
          const y = d.getFullYear();
          const m = d.getMonth() + 1;
          const monthStr = MONTH_SHORT[d.getMonth()];
          const label = i === 0 ? `${monthStr} (nyní)` : monthStr;
          points.push({
            name: label,
            amount: lookup.get(`${y}-${m}`) ?? 0,
            unit: useUIStore.getState().unit,
          });
        }

        setData(points);
      } catch {
        if (!cancelled) setData([]);
      }
    })();

    return () => { cancelled = true; };
  }, [lastUpdate]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <defs>
          <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey="name"
          tick={{ fill: '#5f6570', fontSize: 10 }}
          axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#5f6570', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          unit={` ${unit}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="amount"
          stroke="#34d399"
          strokeWidth={2}
          fill="url(#trendGradient)"
          animationDuration={1200}
          animationEasing="ease-out"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
