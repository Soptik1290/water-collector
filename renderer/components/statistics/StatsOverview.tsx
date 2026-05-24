// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import { useStatistics } from '../../hooks/useStatistics';
import { CloudRain, Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import StatCard from './StatCard';
import styles from './StatsOverview.module.css';

export default function StatsOverview() {
  const { stats, loading } = useStatistics();

  if (loading || !stats) {
    return (
      <div className={styles.grid}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`${styles.skeleton} animate-shimmer`} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      <StatCard
        label="Dnes"
        value={stats.today}
        icon={<CloudRain size={18} />}
        delay={0}
      />
      <StatCard
        label="Tento týden"
        value={stats.thisWeek}
        previousValue={stats.lastWeek}
        previousLabel="minulý týden"
        icon={<Calendar size={18} />}
        delay={50}
      />
      <StatCard
        label="Tento měsíc"
        value={stats.thisMonth}
        previousValue={stats.lastMonth}
        previousLabel="minulý měsíc"
        icon={<CalendarDays size={18} />}
        delay={100}
      />
      <StatCard
        label="Tento rok"
        value={stats.thisYear}
        previousValue={stats.lastYear}
        previousLabel="minulý rok"
        icon={<CalendarRange size={18} />}
        delay={150}
      />
    </div>
  );
}
