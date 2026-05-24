// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useUIStore } from '../../store/useUIStore';
import ipc from '../../lib/ipc';
import { useRainfallStore } from '../../store/useRainfallStore';
import type { MonthlyData } from '../../types';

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
      <p style={{ color: '#4da8f0', fontWeight: 600 }}>
        {payload[0].value.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} {payload[0].payload.unit}
      </p>
    </div>
  );
};

interface MonthlyChartProps {
  year: number;
}

export default function MonthlyChart({ year }: MonthlyChartProps) {
  const { unit } = useUIStore();
  const lastUpdate = useRainfallStore((s) => s.lastUpdate);
  const [data, setData] = useState<{ name: string; amount: number }[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const result = await ipc.getMonthlyData(year);
        const filled = MONTH_SHORT.map((name, i) => {
          const existing = result.find((r) => r.month === i + 1);
          return { name, amount: existing?.amount ?? 0, unit: useUIStore.getState().unit };
        });
        setData(filled);
      } catch {
        setData(MONTH_SHORT.map((name) => ({ name, amount: 0 })));
      }
    })();
  }, [year, lastUpdate]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey="name"
          tick={{ fill: '#5f6570', fontSize: 11 }}
          axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#5f6570', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          unit={` ${unit}`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Bar
          dataKey="amount"
          fill="#1677d2"
          radius={[4, 4, 0, 0]}
          animationDuration={1000}
          animationEasing="ease-out"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
