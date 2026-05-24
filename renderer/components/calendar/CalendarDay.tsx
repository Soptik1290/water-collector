// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import styles from './CalendarDay.module.css';
import { useUIStore } from '../../store/useUIStore';

interface CalendarDayProps {
  date: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  amount: number;
  onClick: (date: string) => void;
}

function getRainClass(amount: number): string {
  if (amount <= 0) return '';
  if (amount <= 5) return styles.rainLight;
  if (amount <= 15) return styles.rainModerate;
  if (amount <= 30) return styles.rainHeavy;
  return styles.rainExtreme;
}

export default function CalendarDay({
  date,
  dayNumber,
  isCurrentMonth,
  isToday,
  amount,
  onClick,
}: CalendarDayProps) {
  const unit = useUIStore((s) => s.unit);
  const classes = [
    styles.day,
    isCurrentMonth ? styles.currentMonth : styles.otherMonth,
    isToday ? styles.today : '',
    getRainClass(amount),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} onClick={() => onClick(date)}>
      <span className={styles.dayNumber}>{dayNumber}</span>
      {amount > 0 && (
        <span className={styles.amount}>
          {amount.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} {unit}
        </span>
      )}
    </button>
  );
}
