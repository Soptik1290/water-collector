// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import { useStatistics } from '../../hooks/useStatistics';
import type { PeriodRange } from '../../types';
import styles from './PeriodSelector.module.css';

export default function PeriodSelector() {
  const { comparePeriods, comparison, comparing, clearComparison } = useStatistics();

  const [periodA, setPeriodA] = useState<PeriodRange>({ from: '', to: '' });
  const [periodB, setPeriodB] = useState<PeriodRange>({ from: '', to: '' });

  const canCompare =
    periodA.from && periodA.to && periodB.from && periodB.to && !comparing;

  const handleCompare = async () => {
    if (!canCompare) return;
    await comparePeriods(periodA, periodB);
  };

  const diff =
    comparison && comparison.periodB > 0
      ? ((comparison.periodA - comparison.periodB) / comparison.periodB) * 100
      : null;

  return (
    <div className={`${styles.container} animate-slideUp`}>
      <h3 className={styles.title}>Porovnání období</h3>

      <div className={styles.periods}>
        <div className={styles.period}>
          <span className={styles.periodLabel}>Období A</span>
          <div className={styles.dateInputs}>
            <input
              type="date"
              value={periodA.from}
              onChange={(e) => setPeriodA({ ...periodA, from: e.target.value })}
              className={styles.dateInput}
            />
            <span className={styles.dash}>—</span>
            <input
              type="date"
              value={periodA.to}
              onChange={(e) => setPeriodA({ ...periodA, to: e.target.value })}
              className={styles.dateInput}
            />
          </div>
        </div>

        <div className={styles.period}>
          <span className={styles.periodLabel}>Období B</span>
          <div className={styles.dateInputs}>
            <input
              type="date"
              value={periodB.from}
              onChange={(e) => setPeriodB({ ...periodB, from: e.target.value })}
              className={styles.dateInput}
            />
            <span className={styles.dash}>—</span>
            <input
              type="date"
              value={periodB.to}
              onChange={(e) => setPeriodB({ ...periodB, to: e.target.value })}
              className={styles.dateInput}
            />
          </div>
        </div>
      </div>

      <button
        className={styles.compareBtn}
        disabled={!canCompare}
        onClick={handleCompare}
      >
        {comparing ? 'Porovnávám...' : 'Porovnat'}
      </button>

      {comparison && (
        <div className={`${styles.result} animate-fadeIn`}>
          <div className={styles.resultRow}>
            <span className={styles.resultLabel}>Období A:</span>
            <span className={styles.resultValue}>
              {comparison.periodA.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} mm
            </span>
          </div>
          <div className={styles.resultRow}>
            <span className={styles.resultLabel}>Období B:</span>
            <span className={styles.resultValue}>
              {comparison.periodB.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} mm
            </span>
          </div>
          {diff !== null && (
            <div className={`${styles.resultDiff} ${diff >= 0 ? styles.positive : styles.negative}`}>
              Období A je o {Math.abs(diff).toLocaleString('cs-CZ', { maximumFractionDigits: 0 })}%{' '}
              {diff >= 0 ? 'vyšší' : 'nižší'} než Období B
            </div>
          )}
        </div>
      )}
    </div>
  );
}
