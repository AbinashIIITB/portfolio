'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

/* ─── Types ──────────────────────────────────────────────── */

interface MacWindowProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  width?: number;
  height?: number;
  id: string;
  variant: 'blue' | 'purple' | 'orange' | 'green' | 'gray';
  padding?: string;
}

/* ─── Shared window-manager state ────────────────────────── */

const MENUBAR_H = 25;
const BASE_Z = 26;
let spawnCount = 0;

/** Stacking order of window ids — index maps to z-index, bounded well below the dock (z-50) and menu bar (z-70). */
const zOrder: string[] = [];

function raiseWindow(id: string) {
  const i = zOrder.indexOf(id);
  if (i !== -1) zOrder.splice(i, 1);
  zOrder.push(id);
  window.dispatchEvent(new CustomEvent('z-order-changed'));
}

/* ─── Traffic light icons (SVG) ──────────────────────────── */

function CloseIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <path d="M1.2 1.2L6.8 6.8M6.8 1.2L1.2 6.8" stroke="rgba(0,0,0,0.55)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function MinimizeIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <path d="M1.5 4H6.5" stroke="rgba(0,0,0,0.55)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <path d="M1.5 4.7V6.5H3.3L1.5 4.7Z" fill="rgba(0,0,0,0.55)" />
      <path d="M6.5 3.3V1.5H4.7L6.5 3.3Z" fill="rgba(0,0,0,0.55)" />
    </svg>
  );
}

/* ─── Traffic light button ───────────────────────────────── */

function TrafficLight({
  color,
  icon,
  onClick,
  ariaLabel,
  dimmed,
}: {
  color: string;
  icon: React.ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
  dimmed?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      onPointerDown={(e) => e.stopPropagation()}
      className="relative flex cursor-pointer items-center justify-center border-none p-0"
      style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: dimmed ? '#D5D5D5' : color,
        boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.12)',
        transition: 'background 0.15s ease',
      }}
      aria-label={ariaLabel}
    >
      <span className="flex items-center justify-center opacity-0 transition-opacity duration-100 group-hover/tl:opacity-100">
        {icon}
      </span>
    </button>
  );
}

/* ─── MacWindow ──────────────────────────────────────────── */

