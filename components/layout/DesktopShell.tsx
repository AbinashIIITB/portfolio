'use client';

import React, { useState, useEffect } from 'react';
import MacMenuBar from './MacMenuBar';
import MacDock from './MacDock';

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

export default function DesktopShell({ children }: { children?: React.ReactNode }) {
  const isMobile = useIsMobile();

  return (
    <div
      className="relative w-full font-sans"
      style={{
        minHeight: '100dvh',
        height: isMobile ? 'auto' : '100dvh',
        overflow: isMobile ? 'visible' : 'hidden',
        /* macOS Sequoia warm gray gradient wallpaper */
        background: 'linear-gradient(160deg, #c8c6c3 0%, #d6d4d1 25%, #c9c7c4 50%, #d2d0cd 75%, #cbc9c6 100%)',
      }}
    >
      {/* Subtle noise texture for wallpaper realism */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.3'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          opacity: 0.015,
          mixBlendMode: 'multiply',
        }}
      />

      {/* Menu bar */}
      <MacMenuBar />

      {/* Main desktop content area */}
      <main
        className="relative z-10"
        style={{
          height: isMobile ? 'auto' : 'calc(100dvh - 24px - 72px)',
          minHeight: isMobile ? 'calc(100dvh - 24px - 60px)' : undefined,
          overflowY: isMobile ? 'visible' : 'auto',
          paddingBottom: isMobile ? '70px' : undefined,
          marginTop: 0,
        }}
      >
        {children}
      </main>

      {/* Dock */}
      <MacDock />
    </div>
  );
}

