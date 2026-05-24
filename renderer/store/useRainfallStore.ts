// @ts-nocheck
import { create } from 'zustand';
import type { RainfallRecord } from '../types';

interface RainfallState {
  records: RainfallRecord[];
  selectedDate: string | null;
  loading: boolean;
  lastUpdate: number;
  setRecords: (records: RainfallRecord[]) => void;
  setSelectedDate: (date: string | null) => void;
  setLoading: (loading: boolean) => void;
  setLastUpdate: () => void;
  getRecordByDate: (date: string) => RainfallRecord | undefined;
}

export const useRainfallStore = create<RainfallState>((set, get) => ({
  records: [],
  selectedDate: null,
  loading: false,
  lastUpdate: Date.now(),

  setRecords: (records) => set({ records }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setLoading: (loading) => set({ loading }),
  setLastUpdate: () => set({ lastUpdate: Date.now() }),

  getRecordByDate: (date) => {
    return get().records.find((r) => r.date === date);
  },
}));
