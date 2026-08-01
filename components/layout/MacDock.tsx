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
import {
  FinderIcon,
  LaunchpadIcon,
  SafariIcon,
  MessagesIcon,
  MailIcon,
  PhotosIcon,
  MusicIcon,
  MapsIcon,
  NotesIcon,
  TerminalIcon,
  SettingsIcon,
  TrashIcon,
} from '@/components/os/AppIcons';

/* ─── Types ──────────────────────────────────────────────── */

interface DockItem {
  id: string;
  label: string;
  icon: React.JSX.Element;
  /** '#id' opens a window, 'https://…' opens a tab, 'launchpad' toggles Launchpad */
  target: string;
  mobile?: boolean;
}

/* ─── Dock items ─────────────────────────────────────────── */

const DOCK_ITEMS: DockItem[] = [
  { id: 'finder', label: 'Finder', icon: <FinderIcon />, target: '#finder', mobile: true },
  { id: 'launchpad', label: 'Launchpad', icon: <LaunchpadIcon />, target: 'launchpad' },
  { id: 'safari', label: 'Safari — Projects', icon: <SafariIcon />, target: '#projects', mobile: true },
  { id: 'messages', label: 'Messages', icon: <MessagesIcon />, target: '#messages', mobile: true },
  { id: 'mail', label: 'Mail — Contact', icon: <MailIcon />, target: '#contact', mobile: true },
  { id: 'photos', label: 'Photos', icon: <PhotosIcon />, target: '#photos' },
  { id: 'music', label: 'Music', icon: <MusicIcon />, target: '#music' },
  { id: 'maps', label: 'Maps', icon: <MapsIcon />, target: '#maps' },
  { id: 'notes', label: 'Notes — Writing', icon: <NotesIcon />, target: '#writing', mobile: true },
  { id: 'terminal', label: 'Terminal — GitHub', icon: <TerminalIcon />, target: 'https://github.com/AbinashIIITB/' },
  { id: 'settings', label: 'System Settings — Other Works', icon: <SettingsIcon />, target: '#works' },
];

/** dock item id → window id, for running-app indicator dots */
const WINDOW_FOR: Record<string, string> = {
  finder: 'finder',
  safari: 'projects',
  messages: 'messages',
  mail: 'contact',
  photos: 'photos',
  music: 'music',
  maps: 'maps',
  notes: 'writing',
  settings: 'works',
  trash: 'trash',
};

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
  isRunning: boolean;
  isMobile: boolean;
  onLaunch: (item: DockItem) => void;
  isMinimizedItem?: boolean;
  onRestore?: (id: string) => void;
}

