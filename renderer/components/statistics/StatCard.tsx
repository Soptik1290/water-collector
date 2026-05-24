// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: number;
  previousValue?: number;
  previousLabel?: string;
  icon?: React.ReactNode;
  delay?: number;
}

export default function StatCard({
  label,
  value,
  previousValue,
  previousLabel,
  icon,
  delay = 0,
}: StatCardProps) {
  const { unit } = useUIStore();
  const diff =
    previousValue !== undefined && previousValue > 0
      ? ((value - previousValue) / previousValue) * 100
      : null;

  const isPositive = diff !== null && diff > 0;
  const isNegative = diff !== null && diff < 0;

  return (
    <div
      className={`${styles.card} animate-slideUp`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
      <div className={styles.value}>
        {value.toLocaleString('cs-CZ', { maximumFractionDigits: 1 })}
        <span className={styles.unit}>{unit}</span>
      </div>
      {diff !== null && (
        <div
          className={`${styles.comparison} ${
            isPositive ? styles.positive : isNegative ? styles.negative : styles.neutral
          }`}
        >
          {isPositive ? (
            <TrendingUp size={14} />
          ) : isNegative ? (
            <TrendingDown size={14} />
          ) : (
            <Minus size={14} />
          )}
          <span>
            {Math.abs(diff).toLocaleString('cs-CZ', { maximumFractionDigits: 0 })}%
          </span>
          {previousLabel && (
            <span className={styles.compLabel}>vs {previousLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
