// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import { useCalendar, MONTH_NAMES } from '../../hooks/useCalendar';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './CalendarHeader.module.css';

export default function CalendarHeader() {
  const { monthName, currentYear, nextMonth, prevMonth } = useCalendar();

  return (
    <div className={styles.header}>
      <button className={styles.navBtn} onClick={prevMonth} title="Předchozí měsíc">
        <ChevronLeft size={20} />
      </button>
      <h2 className={styles.title}>
        {monthName} {currentYear}
      </h2>
      <button className={styles.navBtn} onClick={nextMonth} title="Další měsíc">
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