function DockIconSlot({
  item,
  mouseX,
  isRunning,
  isMobile,
  onLaunch,
  isMinimizedItem,
  onRestore,
}: DockIconSlotProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const baseSize = isMobile ? 36 : 48;

  /* ── Magnification via distance from cursor ── */
  const distance = useTransform(mouseX, (mx: number) => {
    if (isMobile || !ref.current) return Infinity;
    const rect = ref.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    return Math.abs(mx - center);
  });

  const scaleRaw = useTransform(distance, (d: number) => {
    if (d === Infinity) return 1;
    if (d <= 0) return 1.6;
    if (d <= 40) return 1.6 - (d / 40) * 0.15;
    if (d <= 70) return 1.45 - ((d - 40) / 30) * 0.22;
    if (d <= 100) return 1.23 - ((d - 70) / 30) * 0.23;
    return 1;
  });

  const scale = useSpring(scaleRaw, { stiffness: 400, damping: 28, mass: 0.5 });

  const widthMV = useTransform(scale, (s: number) => s * baseSize);
  const heightMV = useTransform(scale, (s: number) => s * baseSize);
  const width = useSpring(widthMV, { stiffness: 400, damping: 28, mass: 0.5 });
  const height = useSpring(heightMV, { stiffness: 400, damping: 28, mass: 0.5 });

  /* ── Click: bounce like a launching macOS app ── */
  const handleClick = useCallback(() => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 620);

    if (isMinimizedItem && onRestore) {
      onRestore(item.target);
      return;
    }
    onLaunch(item);
  }, [item, onLaunch, isMinimizedItem, onRestore]);

  return (
    <div className="relative flex flex-col items-center" style={{ transformOrigin: 'bottom center' }}>
      {/* Tooltip */}
      <AnimatePresence>
        {hovered && !isMobile && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 4 }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none absolute select-none whitespace-nowrap rounded-md px-2.5 py-1"
            style={{
              bottom: 'calc(100% + 10px)',
              fontSize: '12px',
              fontWeight: 500,
              color: 'rgba(0, 0, 0, 0.85)',
              background: 'rgba(246, 246, 246, 0.85)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '0.5px solid rgba(0, 0, 0, 0.12)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
              zIndex: 60,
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
        animate={bouncing ? { y: [0, -16, 0, -7, 0] } : { y: 0 }}
        transition={bouncing ? { duration: 0.62, ease: 'easeInOut' } : undefined}
        className="relative flex cursor-pointer items-center justify-center border-none bg-transparent p-0"
        style={{
          width,
          height,
          transformOrigin: 'bottom center',
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.22))',
        }}
        aria-label={item.label}
      >
        <div
          className="[&>svg]:h-full [&>svg]:w-full"
          style={{ width: '92%', height: '92%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {item.icon}
        </div>
      </motion.button>

      {/* Running-app indicator dot */}
      <div
        className="rounded-full transition-opacity duration-200"
        style={{
          marginTop: '2px',
          width: '4px',
          height: '4px',
          background: 'rgba(0, 0, 0, 0.45)',
          opacity: isRunning ? 1 : 0,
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
        margin: '8px 3px',
      }}
    />
  );
}

/* ─── Minimized window folder chip ───────────────────────── */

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
  const [minimizedWindows, setMinimizedWindows] = useState<MinimizedWindow[]>([]);
  const [runningWindows, setRunningWindows] = useState<Set<string>>(new Set());

  /* ── Track open + minimized windows via OS events ── */
  useEffect(() => {
    const handleMinimize = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) {
        setMinimizedWindows((prev) => (prev.some((w) => w.id === detail.id) ? prev : [...prev, detail]));
      }
    };

    const handleRestore = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) {
        setMinimizedWindows((prev) => prev.filter((w) => w.id !== detail.id));
      }
    };

    const handleFocus = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.id) {
        setRunningWindows((prev) => {
          if (prev.has(detail.id)) return prev;
          const next = new Set(prev);
          next.add(detail.id);
          return next;
        });
      }
    };

    const handleClose = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) {
        setMinimizedWindows((prev) => prev.filter((w) => w.id !== detail.id));
        setRunningWindows((prev) => {
          if (!prev.has(detail.id)) return prev;
          const next = new Set(prev);
          next.delete(detail.id);
          return next;
        });
      }
    };

    window.addEventListener('minimize-window', handleMinimize);
    window.addEventListener('restore-window', handleRestore);
    window.addEventListener('focus-window', handleFocus);
    window.addEventListener('close-window', handleClose);

    return () => {
      window.removeEventListener('minimize-window', handleMinimize);
      window.removeEventListener('restore-window', handleRestore);
      window.removeEventListener('focus-window', handleFocus);
      window.removeEventListener('close-window', handleClose);
    };
  }, []);

  const handleRestoreWindow = useCallback((id: string) => {
    window.dispatchEvent(new CustomEvent('restore-window', { detail: { id } }));
  }, []);

  const handleLaunch = useCallback((item: DockItem) => {
    if (item.target === 'launchpad') {
      window.dispatchEvent(new CustomEvent('toggle-launchpad'));
      return;
    }
    if (item.target.startsWith('http')) {
      window.open(item.target, '_blank', 'noopener,noreferrer');
      return;
    }
    const windowId = item.target.replace('#', '');
    if (windowId) {
      window.dispatchEvent(new CustomEvent('open-window', { detail: { id: windowId } }));
      window.dispatchEvent(new CustomEvent('restore-window', { detail: { id: windowId } }));
    }
  }, []);

  const trashItem: DockItem = {
    id: 'trash',
    label: 'Trash',
    icon: <TrashIcon />,
    target: '#trash',
    mobile: true,
  };

  const visibleItems = isMobile ? DOCK_ITEMS.filter((d) => d.mobile) : DOCK_ITEMS;

  return (
    <div
      className="pointer-events-none fixed z-50 flex w-full justify-center"
      style={{ bottom: '6px', left: 0 }}
    >
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.7 }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto"
        aria-label="Dock"
      >
        <div
          className="flex items-end"
          style={{
            gap: isMobile ? '2px' : '3px',
            padding: isMobile ? '3px 4px 2px' : '4px 6px 3px',
            borderRadius: isMobile ? '14px' : '18px',
            background: 'rgba(246, 246, 246, 0.42)',
            backdropFilter: 'blur(50px) saturate(220%)',
            WebkitBackdropFilter: 'blur(50px) saturate(220%)',
            border: '0.5px solid rgba(255, 255, 255, 0.55)',
            boxShadow:
              '0 10px 40px rgba(0, 0, 0, 0.2), 0 2px 8px rgba(0, 0, 0, 0.08), inset 0 0.5px 0 rgba(255, 255, 255, 0.6)',
            maxWidth: isMobile ? 'calc(100vw - 16px)' : undefined,
          }}
        >
          {/* App icons */}
          {visibleItems.map((item) => (
            <DockIconSlot
              key={item.id}
              item={item}
              mouseX={mouseX}
              isRunning={runningWindows.has(WINDOW_FOR[item.id] ?? '')}
              isMobile={isMobile}
              onLaunch={handleLaunch}
            />
          ))}

          {/* Minimized windows */}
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
                        target: mw.id,
                      }}
                      mouseX={mouseX}
                      isRunning={false}
                      isMobile={isMobile}
                      onLaunch={() => {}}
                      isMinimizedItem
                      onRestore={handleRestoreWindow}
                    />
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Trash */}
          <DockSeparator />
          <DockIconSlot
            item={trashItem}
            mouseX={mouseX}
            isRunning={runningWindows.has('trash')}
            isMobile={isMobile}
            onLaunch={handleLaunch}
          />
        </div>
      </motion.nav>
    </div>
  );
}
