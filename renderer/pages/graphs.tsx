// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import Head from 'next/head';
import dynamic from 'next/dynamic';
import ChartContainer from '../components/charts/ChartContainer';
import { useUIStore } from '../store/useUIStore';
import { MONTH_NAMES } from '../hooks/useCalendar';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DailyChart = dynamic(() => import('../components/charts/DailyChart'), { ssr: false });
const MonthlyChart = dynamic(() => import('../components/charts/MonthlyChart'), { ssr: false });
const TrendChart = dynamic(() => import('../components/charts/TrendChart'), { ssr: false });

export default function GraphsPage() {
  const { currentYear, currentMonth } = useUIStore();
  const [chartYear, setChartYear] = useState(currentYear);

  return (
    <>
      <Head>
        <title>Sběrač srážek – Grafy</title>
      </Head>

      <div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
        }}>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
          }}>
            Grafy
          </h1>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <button
              onClick={() => setChartYear((y) => y - 1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <span style={{ fontWeight: 600, fontSize: '1rem', minWidth: '50px', textAlign: 'center' }}>
              {chartYear}
            </span>
            <button
              onClick={() => setChartYear((y) => y + 1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <ChartContainer
            title={`Denní srážky – ${MONTH_NAMES[currentMonth - 1]} ${currentYear}`}
            delay={0}
          >
            <DailyChart />
          </ChartContainer>

          <ChartContainer title={`Měsíční souhrn – ${chartYear}`} delay={100}>
            <MonthlyChart year={chartYear} />
          </ChartContainer>

          <ChartContainer title="Trend za posledních 12 měsíců" delay={200}>
            <TrendChart />
          </ChartContainer>
        </div>
      </div>
    </>
  );
}
