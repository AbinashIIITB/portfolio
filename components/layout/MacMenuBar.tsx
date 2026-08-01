'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MenuDropdown, APPLE_MENU_ENTRIES, APP_MENUS } from '@/components/os/MenuBarMenus';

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
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${day} ${date} ${month}  ${h12}:${m} ${ampm}`;
    };

    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/* ── Apple logo (the real one) ───────────────────────────── */

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" aria-hidden="true" style={{ height: '13px', width: 'auto', display: 'block' }} fill="currentColor">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

/* ── Status icons ────────────────────────────────────────── */

function WifiIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M2.5 9.5a15 15 0 0 1 19 0" />
      <path d="M5.6 13a10.5 10.5 0 0 1 12.8 0" />
      <path d="M8.8 16.4a6 6 0 0 1 6.4 0" />
      <circle cx="12" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <span className="flex items-center gap-1" aria-label="Battery: 84%">
      <span style={{ fontSize: '11.5px', fontWeight: 400, color: 'rgba(0,0,0,0.8)' }}>84%</span>
      <svg width="24" height="12" viewBox="0 0 27 13" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="rgba(0,0,0,0.4)" />
        <rect x="2" y="2" width="16.5" height="9" rx="2" fill="rgba(0,0,0,0.8)" />
        <path d="M24.5 4.5v4c1.3-.3 2-1.1 2-2s-.7-1.7-2-2z" fill="rgba(0,0,0,0.4)" />
      </svg>
    </span>
  );
}

function SearchIcon() {
  return (
    <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ControlCenterGlyph() {
  return (
    <svg width="13.5" height="13.5" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="7" stroke="currentColor" strokeWidth="2" />
      <circle cx="9.5" cy="9.5" r="3.2" fill="currentColor" />
      <circle cx="18.5" cy="18.5" r="3.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/* ── Active window name map ──────────────────────────────── */

const WINDOW_NAMES: Record<string, string> = {
  finder: 'Finder',
  about: 'About',
  projects: 'Safari',
  writing: 'Notes',
  works: 'Other Works',
  stack: 'Terminal',
  contact: 'Mail',
  music: 'Music',
  photos: 'Photos',
  messages: 'Messages',
  maps: 'Maps',
  trash: 'Trash',
};

/* ── MacMenuBar ──────────────────────────────────────────── */

export default function MacMenuBar() {
  const clock = useLiveClock();
  const [activeApp, setActiveApp] = useState('Finder');
  const [isMobile, setIsMobile] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 639px)');
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  /* Track which app is focused so the bold app-name updates like real macOS */
  useEffect(() => {
    const handleFocus = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.id && WINDOW_NAMES[detail.id]) {
        setActiveApp(WINDOW_NAMES[detail.id]);
      }
    };
    const handleClose = () => setActiveApp('Finder');

    window.addEventListener('focus-window', handleFocus);
    window.addEventListener('close-window', handleClose);
    return () => {
      window.removeEventListener('focus-window', handleFocus);
      window.removeEventListener('close-window', handleClose);
    };
  }, []);

  /* Click anywhere outside the bar closes open menus */
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [openMenu]);

  const fireAction = (action: string) => {
    window.dispatchEvent(new CustomEvent('menu-action', { detail: { action } }));
  };

  const menuButtonStyle = (id: string, bold = false): React.CSSProperties => ({
    fontSize: '13px',
    fontWeight: bold ? 600 : 400,
    color: 'rgba(0, 0, 0, 0.88)',
    letterSpacing: '-0.01em',
    background: openMenu === id ? 'rgba(0,0,0,0.1)' : 'transparent',
  });

  const toggleMenu = (id: string) => setOpenMenu((cur) => (cur === id ? null : id));
  const hoverMenu = (id: string) => setOpenMenu((cur) => (cur !== null && cur !== id ? id : cur));

  // Abbreviate clock on mobile: drop the date
  const mobileClock = clock.replace(/^[A-Za-z]+\s\d+\s[A-Za-z]+\s+/, '');

  return (
    <motion.header
      ref={barRef}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
      className="relative z-[70] flex w-full select-none items-center justify-between"
      style={{
        height: isMobile ? '22px' : '25px',
        padding: isMobile ? '0 6px' : '0 12px 0 8px',
        background: 'rgba(246, 246, 246, 0.6)',
        backdropFilter: 'blur(50px) saturate(220%)',
        WebkitBackdropFilter: 'blur(50px) saturate(220%)',
        borderBottom: '0.5px solid rgba(0, 0, 0, 0.1)',
        boxShadow: 'inset 0 -0.5px 0 rgba(0,0,0,0.05), 0 1px 6px rgba(0,0,0,0.04)',
      }}
    >
      {/* Left: Apple menu + app menus */}
      <div className="flex h-full items-center">
        {/* Apple menu */}
        <div className="relative h-full">
          <button
            className="flex h-full cursor-default items-center rounded border-none px-2.5 transition-colors duration-100 hover:bg-black/10"
            style={menuButtonStyle('apple')}
            onClick={() => toggleMenu('apple')}
            onMouseEnter={() => hoverMenu('apple')}
            aria-label="Apple menu"
            aria-expanded={openMenu === 'apple'}
          >
            <AppleLogo />
          </button>
          <MenuDropdown
            open={openMenu === 'apple'}
            entries={APPLE_MENU_ENTRIES}
            onAction={fireAction}
            onClose={() => setOpenMenu(null)}
          />
        </div>

        {/* Active app name (bold, like macOS) */}
        <span
          className="flex h-full items-center rounded px-2"
          style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(0,0,0,0.88)', letterSpacing: '-0.01em' }}
        >
          {activeApp}
        </span>

        {/* App menus — desktop only */}
        {!isMobile &&
          APP_MENUS.map((menu) => (
            <div key={menu.id} className="relative h-full">
              <button
                className="flex h-full cursor-default items-center rounded border-none px-2 transition-colors duration-100 hover:bg-black/10"
                style={menuButtonStyle(menu.id)}
                onClick={() => toggleMenu(menu.id)}
                onMouseEnter={() => hoverMenu(menu.id)}
                aria-expanded={openMenu === menu.id}
              >
                {menu.label}
              </button>
              <MenuDropdown
                open={openMenu === menu.id}
                entries={menu.entries}
                onAction={fireAction}
                onClose={() => setOpenMenu(null)}
              />
            </div>
          ))}
      </div>

      {/* Right: status icons + clock */}
      <div className="flex h-full items-center" style={{ gap: isMobile ? '6px' : '4px' }}>
        {!isMobile && (
          <>
            <span className="flex items-center rounded px-1.5 py-0.5" style={{ color: 'rgba(0,0,0,0.8)' }} title="Battery">
              <BatteryIcon />
            </span>
            <span
              className="flex cursor-default items-center rounded p-1 transition-colors duration-100 hover:bg-black/10"
              style={{ color: 'rgba(0, 0, 0, 0.8)' }}
              title="Wi-Fi: Abinash's Studio"
            >
              <WifiIcon />
            </span>
          </>
        )}
        <button
          className="flex cursor-default items-center rounded border-none bg-transparent p-1 transition-colors duration-100 hover:bg-black/10"
          style={{ color: 'rgba(0, 0, 0, 0.8)' }}
          title="Spotlight (⌘Space)"
          aria-label="Spotlight search"
          onClick={() => window.dispatchEvent(new CustomEvent('toggle-spotlight'))}
        >
          <SearchIcon />
        </button>
        <button
          className="flex cursor-default items-center rounded border-none bg-transparent p-1 transition-colors duration-100 hover:bg-black/10"
          style={{ color: 'rgba(0, 0, 0, 0.8)' }}
          title="Control Center"
          aria-label="Control Center"
          onClick={() => window.dispatchEvent(new CustomEvent('toggle-control-center'))}
        >
          <ControlCenterGlyph />
        </button>

        {/* Date & Time */}
        <span
          className="rounded px-1.5"
          style={{
            fontSize: isMobile ? '11px' : '13px',
            fontWeight: 400,
            color: 'rgba(0, 0, 0, 0.85)',
            letterSpacing: '-0.01em',
            fontVariantNumeric: 'tabular-nums',
            whiteSpace: 'nowrap',
          }}
        >
          {isMobile ? mobileClock : clock}
        </span>
      </div>
    </motion.header>
  );
}