export default function MacWindow({
  title,
  isOpen,
  onClose,
  children,
  width = 860,
  height = 560,
  id,
  variant,
  padding,
}: MacWindowProps) {
  const isMobile = useIsMobile();

  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFocused, setIsFocused] = useState(true);
  const [zIndex, setZIndex] = useState(BASE_Z);

  // Every window claims its own cascade slot at mount, like Finder spawning windows
  const spawnSlot = useRef(-1);
  if (spawnSlot.current === -1) {
    spawnSlot.current = spawnCount;
    spawnCount += 1;
  }

  const [pos, setPos] = useState(() => ({
    x: 90 + (spawnSlot.current % 7) * 36,
    y: MENUBAR_H + 22 + (spawnSlot.current % 7) * 26,
  }));
  const [size, setSize] = useState(() => ({ w: width, h: height }));

  const dragState = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);
  const resizeState = useRef<{
    dir: 'e' | 's' | 'se';
    startX: number;
    startY: number;
    baseW: number;
    baseH: number;
  } | null>(null);
  const wasOpen = useRef(false);

  const bringToFront = useCallback(() => {
    raiseWindow(id);
    window.dispatchEvent(new CustomEvent('focus-window', { detail: { id } }));
  }, [id]);

  /* ── Recompute z-index whenever the global stacking order shifts ── */
  useEffect(() => {
    const sync = () => {
      const i = zOrder.indexOf(id);
      setZIndex(i === -1 ? BASE_Z : BASE_Z + i);
    };
    sync();
    window.addEventListener('z-order-changed', sync);
    return () => window.removeEventListener('z-order-changed', sync);
  }, [id]);

  /* ── Clamp into viewport whenever the window opens ── */
  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      wasOpen.current = true;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setSize((s) => ({
        w: Math.min(s.w, vw - 32),
        h: Math.min(s.h, vh - MENUBAR_H - 90),
      }));
      setPos((p) => ({
        x: Math.max(8, Math.min(p.x, vw - Math.min(width, vw - 32) - 8)),
        y: Math.max(MENUBAR_H + 2, Math.min(p.y, vh * 0.35)),
      }));
      bringToFront();
    }
    if (!isOpen) {
      wasOpen.current = false;
    }
  }, [isOpen, width, bringToFront]);

  /* ── External events: restore / focus / minimize-all ── */
  useEffect(() => {
    const handleRestore = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && detail.id === id) {
        setIsMinimized(false);
        raiseWindow(id);
        window.dispatchEvent(new CustomEvent('focus-window', { detail: { id } }));
      }
    };
    window.addEventListener('restore-window', handleRestore);
    return () => window.removeEventListener('restore-window', handleRestore);
  }, [id]);

  useEffect(() => {
    const handleFocus = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) setIsFocused(detail.id === id);
    };
    window.addEventListener('focus-window', handleFocus);
    return () => window.removeEventListener('focus-window', handleFocus);
  }, [id]);

  useEffect(() => {
    const handleMinimizeAll = () => {
      if (isOpen && !isMinimized) {
        setIsMinimized(true);
        window.dispatchEvent(new CustomEvent('minimize-window', { detail: { id, title, variant } }));
      }
    };
    window.addEventListener('minimize-all', handleMinimizeAll);
    return () => window.removeEventListener('minimize-all', handleMinimizeAll);
  }, [isOpen, isMinimized, id, title, variant]);

  /* ── Notify the OS when closed ── */
  useEffect(() => {
    if (!isOpen) {
      setIsMinimized(false);
      setIsMaximized(false);
      window.dispatchEvent(new CustomEvent('close-window', { detail: { id } }));
    }
  }, [isOpen, id]);

  const handleMinimize = () => {
    setIsMinimized(true);
    window.dispatchEvent(new CustomEvent('minimize-window', { detail: { id, title, variant } }));
  };

  const handleExpand = () => setIsMaximized((prev) => !prev);

  /* ── Title-bar drag ── */
  const onTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || isMaximized) return;
    dragState.current = { startX: e.clientX, startY: e.clientY, baseX: pos.x, baseY: pos.y };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onTitlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragState.current;
    if (!st) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setPos({
      x: Math.max(-size.w + 100, Math.min(st.baseX + (e.clientX - st.startX), vw - 100)),
      y: Math.max(MENUBAR_H, Math.min(st.baseY + (e.clientY - st.startY), vh - 60)),
    });
  };

  const onTitlePointerUp = () => {
    dragState.current = null;
  };

  /* ── Edge / corner resize ── */
  const startResize = (dir: 'e' | 's' | 'se') => (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || isMaximized) return;
    e.stopPropagation();
    resizeState.current = { dir, startX: e.clientX, startY: e.clientY, baseW: size.w, baseH: size.h };
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    bringToFront();
  };

  const onResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = resizeState.current;
    if (!st) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setSize({
      w:
        st.dir === 's'
          ? st.baseW
          : Math.max(380, Math.min(st.baseW + (e.clientX - st.startX), vw - pos.x - 8)),
      h:
        st.dir === 'e'
          ? st.baseH
          : Math.max(260, Math.min(st.baseH + (e.clientY - st.startY), vh - pos.y - 8)),
    });
  };

  const onResizeUp = () => {
    resizeState.current = null;
  };

  const maximized = isMaximized || isMobile;
  const canInteract = isOpen && !isMinimized;

  /* Minimize target: fly down toward the dock */
  const minimizeY =
    typeof window !== 'undefined' ? window.innerHeight - pos.y : 600;
  const minimizeX =
    typeof window !== 'undefined' ? window.innerWidth / 2 - pos.x - size.w / 2 : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="window"
          role="dialog"
          aria-label={title}
          onPointerDown={bringToFront}
          initial={{ scale: 0.88, opacity: 0, y: 14 }}
          animate={{
            scale: isMinimized ? 0.06 : 1,
            opacity: isMinimized ? 0 : 1,
            y: isMinimized ? minimizeY : 0,
            x: isMinimized ? minimizeX : 0,
          }}
          exit={{ scale: 0.92, opacity: 0, y: 10, transition: { duration: 0.16 } }}
          transition={{
            type: 'spring',
            stiffness: isMinimized ? 230 : 400,
            damping: isMinimized ? 27 : 32,
          }}
          className="fixed flex flex-col"
          style={{
            left: maximized ? 0 : pos.x,
            top: maximized ? (isMobile ? 22 : MENUBAR_H) : pos.y,
            width: maximized ? '100vw' : size.w,
            height: maximized ? `calc(100dvh - ${isMobile ? 22 : MENUBAR_H}px)` : size.h,
            zIndex,
            pointerEvents: canInteract ? 'auto' : 'none',
            borderRadius: maximized ? 0 : '11px',
            boxShadow: maximized
              ? 'none'
              : isFocused
                ? '0 28px 70px 6px rgba(0,0,0,0.32), 0 10px 24px rgba(0,0,0,0.16), 0 0 0 0.5px rgba(0,0,0,0.18), inset 0 0.5px 0 rgba(255,255,255,0.55)'
                : '0 12px 32px 2px rgba(0,0,0,0.18), 0 0 0 0.5px rgba(0,0,0,0.14), inset 0 0.5px 0 rgba(255,255,255,0.45)',
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          {/* Title bar */}
          <div
            className="group/tl relative flex flex-shrink-0 select-none items-center"
            onPointerDown={onTitlePointerDown}
            onPointerMove={onTitlePointerMove}
            onPointerUp={onTitlePointerUp}
            onDoubleClick={() => !isMobile && handleExpand()}
            style={{
              height: isMobile ? '32px' : '40px',
              background: isFocused
                ? 'linear-gradient(180deg, rgba(243,243,243,0.9) 0%, rgba(228,228,228,0.86) 100%)'
                : 'linear-gradient(180deg, rgba(246,246,246,0.92) 0%, rgba(240,240,240,0.9) 100%)',
              backdropFilter: 'blur(40px) saturate(180%)',
              WebkitBackdropFilter: 'blur(40px) saturate(180%)',
              borderBottom: '0.5px solid rgba(0, 0, 0, 0.1)',
              padding: isMobile ? '0 10px' : '0 14px',
              cursor: isMobile || isMaximized ? 'default' : 'grab',
              touchAction: 'none',
            }}
          >
            {/* Traffic lights */}
            <div className="flex items-center gap-2">
              <TrafficLight color="#FF5F57" icon={<CloseIcon />} onClick={onClose} ariaLabel="Close window" dimmed={!isFocused} />
              <TrafficLight color="#FEBC2E" icon={<MinimizeIcon />} onClick={handleMinimize} ariaLabel="Minimize window" dimmed={!isFocused} />
              <TrafficLight color="#28C840" icon={<ExpandIcon />} onClick={handleExpand} ariaLabel="Zoom window" dimmed={!isFocused} />
            </div>

            {/* Title (centered absolutely) */}
            <span
              className="pointer-events-none absolute inset-x-0 select-none truncate px-20 text-center"
              style={{
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: 600,
                fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
                color: isFocused ? 'rgba(0, 0, 0, 0.78)' : 'rgba(0, 0, 0, 0.38)',
                lineHeight: isMobile ? '32px' : '40px',
              }}
            >
              {title}
            </span>
          </div>

          {/* Body */}
          <div
            className="flex-1 overflow-y-auto"
            style={{
              background: 'rgba(255, 255, 255, 0.86)',
              backdropFilter: 'blur(30px) saturate(160%)',
              WebkitBackdropFilter: 'blur(30px) saturate(160%)',
              padding: padding ?? (isMobile ? '16px' : '24px'),
            }}
          >
            {children}
          </div>

          {/* Resize handles (desktop, not maximized) */}
          {!isMobile && !isMaximized && (
            <>
              <div
                onPointerDown={startResize('e')}
                onPointerMove={onResizeMove}
                onPointerUp={onResizeUp}
                className="absolute right-0 top-0 h-full"
                style={{ width: '5px', cursor: 'ew-resize', touchAction: 'none' }}
                aria-hidden="true"
              />
              <div
                onPointerDown={startResize('s')}
                onPointerMove={onResizeMove}
                onPointerUp={onResizeUp}
                className="absolute bottom-0 left-0 w-full"
                style={{ height: '5px', cursor: 'ns-resize', touchAction: 'none' }}
                aria-hidden="true"
              />
              <div
                onPointerDown={startResize('se')}
                onPointerMove={onResizeMove}
                onPointerUp={onResizeUp}
                className="absolute bottom-0 right-0"
                style={{ width: '16px', height: '16px', cursor: 'nwse-resize', touchAction: 'none' }}
                aria-hidden="true"
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
