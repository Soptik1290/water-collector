// @ts-nocheck
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays,
  BarChart3,
  TrendingUp,
  Droplets,
  Sun,
  Moon,
  Download,
  Menu,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import styles from './Sidebar.module.css';
import { useUIStore } from '../../store/useUIStore';
import ipc from '../../lib/ipc';

const NAV_ITEMS = [
  { href: '/home', icon: CalendarDays, label: 'Kalendář' },
  { href: '/statistics', icon: BarChart3, label: 'Statistiky' },
  { href: '/graphs', icon: TrendingUp, label: 'Grafy' },
];

export default function Sidebar() {
  const router = useRouter();
  const { theme, unit, sidebarExpanded, toggleTheme, toggleUnit, toggleSidebar } = useUIStore();

  const handleExport = async () => {
    try {
      const csvData = await ipc.exportCsv();
      if (!csvData) return;
      
      const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `water-collector-export-${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export failed:', err);
    }
  };

  return (
    <motion.nav
      className={styles.sidebar}
      initial={false}
      animate={{ width: sidebarExpanded ? 240 : 64 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <div className={styles.header}>
        <div className={styles.logo}>
          <Droplets size={24} className={styles.logoIcon} />
        </div>
        <AnimatePresence>
          {sidebarExpanded && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className={styles.brandName}
            >
              Water Collector
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.nav}>
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive =
            router.pathname === href ||
            (href === '/home' && router.pathname === '/');

          return (
            <Link
              key={href}
              href={href}
              className={`${styles.navItem} ${isActive ? styles.active : ''} ${sidebarExpanded ? styles.expandedItem : ''}`}
              title={!sidebarExpanded ? label : undefined}
            >
              <div className={styles.iconWrapper}>
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              </div>
              <AnimatePresence>
                {sidebarExpanded && (
                  <motion.span
                    className={styles.navLabel}
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {!sidebarExpanded && <span className={styles.tooltip}>{label}</span>}
            </Link>
          );
        })}
      </div>

      <div className={styles.bottomSection}>
        <button
          onClick={toggleUnit}
          className={`${styles.navItem} ${sidebarExpanded ? styles.expandedItem : ''}`}
          title={!sidebarExpanded ? 'Přepnout jednotky' : undefined}
        >
          <div className={styles.iconWrapper} style={{ fontSize: '12px', fontWeight: 'bold' }}>
            {unit === 'mm' ? 'mm' : 'l/m²'}
          </div>
          <AnimatePresence>
            {sidebarExpanded && (
              <motion.span className={styles.navLabel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Jednotky: {unit}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          onClick={toggleTheme}
          className={`${styles.navItem} ${sidebarExpanded ? styles.expandedItem : ''}`}
          title={!sidebarExpanded ? 'Přepnout motiv' : undefined}
        >
          <div className={styles.iconWrapper}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </div>
          <AnimatePresence>
            {sidebarExpanded && (
              <motion.span className={styles.navLabel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Motiv: {theme === 'dark' ? 'Tmavý' : 'Světlý'}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          onClick={handleExport}
          className={`${styles.navItem} ${sidebarExpanded ? styles.expandedItem : ''}`}
          title={!sidebarExpanded ? 'Exportovat data' : undefined}
        >
          <div className={styles.iconWrapper}>
            <Download size={20} />
          </div>
          <AnimatePresence>
            {sidebarExpanded && (
              <motion.span className={styles.navLabel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Export dat (CSV)
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <div className={styles.footer}>
        <button className={styles.toggleBtn} onClick={toggleSidebar}>
          {sidebarExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>
    </motion.nav>
  );
}
