'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import MacMenuBar from './MacMenuBar';
import MacDock from './MacDock';
import BootScreen from '@/components/os/BootScreen';
import Spotlight, { type SpotlightItem } from '@/components/os/Spotlight';
import Launchpad, { type LaunchpadApp } from '@/components/os/Launchpad';
import ControlCenter from '@/components/os/ControlCenter';
import ContextMenu, { type ContextMenuEntry } from '@/components/os/ContextMenu';
import { WALLPAPERS, DEFAULT_WALLPAPER_ID } from '@/components/os/wallpapers';
import {
  FinderIcon,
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
import { projects, writings, otherWorks } from '@/data/index';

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

/* ─── App launch catalog (Spotlight + Launchpad) ─────────── */

const APP_ACTIONS: { id: string; title: string; action: string; keywords: string[]; icon: React.JSX.Element }[] = [
  { id: 'finder', title: 'Finder', action: 'open-finder', keywords: ['files', 'desktop', 'browse'], icon: <FinderIcon /> },
  { id: 'safari', title: 'Safari — Projects', action: 'open-projects', keywords: ['projects', 'work', 'browser'], icon: <SafariIcon /> },
  { id: 'notes', title: 'Notes — Writing', action: 'open-writing', keywords: ['writing', 'blog', 'articles'], icon: <NotesIcon /> },
  { id: 'messages', title: 'Messages', action: 'open-messages', keywords: ['chat', 'imessage', 'recruiter'], icon: <MessagesIcon /> },
  { id: 'mail', title: 'Mail — Contact', action: 'open-contact', keywords: ['contact', 'email', 'hire'], icon: <MailIcon /> },
  { id: 'photos', title: 'Photos', action: 'open-photos', keywords: ['gallery', 'pictures'], icon: <PhotosIcon /> },
  { id: 'music', title: 'Music', action: 'open-music', keywords: ['player', 'songs'], icon: <MusicIcon /> },
  { id: 'maps', title: 'Maps', action: 'open-maps', keywords: ['location', 'bhubaneswar'], icon: <MapsIcon /> },
  { id: 'terminal', title: 'Terminal — Stack & Skills', action: 'open-stack', keywords: ['stack', 'skills', 'tech'], icon: <TerminalIcon /> },
  { id: 'settings', title: 'System Settings — Other Works', action: 'open-works', keywords: ['works', 'oss', 'settings'], icon: <SettingsIcon /> },
  { id: 'about', title: 'About Abinash', action: 'open-about', keywords: ['me', 'bio', 'readme'], icon: <FinderIcon /> },
  { id: 'trash', title: 'Trash', action: 'open-trash', keywords: ['bin', 'deleted'], icon: <TrashIcon /> },
];

function buildSpotlightItems(): SpotlightItem[] {
  const apps: SpotlightItem[] = APP_ACTIONS.map((a) => ({
    id: `app-${a.id}`,
    title: a.title,
    category: 'Applications',
    action: a.action,
    keywords: a.keywords,
    icon: React.cloneElement(a.icon, { size: 22 }),
  }));
  const projectItems: SpotlightItem[] = projects.map((p) => ({
    id: `project-${p.id}`,
    title: p.title,
    subtitle: 'Project',
    category: 'Projects',
    action: 'open-projects',
    keywords: p.tags,
  }));
  const writingItems: SpotlightItem[] = writings.map((w) => ({
    id: `writing-${w.id}`,
    title: w.title,
    subtitle: 'Article',
    category: 'Writing',
    action: 'open-writing',
    keywords: w.tags,
  }));
  const workItems: SpotlightItem[] = otherWorks.map((w) => ({
    id: `work-${w.id}`,
    title: w.title,
    subtitle: w.category,
    category: 'Other Works',
    action: 'open-works',
    keywords: [w.category],
  }));
  return [...apps, ...projectItems, ...writingItems, ...workItems];
}

const LAUNCHPAD_APPS: LaunchpadApp[] = APP_ACTIONS.filter((a) => a.id !== 'about').map((a) => ({
  id: a.id,
  label: a.title.split(' — ')[0],
  action: a.action,
  icon: a.icon,
}));

/* ─── Desktop context-menu entries ───────────────────────── */

const DESKTOP_CONTEXT_ENTRIES: ContextMenuEntry[] = [
  { label: 'New Folder', disabled: true },
  { type: 'separator' },
  { label: 'Get Info', disabled: true },
  { label: 'Change Wallpaper', action: 'wallpaper-next' },
  { type: 'separator' },
  { label: 'Use Stacks', disabled: true },
  { label: 'Sort By', disabled: true },
  { label: 'Clean Up', action: 'clean-up' },
  { type: 'separator' },
  { label: 'Spotlight Search', action: 'spotlight' },
  { label: 'Open Launchpad', action: 'launchpad' },
];

/* ─── macOS-style notification ───────────────────────────── */

interface MacNotification {
  title: string;
  body: string;
}

function NotificationBanner({ notification, onClose }: { notification: MacNotification | null; onClose: () => void }) {
  useEffect(() => {
    if (!notification) return;
    const t = setTimeout(onClose, 7000);
    return () => clearTimeout(t);
  }, [notification, onClose]);

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed z-[160] flex cursor-default items-start gap-3 select-none"
          style={{
            top: '34px',
            right: '10px',
            width: 'min(340px, calc(100vw - 20px))',
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(246, 246, 246, 0.72)',
            backdropFilter: 'blur(50px) saturate(200%)',
            WebkitBackdropFilter: 'blur(50px) saturate(200%)',
            border: '0.5px solid rgba(0, 0, 0, 0.12)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.08)',
          }}
          onClick={onClose}
          role="status"
        >
          <div className="[&>svg]:h-full [&>svg]:w-full" style={{ width: '34px', height: '34px', flexShrink: 0 }}>
            <FinderIcon />
          </div>
          <div className="flex min-w-0 flex-col text-left">
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(0,0,0,0.85)' }}>{notification.title}</span>
            <span style={{ fontSize: '12px', color: 'rgba(0,0,0,0.6)', lineHeight: 1.4 }}>{notification.body}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── DesktopShell ───────────────────────────────────────── */

export default function DesktopShell({ children }: { children?: React.ReactNode }) {
  const isMobile = useIsMobile();
  const router = useRouter();

  const [boot, setBoot] = useState<'pending' | 'booting' | 'done'>('pending');
  const [wallpaperId, setWallpaperId] = useState(DEFAULT_WALLPAPER_ID);
  const [brightness, setBrightness] = useState(1);
  const [volume, setVolume] = useState(70);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; open: boolean }>({ x: 0, y: 0, open: false });
  const [asleep, setAsleep] = useState(false);
  const [notification, setNotification] = useState<MacNotification | null>(null);
  const [spotlightItems] = useState<SpotlightItem[]>(buildSpotlightItems);

  const wallpaper = WALLPAPERS.find((w) => w.id === wallpaperId) ?? WALLPAPERS[0];

  /* ── Boot sequence (once per session) ── */
  useEffect(() => {
    if (sessionStorage.getItem('mac-booted')) {
      setBoot('done');
    } else {
      setBoot('booting');
    }
  }, []);

  const handleBootDone = useCallback(() => {
    sessionStorage.setItem('mac-booted', '1');
    setBoot('done');
    setTimeout(() => {
      setNotification({
        title: 'Welcome to Abinash’s Mac',
        body: 'Drag windows around, press ⌘Space for Spotlight, and right-click the desktop.',
      });
    }, 900);
  }, []);

  /* ── Wallpaper persistence ── */
  useEffect(() => {
    const saved = localStorage.getItem('mac-wallpaper');
    if (saved && WALLPAPERS.some((w) => w.id === saved)) setWallpaperId(saved);
  }, []);

  const changeWallpaper = useCallback((id: string) => {
    setWallpaperId(id);
    localStorage.setItem('mac-wallpaper', id);
  }, []);

  const cycleWallpaper = useCallback(() => {
    const idx = WALLPAPERS.findIndex((w) => w.id === wallpaperId);
    changeWallpaper(WALLPAPERS[(idx + 1) % WALLPAPERS.length].id);
  }, [wallpaperId, changeWallpaper]);

  /* ── Central action dispatcher (menus, Spotlight, Launchpad, context menu) ── */
  const openWindow = useCallback((id: string) => {
    window.dispatchEvent(new CustomEvent('open-window', { detail: { id } }));
    window.dispatchEvent(new CustomEvent('restore-window', { detail: { id } }));
  }, []);

  const handleAction = useCallback(
    (action: string) => {
      const windowActions: Record<string, string> = {
        'about-this-mac': 'about',
        'open-about': 'about',
        'open-finder': 'finder',
        'open-projects': 'projects',
        'open-writing': 'writing',
        'open-works': 'works',
        'open-stack': 'stack',
        'open-contact': 'contact',
        'open-music': 'music',
        'open-photos': 'photos',
        'open-messages': 'messages',
        'open-maps': 'maps',
        'open-trash': 'trash',
      };

      if (windowActions[action]) {
        openWindow(windowActions[action]);
        return;
      }

      switch (action) {
        case 'system-settings':
          setControlCenterOpen(true);
          break;
        case 'spotlight':
          setSpotlightOpen(true);
          break;
        case 'launchpad':
          setLaunchpadOpen(true);
          break;
        case 'sleep':
          setAsleep(true);
          break;
        case 'restart':
          sessionStorage.removeItem('mac-booted');
          window.location.reload();
          break;
        case 'shutdown':
          sessionStorage.removeItem('mac-booted');
          router.push('/');
          break;
        case 'minimize-all':
          window.dispatchEvent(new CustomEvent('minimize-all'));
          break;
        case 'close-all':
          window.dispatchEvent(new CustomEvent('close-all-windows'));
          break;
        case 'fullscreen':
          if (document.fullscreenElement) {
            void document.exitFullscreen();
          } else {
            void document.documentElement.requestFullscreen?.();
          }
          break;
        case 'open-github':
          window.open('https://github.com/AbinashIIITB/', '_blank', 'noopener,noreferrer');
          break;
        case 'wallpaper-next':
          cycleWallpaper();
          break;
        case 'clean-up':
          setNotification({ title: 'Finder', body: 'The desktop is already spotless. Nothing to clean up. ✨' });
          break;
        default:
          break;
      }
    },
    [openWindow, router, cycleWallpaper],
  );

  /* ── Global events: menu actions + toggles from menu bar / dock ── */
  useEffect(() => {
    const onMenuAction = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.action) handleAction(detail.action);
    };
    const onToggleSpotlight = () => setSpotlightOpen((v) => !v);
    const onToggleLaunchpad = () => setLaunchpadOpen((v) => !v);
    const onToggleControlCenter = () => setControlCenterOpen((v) => !v);

    window.addEventListener('menu-action', onMenuAction);
    window.addEventListener('toggle-spotlight', onToggleSpotlight);
    window.addEventListener('toggle-launchpad', onToggleLaunchpad);
    window.addEventListener('toggle-control-center', onToggleControlCenter);
    return () => {
      window.removeEventListener('menu-action', onMenuAction);
      window.removeEventListener('toggle-spotlight', onToggleSpotlight);
      window.removeEventListener('toggle-launchpad', onToggleLaunchpad);
      window.removeEventListener('toggle-control-center', onToggleControlCenter);
    };
  }, [handleAction]);

  /* ── Keyboard shortcuts: ⌘Space → Spotlight ── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === 'Space') {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  /* ── Wake from sleep on any interaction ── */
  useEffect(() => {
    if (!asleep) return;
    const wake = () => setAsleep(false);
    window.addEventListener('keydown', wake);
    return () => window.removeEventListener('keydown', wake);
  }, [asleep]);

  /* ── Desktop right-click ── */
  const onDesktopContextMenu = (e: React.MouseEvent) => {
    if (isMobile) return;
    const target = e.target as HTMLElement;
    // Inside a window: keep the browser's own menu (text selection etc.)
    if (target.closest('[role="dialog"]')) return;
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, open: true });
  };

  return (
    <div
      className="relative w-full font-sans"
      style={{
        minHeight: '100dvh',
        height: isMobile ? 'auto' : '100dvh',
        overflow: isMobile ? 'visible' : 'hidden',
        background: wallpaper.css,
        transition: 'background 0.6s ease',
      }}
      onContextMenu={onDesktopContextMenu}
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
          height: isMobile ? 'auto' : 'calc(100dvh - 25px - 74px)',
          minHeight: isMobile ? 'calc(100dvh - 22px - 60px)' : undefined,
          overflowY: isMobile ? 'visible' : 'auto',
          paddingBottom: isMobile ? '70px' : undefined,
          marginTop: 0,
        }}
      >
        {children}
      </main>

      {/* Dock */}
      <MacDock />

      {/* OS overlays */}
      <Spotlight
        isOpen={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onAction={handleAction}
        items={spotlightItems}
      />
      <Launchpad
        isOpen={launchpadOpen}
        onClose={() => setLaunchpadOpen(false)}
        onLaunch={handleAction}
        apps={LAUNCHPAD_APPS}
      />
      <ControlCenter
        isOpen={controlCenterOpen}
        onClose={() => setControlCenterOpen(false)}
        brightness={brightness}
        onBrightnessChange={setBrightness}
        volume={volume}
        onVolumeChange={setVolume}
        wallpaperId={wallpaperId}
        wallpapers={WALLPAPERS}
        onWallpaperChange={changeWallpaper}
      />
      <ContextMenu
        x={contextMenu.x}
        y={contextMenu.y}
        open={contextMenu.open}
        entries={DESKTOP_CONTEXT_ENTRIES}
        onAction={handleAction}
        onClose={() => setContextMenu((c) => ({ ...c, open: false }))}
      />
      <NotificationBanner notification={notification} onClose={() => setNotification(null)} />

      {/* Screen dimming from Control Center brightness */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[150] bg-black"
        style={{ opacity: Math.min(0.6, 1 - brightness), transition: 'opacity 0.2s ease' }}
      />

      {/* Sleep overlay */}
      <AnimatePresence>
        {asleep && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[190] flex cursor-pointer items-center justify-center bg-black"
            onClick={() => setAsleep(false)}
            role="button"
            aria-label="Wake from sleep"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ delay: 1, duration: 3, repeat: Infinity }}
              style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', fontWeight: 500 }}
            >
              Click anywhere to wake
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Boot cover: opaque until we know whether to boot, BootScreen handles the rest */}
      {boot === 'pending' && <div className="fixed inset-0 z-[210] bg-black" aria-hidden="true" />}
      <BootScreen show={boot === 'booting'} onDone={handleBootDone} />
    </div>
  );
}
