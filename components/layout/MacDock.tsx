'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

interface DockItem {
  id: string;
  label: string;
  icon: React.JSX.Element;
  href: string;
  gradient: string;
}

/* ─── macOS App Icon SVGs ────────────────────────────────── */

function FinderIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* Face */}
      <rect width="32" height="32" rx="7" fill="url(#finder-grad)" />
      {/* Left eye */}
      <ellipse cx="11" cy="14" rx="2" ry="2.5" fill="white" />
      {/* Right eye */}
      <ellipse cx="21" cy="14" rx="2" ry="2.5" fill="white" />
      {/* Nose line */}
      <line x1="16" y1="12" x2="16" y2="20" stroke="white" strokeWidth="1.2" opacity="0.7" />
      {/* Mouth */}
      <path d="M9 22 Q16 27 23 22" stroke="white" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <defs>
        <linearGradient id="finder-grad" x1="0" y1="0" x2="0" y2="32">
          <stop offset="0%" stopColor="#4FACFE" />
          <stop offset="100%" stopColor="#0076E4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SafariIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="url(#safari-grad)" />
      <circle cx="16" cy="16" r="11" stroke="white" strokeWidth="0.8" opacity="0.6" />
      {/* Compass needle */}
      <polygon points="16,5 18,15 16,17" fill="white" opacity="0.9" />
      <polygon points="16,27 14,17 16,15" fill="#FF3B30" opacity="0.9" />
      {/* Tick marks */}
      <line x1="16" y1="4" x2="16" y2="6" stroke="white" strokeWidth="0.6" opacity="0.5" />
      <line x1="16" y1="26" x2="16" y2="28" stroke="white" strokeWidth="0.6" opacity="0.5" />
      <line x1="4" y1="16" x2="6" y2="16" stroke="white" strokeWidth="0.6" opacity="0.5" />
      <line x1="26" y1="16" x2="28" y2="16" stroke="white" strokeWidth="0.6" opacity="0.5" />
      <defs>
        <linearGradient id="safari-grad" x1="0" y1="0" x2="0" y2="32">
          <stop offset="0%" stopColor="#5AC8FA" />
          <stop offset="100%" stopColor="#007AFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function NotesIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#FFCC02" />
      <rect x="4" y="8" width="24" height="20" rx="2" fill="white" />
      {/* Lines */}
      <line x1="8" y1="14" x2="24" y2="14" stroke="#D1D1D6" strokeWidth="0.7" />
      <line x1="8" y1="18" x2="24" y2="18" stroke="#D1D1D6" strokeWidth="0.7" />
      <line x1="8" y1="22" x2="20" y2="22" stroke="#D1D1D6" strokeWidth="0.7" />
      {/* Top bar */}
      <rect x="4" y="6" width="24" height="4" rx="1" fill="#FFB800" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#1E1E1E" />
      {/* Prompt */}
      <path d="M8 12 L14 16 L8 20" stroke="#28CA41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="16" y1="20" x2="24" y2="20" stroke="#28CA41" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="url(#mail-grad)" />
      <rect x="5" y="9" width="22" height="15" rx="2" fill="white" opacity="0.95" />
      <path d="M5 11 L16 19 L27 11" stroke="#007AFF" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      <defs>
        <linearGradient id="mail-grad" x1="0" y1="0" x2="0" y2="32">
          <stop offset="0%" stopColor="#5AC8FA" />
          <stop offset="100%" stopColor="#007AFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#8E8E93" />
      <circle cx="16" cy="16" r="6" stroke="white" strokeWidth="2" fill="none" />
      {/* Gear teeth */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 16 + 8 * Math.cos(rad);
        const y1 = 16 + 8 * Math.sin(rad);
        const x2 = 16 + 10.5 * Math.cos(rad);
        const y2 = 16 + 10.5 * Math.sin(rad);
        return (
          <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        );
      })}
      <circle cx="16" cy="16" r="2.5" fill="white" />
    </svg>
  );
}

function MusicIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="url(#music-grad)" />
      <path d="M21 8v14" stroke="white" strokeWidth="1.5" />
      <path d="M13 10v14" stroke="white" strokeWidth="1.5" />
      <circle cx="10" cy="23" r="3" fill="white" opacity="0.9" />
      <circle cx="18" cy="21" r="3" fill="white" opacity="0.9" />
      <path d="M13 10 L21 8" stroke="white" strokeWidth="1.5" />
      <defs>
        <linearGradient id="music-grad" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#FC5C7D" />
          <stop offset="100%" stopColor="#E4003A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PhotosIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="white" />
      {/* Flower petals */}
      <ellipse cx="16" cy="11" rx="4" ry="5.5" fill="#FF9500" opacity="0.85" />
      <ellipse cx="20.5" cy="14.5" rx="4" ry="5.5" fill="#FF3B30" opacity="0.85" transform="rotate(60, 20.5, 14.5)" />
      <ellipse cx="20" cy="20.5" rx="4" ry="5.5" fill="#AF52DE" opacity="0.85" transform="rotate(120, 20, 20.5)" />
      <ellipse cx="16" cy="22" rx="4" ry="5.5" fill="#007AFF" opacity="0.85" transform="rotate(180, 16, 22)" />
      <ellipse cx="11.5" cy="19.5" rx="4" ry="5.5" fill="#30D158" opacity="0.85" transform="rotate(240, 11.5, 19.5)" />
      <ellipse cx="11.5" cy="14.5" rx="4" ry="5.5" fill="#FFD60A" opacity="0.85" transform="rotate(300, 11.5, 14.5)" />
      <circle cx="16" cy="16.5" r="3" fill="white" />
    </svg>
  );
}

function MessagesIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="url(#msg-grad)" />
      <path d="M7 13c0-4.5 4-8 9-8s9 3.5 9 8-4 8-9 8c-1.2 0-2.3-.2-3.3-.5L8 23l1.5-3.8C8 17.5 7 15.3 7 13z" fill="white" opacity="0.95" />
      <defs>
        <linearGradient id="msg-grad" x1="0" y1="0" x2="0" y2="32">
          <stop offset="0%" stopColor="#5EF36E" />
          <stop offset="100%" stopColor="#30D158" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MapsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="url(#maps-grad)" />
      {/* Folded map effect */}
      <path d="M8 8 L14 6 L20 10 L26 7 L26 25 L20 28 L14 24 L8 27Z" fill="white" opacity="0.85" />
      <line x1="14" y1="6" x2="14" y2="24" stroke="#007AFF" strokeWidth="0.8" opacity="0.4" />
      <line x1="20" y1="10" x2="20" y2="28" stroke="#007AFF" strokeWidth="0.8" opacity="0.4" />
      {/* Road */}
      <path d="M10 18 Q16 12 24 20" stroke="#FF9500" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <defs>
        <linearGradient id="maps-grad" x1="0" y1="0" x2="0" y2="32">
          <stop offset="0%" stopColor="#5AC8FA" />
          <stop offset="50%" stopColor="#34C759" />
          <stop offset="100%" stopColor="#30B050" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Dock items data ────────────────────────────────────── */

const DOCK_ITEMS: DockItem[] = [
  { id: 'finder',   label: 'Finder',                icon: <FinderIcon />,   href: '#finder',   gradient: 'linear-gradient(135deg, #4FACFE, #0076E4)' },
  { id: 'safari',   label: 'Safari — Projects',    icon: <SafariIcon />,   href: '#projects', gradient: 'linear-gradient(135deg, #5AC8FA, #007AFF)' },
  { id: 'notes',    label: 'Notes — Writing',      icon: <NotesIcon />,    href: '#writing',  gradient: 'linear-gradient(135deg, #FFCC02, #FFB800)' },
  { id: 'terminal', label: 'Terminal — GitHub Profile', icon: <TerminalIcon />, href: 'https://github.com/AbinashIIITB/', gradient: 'linear-gradient(135deg, #333, #1E1E1E)' },
  { id: 'mail',     label: 'Mail — Contact',        icon: <MailIcon />,     href: '#contact',  gradient: 'linear-gradient(135deg, #5AC8FA, #007AFF)' },
  { id: 'settings', label: 'Settings — Other Works', icon: <SettingsIcon />, href: '#works',    gradient: 'linear-gradient(135deg, #A0A0A5, #8E8E93)' },
];

const DECORATIVE_ITEMS: DockItem[] = [
  { id: 'music',    label: 'Music',    icon: <MusicIcon />,    href: '#music', gradient: '' },
  { id: 'photos',   label: 'Photos',   icon: <PhotosIcon />,   href: '#photos', gradient: '' },
  { id: 'messages', label: 'Messages', icon: <MessagesIcon />, href: '#messages', gradient: '' },
  { id: 'maps',     label: 'Maps',     icon: <MapsIcon />,     href: '#maps', gradient: '' },
];

/* ─── useActiveSection (IntersectionObserver) ────────────── */

