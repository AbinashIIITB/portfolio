'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/* ── useIsMobile ────────────────────────────────────────── */

function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 639px)');
    setMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);
  return mobile;
}

/* ── CalendarWidget ──────────────────────────────────────── */

export default function CalendarWidget() {
  const [now, setNow] = useState<Date | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    setNow(new Date());
  }, []);

  if (!now) return null;

  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();

  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // Get first day of month and total days
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Build calendar grid
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  // Pad to fill remaining row
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        width: isMobile ? '130px' : '150px',
        borderRadius: '14px',
        background: 'rgba(255, 255, 255, 0.55)',
        backdropFilter: 'blur(40px) saturate(200%)',
        WebkitBackdropFilter: 'blur(40px) saturate(200%)',
        border: '0.5px solid rgba(255, 255, 255, 0.65)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1), 0 1px 4px rgba(0,0,0,0.06), inset 0 0.5px 0 rgba(255,255,255,0.8)',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Month header */}
      <div
        style={{
          padding: '6px 10px 4px',
          fontSize: '11px',
          fontWeight: 700,
          color: '#FF3B30',
          letterSpacing: '0.04em',
        }}
      >
        {monthNames[month]}
      </div>

      {/* Day labels */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          padding: '0 6px',
          gap: '0',
        }}
      >
        {dayLabels.map((d, i) => (
          <div
            key={`label-${i}`}
            style={{
              textAlign: 'center',
              fontSize: '8px',
              fontWeight: 600,
              color: 'rgba(0, 0, 0, 0.35)',
              padding: '1px 0',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          padding: '0 6px 8px',
          gap: '0',
        }}
      >
        {cells.map((day, i) => {
          const isToday = day === today;
          return (
            <div
              key={`cell-${i}`}
              style={{
                textAlign: 'center',
                fontSize: '10px',
                fontWeight: isToday ? 700 : 400,
                color: isToday ? '#fff' : day ? 'rgba(0, 0, 0, 0.75)' : 'transparent',
                padding: '2px 0',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '16px',
              }}
            >
              {isToday && (
                <div
                  style={{
                    position: 'absolute',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: '#007AFF',
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{day ?? ''}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
