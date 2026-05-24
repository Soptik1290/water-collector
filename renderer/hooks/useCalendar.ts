// @ts-nocheck
import { useMemo } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isToday,
  isSameMonth,
} from 'date-fns';
import { useUIStore } from '../store/useUIStore';
import type { CalendarDay } from '../types';

export const MONTH_NAMES = [
  'Leden',
  'Únor',
  'Březen',
  'Duben',
  'Květen',
  'Červen',
  'Červenec',
  'Srpen',
  'Září',
  'Říjen',
  'Listopad',
  'Prosinec',
];

export const DAY_NAMES = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];

export function useCalendar() {
  const { currentYear, currentMonth, nextMonth, prevMonth } = useUIStore();

  const days = useMemo<CalendarDay[]>(() => {
    // month is 1-indexed from the store, Date constructor uses 0-indexed
    const monthDate = new Date(currentYear, currentMonth - 1, 1);
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);

    // Week starts on Monday (1)
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const allDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return allDays.map((day) => ({
      date: format(day, 'yyyy-MM-dd'),
      dayNumber: day.getDate(),
      isCurrentMonth: isSameMonth(day, monthDate),
      isToday: isToday(day),
    }));
  }, [currentYear, currentMonth]);

  const monthName = MONTH_NAMES[currentMonth - 1];

  return {
    days,
    monthName,
    currentYear,
    currentMonth,
    nextMonth,
    prevMonth,
  };
}
