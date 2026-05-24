// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import { useCalendar, DAY_NAMES } from '../../hooks/useCalendar';
import { useRainfall } from '../../hooks/useRainfall';
import { useRainfallStore } from '../../store/useRainfallStore';
import { useUIStore } from '../../store/useUIStore';
import CalendarDay from './CalendarDay';
import styles from './Calendar.module.css';

export default function Calendar() {
  const { days } = useCalendar();
  const { getAmountForDate } = useRainfall();
  const { setSelectedDate } = useRainfallStore();
  const { openModal } = useUIStore();

  const handleDayClick = (date: string) => {
    setSelectedDate(date);
    openModal();
  };

  return (
    <div className={`${styles.calendar} animate-fadeIn`}>
      <div className={styles.dayHeaders}>
        {DAY_NAMES.map((name) => (
          <div key={name} className={styles.dayHeader}>
            {name}
          </div>
        ))}
      </div>
      <div className={styles.grid}>
        {days.map((day, i) => (
          <CalendarDay
            key={day.date}
            date={day.date}
            dayNumber={day.dayNumber}
            isCurrentMonth={day.isCurrentMonth}
            isToday={day.isToday}
            amount={getAmountForDate(day.date)}
            onClick={handleDayClick}
          />
        ))}
      </div>
    </div>
  );
}
