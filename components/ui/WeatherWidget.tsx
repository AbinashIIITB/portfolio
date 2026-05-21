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

/* ── Weather cloud + sun icon ────────────────────────────── */

function WeatherCloudSun() {
  return (
    <svg width="32" height="28" viewBox="0 0 40 32" fill="none" aria-hidden="true">
      {/* Sun behind cloud */}
      <circle cx="30" cy="12" r="6" fill="#FFD60A" opacity="0.9" />
      {/* Sun rays */}
      <line x1="30" y1="3" x2="30" y2="5" stroke="#FFD60A" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <line x1="37" y1="12" x2="35" y2="12" stroke="#FFD60A" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <line x1="35" y1="6" x2="33.5" y2="7.5" stroke="#FFD60A" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <line x1="35" y1="18" x2="33.5" y2="16.5" stroke="#FFD60A" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      {/* Cloud */}
      <path
        d="M10 27 C5 27 2 24 2 20.5 C2 17 5 14.5 8 14.5 C8.5 11 11 8 15 8 C19 8 22 11 22.5 14 C26 14.5 28 17 28 20 C28 24 25 27 21 27 Z"
        fill="white"
        opacity="0.95"
      />
    </svg>
  );
}

/* ── WeatherWidget ───────────────────────────────────────── */

export default function WeatherWidget() {
  const isMobile = useIsMobile();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 }}
      style={{
        width: isMobile ? '130px' : '150px',
        borderRadius: '14px',
        background: 'linear-gradient(165deg, rgba(45,95,154,0.75) 0%, rgba(27,63,107,0.8) 40%, rgba(15,40,71,0.85) 100%)',
        backdropFilter: 'blur(40px) saturate(200%)',
        WebkitBackdropFilter: 'blur(40px) saturate(200%)',
        border: '0.5px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.08), inset 0 0.5px 0 rgba(255,255,255,0.25)',
        overflow: 'hidden',
        userSelect: 'none',
        padding: '10px 12px 10px',
        color: '#fff',
      }}
    >
      {/* Location */}
      <div
        style={{
          fontSize: '11px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '3px',
          marginBottom: '2px',
        }}
      >
        Bhadrak
        <svg width="8" height="8" viewBox="0 0 16 16" fill="white" aria-hidden="true">
          <path d="M8 0l2 6h6l-5 3.5 2 6.5-5-4-5 4 2-6.5L0 6h6z" opacity="0.7" />
        </svg>
      </div>

      {/* Temperature */}
      <div
        style={{
          fontSize: '38px',
          fontWeight: 300,
          lineHeight: 1,
          letterSpacing: '-2px',
          marginBottom: '4px',
        }}
      >
        30°
      </div>

      {/* Weather icon */}
      <div style={{ marginBottom: '4px' }}>
        <WeatherCloudSun />
      </div>

      {/* Condition */}
      <div
        style={{
          fontSize: '11px',
          fontWeight: 500,
          opacity: 0.85,
          marginBottom: '2px',
        }}
      >
        Partly Cloudy
      </div>

      {/* Hi/Lo */}
      <div
        style={{
          fontSize: '10px',
          opacity: 0.65,
          fontWeight: 500,
        }}
      >
        H:40° L:28°
      </div>
    </motion.div>
  );
}
