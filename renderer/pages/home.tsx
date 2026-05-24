// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import Head from 'next/head';
import CalendarHeader from '../components/calendar/CalendarHeader';
import Calendar from '../components/calendar/Calendar';
import RainfallModal from '../components/rainfall/RainfallModal';
import { useRainfall } from '../hooks/useRainfall';
import { useUIStore } from '../store/useUIStore';
import { MONTH_NAMES } from '../hooks/useCalendar';
import { CloudRain, Droplets } from 'lucide-react';

export default function HomePage() {
  const { records } = useRainfall();
  const { currentMonth, currentYear, unit } = useUIStore();

  const monthTotal = records.reduce((sum, r) => sum + r.amount, 0);
  const todayStr = new Date().toISOString().split('T')[0];
  const todayRecord = records.find((r) => r.date === todayStr);

  return (
    <>
      <Head>
        <title>Sběrač srážek – Kalendář</title>
      </Head>

      <div style={{ marginBottom: '24px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          marginBottom: '24px',
          flexWrap: 'wrap',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
          }}>
            <CloudRain size={16} style={{ color: 'var(--accent-400)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>Dnes:</span>
            <span style={{ fontWeight: 600 }}>
              {(todayRecord?.amount ?? 0).toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} {unit}
            </span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
          }}>
            <Droplets size={16} style={{ color: 'var(--accent-400)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>
              {MONTH_NAMES[currentMonth - 1]} {currentYear}:
            </span>
            <span style={{ fontWeight: 600 }}>
              {monthTotal.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} {unit}
            </span>
          </div>
        </div>

        <CalendarHeader />
        <Calendar />
      </div>

      <RainfallModal />
    </>
  );
}
