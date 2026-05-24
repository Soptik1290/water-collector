import { ipcMain } from 'electron'
import {
  getMonthRecords,
  getDayRecord,
  upsertRecord,
  deleteRecord,
  getRangeRecords,
  getSum,
  getDailyData,
  getMonthlyData,
  getAllRecords,
} from '../database/queries'

/**
 * Helper: get ISO date string for today.
 */
function toLocalISOString(d: Date): string {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

/**
 * Helper: get ISO date string for today.
 */
function today(): string {
  return toLocalISOString(new Date())
}

/**
 * Helper: get the Monday of the week containing the given date.
 * ISO weeks start on Monday.
 */
function getMonday(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  const day = d.getDay()
  const diff = day === 0 ? 6 : day - 1
  d.setDate(d.getDate() - diff)
  return toLocalISOString(d)
}

/**
 * Helper: get the Sunday of the week containing the given date.
 */
function getSunday(dateStr: string): string {
  const monday = getMonday(dateStr)
  const d = new Date(monday + 'T12:00:00')
  d.setDate(d.getDate() + 6)
  return toLocalISOString(d)
}

/**
 * Helper: get first day of the month for a given date.
 */
function firstOfMonth(dateStr: string): string {
  return dateStr.slice(0, 7) + '-01'
}

/**
 * Helper: get last day of the month for a given date.
 */
function lastOfMonth(dateStr: string): string {
  const [y, m] = dateStr.slice(0, 7).split('-').map(Number)
  const last = new Date(y!, m!, 0, 12, 0, 0)
  return toLocalISOString(last)
}

/**
 * Helper: get first day of the year for a given date.
 */
function firstOfYear(dateStr: string): string {
  return dateStr.slice(0, 4) + '-01-01'
}

/**
 * Helper: get last day of the year for a given date.
 */
function lastOfYear(dateStr: string): string {
  return dateStr.slice(0, 4) + '-12-31'
}

/**
 * Helper: shift a date string by N days.
 */
function shiftDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return toLocalISOString(d)
}

/**
 * Helper: shift a date string by N months (same day).
 * Clamps to last day of month if needed.
 */
function shiftMonths(dateStr: string, months: number): string {
  const [y, m, d] = dateStr.split('-').map(Number)
  const targetMonth = m! - 1 + months
  let date = new Date(y!, targetMonth, d!, 12, 0, 0)
  if (date.getMonth() !== ((targetMonth % 12) + 12) % 12) {
    date = new Date(y!, targetMonth + 1, 0, 12, 0, 0)
  }
  return toLocalISOString(date)
}

/**
 * Escape a value for CSV: wrap in quotes if it contains comma, quote, or newline.
 */
function csvEscape(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return '"' + value.replace(/"/g, '""') + '"'
  }
  return value
}

/**
 * Register all IPC handlers for rainfall CRUD, statistics, and export.
 */
export function registerIpcHandlers(): void {
  // ── Rainfall CRUD ──────────────────────────────────────────────

  ipcMain.handle(
    'rainfall:get-month',
    (_event, params: { year: number; month: number }) => {
      try {
        return getMonthRecords(params.year, params.month)
      } catch (err) {
        console.error('rainfall:get-month error:', err)
        throw err
      }
    }
  )

  ipcMain.handle(
    'rainfall:get-day',
    (_event, params: { date: string }) => {
      try {
        return getDayRecord(params.date)
      } catch (err) {
        console.error('rainfall:get-day error:', err)
        throw err
      }
    }
  )

  ipcMain.handle(
    'rainfall:upsert',
    (_event, params: { date: string; amount: number; note?: string }) => {
      try {
        return upsertRecord(params.date, params.amount, params.note)
      } catch (err) {
        console.error('rainfall:upsert error:', err)
        throw err
      }
    }
  )

  ipcMain.handle(
    'rainfall:delete',
    (_event, params: { id: number }) => {
      try {
        deleteRecord(params.id)
      } catch (err) {
        console.error('rainfall:delete error:', err)
        throw err
      }
    }
  )

  ipcMain.handle(
    'rainfall:get-range',
    (_event, params: { from: string; to: string }) => {
      try {
        return getRangeRecords(params.from, params.to)
      } catch (err) {
        console.error('rainfall:get-range error:', err)
        throw err
      }
    }
  )

  // ── Statistics ──────────────────────────────────────────────────

  ipcMain.handle('stats:summary', () => {
    try {
      const t = today()

      // Current periods
      const todayAmount = getSum(t, t)

      const thisWeekFrom = getMonday(t)
      const thisWeekTo = getSunday(t)
      const thisWeek = getSum(thisWeekFrom, thisWeekTo)

      const thisMonthFrom = firstOfMonth(t)
      const thisMonthTo = lastOfMonth(t)
      const thisMonth = getSum(thisMonthFrom, thisMonthTo)

      const thisYearFrom = firstOfYear(t)
      const thisYearTo = lastOfYear(t)
      const thisYear = getSum(thisYearFrom, thisYearTo)

      // Previous periods
      const lastWeekSunday = shiftDays(thisWeekFrom, -1)
      const lastWeekMonday = getMonday(lastWeekSunday)
      const lastWeek = getSum(lastWeekMonday, lastWeekSunday)

      const lastMonthDate = shiftMonths(t, -1)
      const lastMonthFrom = firstOfMonth(lastMonthDate)
      const lastMonthTo = lastOfMonth(lastMonthDate)
      const lastMonth = getSum(lastMonthFrom, lastMonthTo)

      const lastYearStr = String(Number(t.slice(0, 4)) - 1)
      const lastYear = getSum(`${lastYearStr}-01-01`, `${lastYearStr}-12-31`)

      return {
        today: todayAmount,
        thisWeek,
        thisMonth,
        thisYear,
        lastWeek,
        lastMonth,
        lastYear,
      }
    } catch (err) {
      console.error('stats:summary error:', err)
      throw err
    }
  })

  ipcMain.handle(
    'stats:daily-data',
    (_event, params: { year: number; month: number }) => {
      try {
        return getDailyData(params.year, params.month)
      } catch (err) {
        console.error('stats:daily-data error:', err)
        throw err
      }
    }
  )

  ipcMain.handle(
    'stats:monthly-data',
    (_event, params: { year: number }) => {
      try {
        return getMonthlyData(params.year)
      } catch (err) {
        console.error('stats:monthly-data error:', err)
        throw err
      }
    }
  )

  ipcMain.handle(
    'stats:compare-periods',
    (
      _event,
      params: {
        periodA: { from: string; to: string }
        periodB: { from: string; to: string }
      }
    ) => {
      try {
        return {
          periodA: getSum(params.periodA.from, params.periodA.to),
          periodB: getSum(params.periodB.from, params.periodB.to),
        }
      } catch (err) {
        console.error('stats:compare-periods error:', err)
        throw err
      }
    }
  )

  // ── Export ──────────────────────────────────────────────────────

  ipcMain.handle('data:export-csv', () => {
    try {
      const records = getAllRecords()
      const header = 'datum,množství_mm,poznámka'
      const rows = records.map((r) => {
        const note = r.note ? csvEscape(r.note) : ''
        return `${r.date},${r.amount},${note}`
      })
      return [header, ...rows].join('\n')
    } catch (err) {
      console.error('data:export-csv error:', err)
      throw err
    }
  })

  ipcMain.handle('data:export-json', () => {
    try {
      const records = getAllRecords()
      return JSON.stringify(records, null, 2)
    } catch (err) {
      console.error('data:export-json error:', err)
      throw err
    }
  })
}
