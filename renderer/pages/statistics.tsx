// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import Head from 'next/head';
import StatsOverview from '../components/statistics/StatsOverview';
import PeriodSelector from '../components/statistics/PeriodSelector';

export default function StatisticsPage() {
  return (
    <>
      <Head>
        <title>Sběrač srážek – Statistiky</title>
      </Head>

      <div>
        <h1 style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          marginBottom: '24px',
          letterSpacing: '-0.02em',
        }}>
          Statistiky
        </h1>

        <StatsOverview />
        <PeriodSelector />
      </div>
    </>
  );
}