function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id.replace('#', '')))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { threshold: 0.5 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/* ─── useIsMobile ────────────────────────────────────────── */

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

/* ─── DockIconSlot (individual icon with magnification) ─── */

interface DockIconSlotProps {
  item: DockItem;
  mouseX: MotionValue<number>;
  isActive: boolean;
  isMobile: boolean;
  onNavigate: (href: string) => void;
  isDecorative?: boolean;
  isMinimizedItem?: boolean;
  onRestore?: (id: string) => void;
}

function DockIconSlot({
  item,
  mouseX,
  isActive,
  isMobile,
  onNavigate,
  isDecorative,
  isMinimizedItem,
  onRestore,
}: DockIconSlotProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const baseSize = isMobile ? 34 : 47;

  /* ── Magnification via distance from cursor ── */
  const distance = useTransform(mouseX, (mx: number) => {
    if (isMobile || !ref.current) return Infinity;
    const rect = ref.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    return Math.abs(mx - center);
  });

  const scaleRaw = useTransform(distance, (d: number) => {
    if (d === Infinity) return 1;
    if (d <= 0) return 1.55;
    if (d <= 40) return 1.55 - (d / 40) * 0.15;
    if (d <= 70) return 1.4 - ((d - 40) / 30) * 0.2;
    if (d <= 100) return 1.2 - ((d - 70) / 30) * 0.2;
    return 1;
  });

  const scale = useSpring(scaleRaw, { stiffness: 400, damping: 28, mass: 0.5 });

  const widthMV = useTransform(scale, (s: number) => s * baseSize);
  const heightMV = useTransform(scale, (s: number) => s * baseSize);
  const width = useSpring(widthMV, { stiffness: 400, damping: 28, mass: 0.5 });
  const height = useSpring(heightMV, { stiffness: 400, damping: 28, mass: 0.5 });

  /* ── Click bounce + navigate ── */
  const handleClick = useCallback(() => {
    setClicked(true);
    setTimeout(() => setClicked(false), 300);

    if (item.href.startsWith('http')) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (isMinimizedItem && onRestore) {
      onRestore(item.href);
      return;
    }

    const sectionId = item.href.replace('#', '');
    if (sectionId && sectionId !== '') {
      // Dispatch custom events to open the window
      window.dispatchEvent(new CustomEvent('open-window', { detail: { id: sectionId } }));
      window.dispatchEvent(new CustomEvent('restore-window', { detail: { id: sectionId } }));
    }

    onNavigate(item.href);
  }, [item.href, onNavigate, isMinimizedItem, onRestore]);

  return (
    <div className="relative flex flex-col items-center" style={{ transformOrigin: 'bottom center' }}>
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 4 }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none absolute select-none whitespace-nowrap rounded-md px-2.5 py-1"
            style={{
              bottom: 'calc(100% + 8px)',
              fontSize: '12px',
              fontWeight: 500,
              color: 'rgba(0, 0, 0, 0.85)',
              background: 'rgba(255, 255, 255, 0.85)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '0.5px solid rgba(0, 0, 0, 0.12)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            }}
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Icon button */}
      <motion.button
        ref={ref}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={clicked ? { y: [0, -10, 0] } : { y: 0 }}
        transition={clicked ? { duration: 0.3, ease: 'easeInOut' } : undefined}
        className="relative flex cursor-pointer items-center justify-center border-none p-0"
        style={{
          width,
          height,
          borderRadius: '12px',
          background: 'transparent',
          transformOrigin: 'bottom center',
          filter: 'drop-shadow(0 1.5px 3px rgba(0,0,0,0.18))',
        }}
        aria-label={item.label}
      >
        <div style={{ width: '80%', height: '80%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="[&>svg]:w-full [&>svg]:h-full">
          {item.icon}
        </div>
      </motion.button>

      {/* Active dot */}
      <div
        className="mt-0.5 rounded-full transition-opacity duration-200"
        style={{
          width: '4px',
          height: '4px',
          background: 'rgba(0, 0, 0, 0.55)',
          opacity: isActive ? 1 : 0,
        }}
      />
    </div>
  );
}

/* ─── Dock separator ─────────────────────────────────────── */

function DockSeparator() {
  return (
    <div
      className="mx-1 self-stretch"
      style={{
        width: '1px',
        background: 'rgba(0, 0, 0, 0.15)',
        margin: '6px 2px',
      }}
    />
  );
}

/* ─── Minimized Folder Icon ───────────────────────────────── */

function MinimizedFolderIcon({ variant }: { variant: 'blue' | 'purple' | 'orange' | 'green' | 'gray' }) {
  const bodyColors: Record<string, string> = {
    blue: '#5AADFF',
    purple: '#9575CD',
    orange: '#FF9800',
    green: '#4CAF50',
    gray: '#90A4AE',
  };
  const tabColors: Record<string, string> = {
    blue: '#7CC0FF',
    purple: '#B39DDB',
    orange: '#FFB74D',
    green: '#81C784',
    gray: '#B0BEC5',
  };
  const body = bodyColors[variant] || '#5AADFF';
  const tab = tabColors[variant] || '#7CC0FF';

  return (
    <svg width="24" height="24" viewBox="0 0 72 59" fill="none" aria-hidden="true" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}>
      <rect x="4" y="2" width="24" height="14" rx="4" ry="4" fill={tab} />
      <rect x="0" y="12" width="72" height="44" rx="6" ry="6" fill={body} />
      <line x1="4" y1="16" x2="68" y2="16" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
    </svg>
  );
}

