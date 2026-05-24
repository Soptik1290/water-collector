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
import { useRainfallStore } from '../../store/useRainfallStore';
import ipc from '../../lib/ipc';
import type { DailyData } from '../../types';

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

export default function DailyChart() {
  const { currentYear, currentMonth, unit } = useUIStore();
  const lastUpdate = useRainfallStore((s) => s.lastUpdate);
  const [data, setData] = useState<DailyData[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const result = await ipc.getDailyData(currentYear, currentMonth);
        // Fill all days of month
        const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
        const filled: DailyData[] = [];
        for (let d = 1; d <= daysInMonth; d++) {
          const dateStr = `${currentYear}-${String(currentMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const existing = result.find((r) => r.date === dateStr);
          filled.push({ date: String(d), amount: existing?.amount ?? 0, unit: useUIStore.getState().unit });
        }
        setData(filled);
      } catch {
        setData([]);
      }
    })();
  }, [currentYear, currentMonth, lastUpdate]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey="date"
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
          fill="#2b8ce6"
          radius={[3, 3, 0, 0]}
          animationDuration={800}
          animationEasing="ease-out"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
