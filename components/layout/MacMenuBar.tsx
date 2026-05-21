'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/* ── Live clock in macOS format ──────────────────────────── */

function useLiveClock(): string {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const format = () => {
      const now = new Date();
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const day = days[now.getDay()];
      const date = now.getDate();
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const month = months[now.getMonth()];
      const h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${day} ${date} ${month} ${h12}:${m}:${s} ${ampm}`;
    };

    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/* ── Inline SVG icons (14px) ─────────────────────────────── */

function SettingsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function ThemeToggleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function BrightnessIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function NightLightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      <path d="M19 3v4M21 5h-4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ControlCenterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="2" y="2" width="8" height="8" rx="2" opacity="0.8" />
      <rect x="14" y="2" width="8" height="8" rx="2" opacity="0.8" />
      <rect x="2" y="14" width="8" height="8" rx="2" opacity="0.8" />
      <rect x="14" y="14" width="8" height="8" rx="2" opacity="0.8" />
    </svg>
  );
}

function SiriIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="12" r="10" opacity="0.15" />
      <circle cx="12" cy="12" r="6" opacity="0.3" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/* ── Menu item component ─────────────────────────────────── */

function MenuItem({ label, bold = false }: { label: string; bold?: boolean }) {
  return (
    <span
      className="px-1.5 py-0.5 rounded transition-colors duration-100 hover:bg-black/8"
      style={{
        fontSize: '13px',
        fontWeight: bold ? 600 : 400,
        color: 'rgba(0, 0, 0, 0.88)',
        letterSpacing: '-0.01em',
      }}
    >
      {label}
    </span>
  );
}

/* ── Active window name map ──────────────────────────────── */

const WINDOW_NAMES: Record<string, string> = {
  finder: 'Finder',
  about: 'About',
  projects: 'Projects',
  writing: 'Notes',
  works: 'Other Works',
  stack: 'Terminal',
  contact: 'Mail',
  music: 'Music',
  photos: 'Photos',
  messages: 'Messages',
  maps: 'Maps',
};

/* ── MacMenuBar ──────────────────────────────────────────── */

export default function MacMenuBar() {
  const clock = useLiveClock();
  const [activeApp, setActiveApp] = useState('Abinash Mohanty');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 639px)');
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const handleFocus = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.id && WINDOW_NAMES[detail.id]) {
        setActiveApp(WINDOW_NAMES[detail.id]);
      }
    };

    const handleClose = () => {
      setActiveApp('Abinash Mohanty');
    };

    window.addEventListener('focus-window', handleFocus);
    window.addEventListener('close-window', handleClose);
    return () => {
      window.removeEventListener('focus-window', handleFocus);
      window.removeEventListener('close-window', handleClose);
    };
  }, []);

  // Abbreviate clock on mobile: hide seconds and date
  const mobileClock = clock.replace(/:\d{2}\s/, ' ').replace(/^[A-Za-z]+\s\d+\s[A-Za-z]+\s/, '');

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
      className="relative z-50 flex w-full select-none items-center justify-between"
      style={{
        height: isMobile ? '22px' : '24px',
        padding: isMobile ? '0 6px' : '0 10px 0 8px',
        background: 'rgba(244, 244, 244, 0.55)',
        backdropFilter: 'blur(50px) saturate(220%)',
        WebkitBackdropFilter: 'blur(50px) saturate(220%)',
        borderBottom: '0.5px solid rgba(0, 0, 0, 0.1)',
        boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.05), 0 1px 6px rgba(0,0,0,0.04)',
      }}
    >
      {/* Left: Apple logo + app menus */}
      <div className="flex items-center gap-0.5">
        {/* Apple logo */}
        <span
          className="flex items-center justify-center rounded px-1.5 py-0.5 transition-colors duration-100 hover:bg-black/8"
          style={{ color: 'rgba(0, 0, 0, 0.88)' }}
        >
          <SettingsIcon />
        </span>

        <MenuItem label={activeApp} bold />
        {/* Hide menu text items on mobile */}
        {!isMobile && (
          <>
            <MenuItem label="File" />
            <MenuItem label="Edit" />
            <MenuItem label="View" />
            <MenuItem label="Go" />
            <MenuItem label="Window" />
            <MenuItem label="Help" />
          </>
        )}
      </div>

      {/* Right: status icons + clock */}
      <div className="flex items-center gap-1.5">
        {/* Show all status icons on desktop, only essential ones on mobile */}
        {!isMobile && (
          <>
            <span
              style={{ color: 'rgba(0, 0, 0, 0.8)' }}
              className="flex items-center justify-center rounded p-1 transition-colors duration-100 hover:bg-black/8 cursor-pointer"
              title="Siri"
            >
              <SiriIcon />
            </span>
            <span
              style={{ color: 'rgba(0, 0, 0, 0.8)' }}
              className="flex items-center justify-center rounded p-1 transition-colors duration-100 hover:bg-black/8 cursor-pointer"
              title="Theme Toggle"
            >
              <ThemeToggleIcon />
            </span>
            <span
              style={{ color: 'rgba(0, 0, 0, 0.8)' }}
              className="flex items-center justify-center rounded p-1 transition-colors duration-100 hover:bg-black/8 cursor-pointer"
              title="Brightness Control"
            >
              <BrightnessIcon />
            </span>
            <span
              style={{ color: 'rgba(0, 0, 0, 0.8)' }}
              className="flex items-center justify-center rounded p-1 transition-colors duration-100 hover:bg-black/8 cursor-pointer"
              title="Night Light"
            >
              <NightLightIcon />
            </span>
          </>
        )}
        <span
          style={{ color: 'rgba(0, 0, 0, 0.8)' }}
          className="flex items-center justify-center rounded p-1 transition-colors duration-100 hover:bg-black/8 cursor-pointer"
          title="Search"
        >
          <SearchIcon />
        </span>
        <span
          style={{ color: 'rgba(0, 0, 0, 0.8)' }}
          className="flex items-center justify-center rounded p-1 transition-colors duration-100 hover:bg-black/8 cursor-pointer"
          title="Control Center"
        >
          <ControlCenterIcon />
        </span>

        {/* Date & Time */}
        <span
          style={{
            fontSize: isMobile ? '11px' : '13px',
            fontWeight: 500,
            color: 'rgba(0, 0, 0, 0.85)',
            letterSpacing: '-0.01em',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {isMobile ? mobileClock : clock}
        </span>
      </div>
    </motion.header>
  );
}

