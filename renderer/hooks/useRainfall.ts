// @ts-nocheck
import { useEffect, useCallback } from 'react';
import { useRainfallStore } from '../store/useRainfallStore';
import { useUIStore } from '../store/useUIStore';
import ipc from '../lib/ipc';

export function useRainfall() {
  const { records, selectedDate, loading, setRecords, setLoading } = useRainfallStore();
  const { currentYear, currentMonth } = useUIStore();

  const fetchRecords = useCallback(async () => {
    try {
      setLoading(true);
      const data = await ipc.getMonthRecords(currentYear, currentMonth);
      setRecords(data);
    } catch (err) {
      console.error('Failed to fetch month records:', err);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, [currentYear, currentMonth, setRecords, setLoading]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const upsertRecord = useCallback(
    async (date: string, amount: number, note?: string) => {
      try {
        await ipc.upsertRecord(date, amount, note);
        await fetchRecords();
        useRainfallStore.getState().setLastUpdate();
      } catch (err) {
        console.error('Failed to upsert record:', err);
      }
    },
    [fetchRecords]
  );

  const deleteRecord = useCallback(
    async (id: number) => {
      try {
        await ipc.deleteRecord(id);
        await fetchRecords();
        useRainfallStore.getState().setLastUpdate();
      } catch (err) {
        console.error('Failed to delete record:', err);
      }
    },
    [fetchRecords]
  );

  const getAmountForDate = useCallback(
    (date: string): number => {
      const record = records.find((r) => r.date === date);
      return record?.amount ?? 0;
    },
    [records]
  );

  return {
    records,
    selectedDate,
    loading,
    upsertRecord,
    deleteRecord,
    getAmountForDate,
    refetch: fetchRecords,
  };
}
