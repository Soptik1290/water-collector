// @ts-nocheck
import { useState, useEffect, useCallback } from 'react';
import type { StatsSummary, PeriodComparison, PeriodRange } from '../types';
import ipc from '../lib/ipc';
import { useRainfallStore } from '../store/useRainfallStore';

export function useStatistics() {
  const [stats, setStats] = useState<StatsSummary | null>(null);
  const [comparison, setComparison] = useState<PeriodComparison | null>(null);
  const [loading, setLoading] = useState(true);
  const [comparing, setComparing] = useState(false);

  const lastUpdate = useRainfallStore((s) => s.lastUpdate);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      const data = await ipc.getStatsSummary();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch statistics:', err);
    } finally {
      setLoading(false);
    }
  }, [lastUpdate]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const comparePeriods = useCallback(
    async (periodA: PeriodRange, periodB: PeriodRange) => {
      try {
        setComparing(true);
        const result = await ipc.comparePeriods(periodA, periodB);
        setComparison(result);
        return result;
      } catch (err) {
        console.error('Failed to compare periods:', err);
        return null;
      } finally {
        setComparing(false);
      }
    },
    []
  );

  const clearComparison = useCallback(() => {
    setComparison(null);
  }, []);

  return {
    stats,
    comparison,
    loading,
    comparing,
    comparePeriods,
    clearComparison,
    refetch: fetchStats,
  };
}