/* ─── MacDock (main export) ──────────────────────────────── */

interface MinimizedWindow {
  id: string;
  title: string;
  variant: 'blue' | 'purple' | 'orange' | 'green' | 'gray';
}

export default function MacDock() {
  const mouseX = useMotionValue(Infinity);
  const isMobile = useIsMobile();
  const sectionHrefs = DOCK_ITEMS.map((d) => d.href);
  const activeSection = useActiveSection(sectionHrefs);
  const [minimizedWindows, setMinimizedWindows] = useState<MinimizedWindow[]>([]);

  // Listen for window state notifications
  useEffect(() => {
    const handleMinimize = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setMinimizedWindows((prev) => {
          // Check if already in list to avoid duplicates
          if (prev.some((w) => w.id === customEvent.detail.id)) return prev;
          return [...prev, customEvent.detail];
        });
      }
    };

    const handleRestore = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setMinimizedWindows((prev) => prev.filter((w) => w.id !== customEvent.detail.id));
      }
    };

    const handleClose = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setMinimizedWindows((prev) => prev.filter((w) => w.id !== customEvent.detail.id));
      }
    };

    window.addEventListener('minimize-window', handleMinimize);
    window.addEventListener('restore-window', handleRestore);
    window.addEventListener('close-window', handleClose);

    return () => {
      window.removeEventListener('minimize-window', handleMinimize);
      window.removeEventListener('restore-window', handleRestore);
      window.removeEventListener('close-window', handleClose);
    };
  }, []);

  const handleRestoreWindow = useCallback((id: string) => {
    // Notify window to restore itself
    window.dispatchEvent(new CustomEvent('restore-window', { detail: { id } }));
  }, []);

  const handleNavigate = useCallback((_href: string) => {
    // Navigation handled inside DockIconSlot
  }, []);

  return (
    <div
      className="fixed z-50 flex w-full justify-center pointer-events-none"
      style={{ bottom: '6px', left: 0 }}
    >
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.7 }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto"
        aria-label="Main navigation dock"
      >
        <div
          className="flex items-end"
          style={{
            gap: isMobile ? '1px' : '2px',
            padding: isMobile ? '2px 3px 1.5px' : '3px 5px 2px',
            borderRadius: isMobile ? '12px' : '14px',
            background: 'rgba(244, 244, 244, 0.45)',
            backdropFilter: 'blur(50px) saturate(220%)',
            WebkitBackdropFilter: 'blur(50px) saturate(220%)',
            border: '0.5px solid rgba(255, 255, 255, 0.55)',
            boxShadow:
              '0 10px 40px rgba(0, 0, 0, 0.2), 0 2px 8px rgba(0, 0, 0, 0.08), inset 0 0.5px 0 rgba(255, 255, 255, 0.6)',
            maxWidth: isMobile ? 'calc(100vw - 16px)' : undefined,
          }}
        >
          {/* Main navigation items */}
          {DOCK_ITEMS.map((item) => (
            <DockIconSlot
              key={item.id}
              item={item}
              mouseX={mouseX}
              isActive={activeSection === item.href}
              isMobile={isMobile}
              onNavigate={handleNavigate}
            />
          ))}

          {/* Hide decorative items on mobile to save space */}
          {!isMobile && (
            <>
              <DockSeparator />
              {DECORATIVE_ITEMS.map((item) => (
                <DockIconSlot
                  key={item.id}
                  item={item}
                  mouseX={mouseX}
                  isActive={false}
                  isMobile={isMobile}
                  onNavigate={handleNavigate}
                  isDecorative
                />
              ))}
            </>
          )}

          {/* Minimized windows section */}
          <AnimatePresence>
            {minimizedWindows.length > 0 && (
              <>
                <DockSeparator key="minimized-separator" />
                {minimizedWindows.map((mw) => (
                  <motion.div
                    key={`dock-min-${mw.id}`}
                    initial={{ scale: 0, width: 0, opacity: 0 }}
                    animate={{ scale: 1, width: 'auto', opacity: 1 }}
                    exit={{ scale: 0, width: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  >
                    <DockIconSlot
                      item={{
                        id: `minimized-${mw.id}`,
                        label: mw.title,
                        icon: <MinimizedFolderIcon variant={mw.variant} />,
                        href: mw.id,
                        gradient: '',
                      }}
                      mouseX={mouseX}
                      isActive={false}
                      isMobile={isMobile}
                      onNavigate={handleNavigate}
                      isMinimizedItem
                      onRestore={handleRestoreWindow}
                    />
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </div>
  );
}
