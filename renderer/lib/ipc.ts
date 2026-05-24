// @ts-nocheck
import type {
  RainfallRecord,
  StatsSummary,
  DailyData,
  MonthlyData,
  PeriodComparison,
  PeriodRange,
} from '../types';

function canInvoke(): boolean {
  return typeof window !== 'undefined' && !!window.ipc && typeof window.ipc.invoke === 'function';
}

async function invoke<T>(channel: string, fallback: T, ...args: unknown[]): Promise<T> {
  if (!canInvoke()) {
    return fallback;
  }
  return window.ipc.invoke<T>(channel, ...args);
}

const ipc = {
  async getMonthRecords(year: number, month: number): Promise<RainfallRecord[]> {
    return invoke<RainfallRecord[]>('rainfall:get-month', [], { year, month });
  },

  async getDayRecord(date: string): Promise<RainfallRecord | null> {
    return invoke<RainfallRecord | null>('rainfall:get-day', null, { date });
  },

  async upsertRecord(date: string, amount: number, note?: string): Promise<RainfallRecord> {
    return invoke<RainfallRecord>('rainfall:upsert', {} as RainfallRecord, { date, amount, note });
  },

  async deleteRecord(id: number): Promise<void> {
    return invoke<void>('rainfall:delete', undefined, { id });
  },

  async getRangeRecords(from: string, to: string): Promise<RainfallRecord[]> {
    return invoke<RainfallRecord[]>('rainfall:get-range', [], { from, to });
  },

  async getStatsSummary(): Promise<StatsSummary> {
    const fallback: StatsSummary = {
      today: 0, thisWeek: 0, thisMonth: 0, thisYear: 0,
      lastWeek: 0, lastMonth: 0, lastYear: 0,
    };
    return invoke<StatsSummary>('stats:summary', fallback);
  },

  async getDailyData(year: number, month: number): Promise<DailyData[]> {
    return invoke<DailyData[]>('stats:daily-data', [], { year, month });
  },

  async getMonthlyData(year: number): Promise<MonthlyData[]> {
    return invoke<MonthlyData[]>('stats:monthly-data', [], { year });
  },

  async comparePeriods(periodA: PeriodRange, periodB: PeriodRange): Promise<PeriodComparison> {
    return invoke<PeriodComparison>('stats:compare-periods', { periodA: 0, periodB: 0 }, { periodA, periodB });
  },

  async exportCsv(): Promise<string> {
    return invoke<string>('data:export-csv', '');
  },

  async exportJson(): Promise<string> {
    return invoke<string>('data:export-json', '[]');
  },
};

export default ipc;
