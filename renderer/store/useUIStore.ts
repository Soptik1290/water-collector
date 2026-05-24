// @ts-nocheck
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  currentYear: number;
  currentMonth: number; // 1-12
  modalOpen: boolean;
  theme: 'dark' | 'light';
  unit: 'mm' | 'l/m2';
  sidebarExpanded: boolean;
  setMonth: (month: number) => void;
  setYear: (year: number) => void;
  setYearMonth: (year: number, month: number) => void;
  nextMonth: () => void;
  prevMonth: () => void;
  openModal: () => void;
  closeModal: () => void;
  toggleTheme: () => void;
  toggleUnit: () => void;
  toggleSidebar: () => void;
}

const now = new Date();

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth() + 1,
      modalOpen: false,
      theme: 'dark',
      unit: 'mm',
      sidebarExpanded: false,

      setMonth: (month) => set({ currentMonth: month }),
      setYear: (year) => set({ currentYear: year }),
      setYearMonth: (year, month) => set({ currentYear: year, currentMonth: month }),

      nextMonth: () =>
        set((state) => {
          if (state.currentMonth === 12) {
            return { currentMonth: 1, currentYear: state.currentYear + 1 };
          }
          return { currentMonth: state.currentMonth + 1 };
        }),

      prevMonth: () =>
        set((state) => {
          if (state.currentMonth === 1) {
            return { currentMonth: 12, currentYear: state.currentYear - 1 };
          }
          return { currentMonth: state.currentMonth - 1 };
        }),

      openModal: () => set({ modalOpen: true }),
      closeModal: () => set({ modalOpen: false }),
      
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      toggleUnit: () => set((state) => ({ unit: state.unit === 'mm' ? 'l/m2' : 'mm' })),
      toggleSidebar: () => set((state) => ({ sidebarExpanded: !state.sidebarExpanded })),
    }),
    {
      name: 'water-collector-ui',
      partialize: (state) => ({ 
        theme: state.theme, 
        unit: state.unit, 
        sidebarExpanded: state.sidebarExpanded 
      }),
    }
  )
);
