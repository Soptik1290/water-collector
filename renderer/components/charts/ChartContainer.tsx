// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import styles from './ChartContainer.module.css';

interface ChartContainerProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

export default function ChartContainer({ title, children, delay = 0 }: ChartContainerProps) {
  return (
    <div className={`${styles.container} animate-slideUp`} style={{ animationDelay: `${delay}ms` }}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.chartArea}>{children}</div>
    </div>
  );
}
