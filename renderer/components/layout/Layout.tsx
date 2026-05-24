// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import Sidebar from './Sidebar';
import styles from './Layout.module.css';
import { useUIStore } from '../../store/useUIStore';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { theme } = useUIStore();

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={`${styles.main} animate-fadeIn`}>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
