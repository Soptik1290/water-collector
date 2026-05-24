// @ts-nocheck
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRainfallStore } from '../../store/useRainfallStore';
import { useUIStore } from '../../store/useUIStore';
import { useRainfall } from '../../hooks/useRainfall';
import { X, Droplets, Trash2, Save } from 'lucide-react';
import styles from './RainfallModal.module.css';

const MONTH_NAMES = [
  'ledna', 'února', 'března', 'dubna', 'května', 'června',
  'července', 'srpna', 'září', 'října', 'listopadu', 'prosince',
];

function formatDateCz(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d}. ${MONTH_NAMES[m! - 1]} ${y}`;
}

export default function RainfallModal() {
  const { selectedDate } = useRainfallStore();
  const { modalOpen, closeModal, unit } = useUIStore();
  const { records, upsertRecord, deleteRecord } = useRainfall();

  const existingRecord = selectedDate
    ? records.find((r) => r.date === selectedDate)
    : undefined;

  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (modalOpen && existingRecord) {
      setAmount(String(existingRecord.amount));
      setNote(existingRecord.note ?? '');
    } else if (modalOpen) {
      setAmount('');
      setNote('');
    }
  }, [modalOpen, existingRecord]);

  const handleSave = useCallback(async () => {
    if (!selectedDate) return;
    const val = parseFloat(amount.replace(',', '.'));
    if (isNaN(val) || val < 0) return;
    await upsertRecord(selectedDate, val, note || undefined);
    closeModal();
  }, [selectedDate, amount, note, upsertRecord, closeModal]);

  const handleDelete = useCallback(async () => {
    if (!existingRecord) return;
    await deleteRecord(existingRecord.id);
    closeModal();
  }, [existingRecord, deleteRecord, closeModal]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (modalOpen) {
      window.addEventListener('keydown', handler);
      return () => window.removeEventListener('keydown', handler);
    }
  }, [modalOpen, closeModal]);

  return (
    <AnimatePresence>
      {modalOpen && selectedDate && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeModal}
        >
          <motion.div
            className={styles.card}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.header}>
              <div className={styles.headerLeft}>
                <Droplets size={20} className={styles.headerIcon} />
                <h3 className={styles.title}>
                  {existingRecord ? 'Upravit záznam' : 'Nový záznam'}
                </h3>
              </div>
              <button className={styles.closeBtn} onClick={closeModal}>
                <X size={18} />
              </button>
            </div>

            <div className={styles.dateDisplay}>{formatDateCz(selectedDate)}</div>

            <div className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Množství srážek ({unit})</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  className={styles.input}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.0"
                  autoFocus
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Poznámka (volitelné)</label>
                <textarea
                  className={styles.textarea}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Např. bouřka, mrholení..."
                  rows={3}
                />
              </div>
            </div>

            <div className={styles.actions}>
              {existingRecord && (
                <button className={styles.deleteBtn} onClick={handleDelete}>
                  <Trash2 size={16} />
                  Smazat
                </button>
              )}
              <button className={styles.saveBtn} onClick={handleSave}>
                <Save size={16} />
                Uložit
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
