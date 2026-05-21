'use client';

import React, { useState, useEffect } from 'react';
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
  width?: string;
  height?: string;
  id: string;
  variant: 'blue' | 'purple' | 'orange' | 'green' | 'gray';
  padding?: string;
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
      {/* Diagonal expand arrows */}
      <path d="M1.2 5.2L1.2 6.8L2.8 6.8" stroke="rgba(0,0,0,0.55)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.8 2.8L6.8 1.2L5.2 1.2" stroke="rgba(0,0,0,0.55)" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1.5 6.5L3.5 4.5" stroke="rgba(0,0,0,0.55)" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M6.5 1.5L4.5 3.5" stroke="rgba(0,0,0,0.55)" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/* ─── Traffic light button ───────────────────────────────── */

function TrafficLight({
  color,
  icon,
  onClick,
  ariaLabel,
}: {
  color: string;
  icon: React.ReactNode;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="relative flex cursor-pointer items-center justify-center border-none p-0"
      style={{
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: color,
        boxShadow: `inset 0 0 0 0.5px rgba(0,0,0,0.12)`,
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

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export default function MacWindow({
  title,
  isOpen,
  onClose,
  children,
  width = 'min(860px, 92vw)',
  height = 'min(560px, 80vh)',
  id,
  variant,
  padding,
}: MacWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [zIndex, setZIndex] = useState(41);
  const isMobile = useIsMobile();

  // On mobile, compute full-screen dimensions
  const mobileWidth = '100vw';
  const mobileHeight = 'calc(100dvh - 22px)'; // leave room for mobile menu bar
  const effectiveWidth = isMobile ? mobileWidth : width;
  const effectiveHeight = isMobile ? mobileHeight : height;

  // Listen for external restore events (e.g. from the Dock)
  useEffect(() => {
    const handleRestore = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.id === id) {
        setIsMinimized(false);
      }
    };
    window.addEventListener('restore-window', handleRestore);
    return () => window.removeEventListener('restore-window', handleRestore);
  }, [id]);

  // Listen for focus-window events to shift z-index layering dynamically
  useEffect(() => {
    const handleFocus = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        if (customEvent.detail.id === id) {
          setZIndex(45);
        } else {
          setZIndex(41);
        }
      }
    };
    window.addEventListener('focus-window', handleFocus);
    return () => window.removeEventListener('focus-window', handleFocus);
  }, [id]);

  // Focus the window when it is opened or unminimized
  useEffect(() => {
    if (isOpen && !isMinimized) {
      window.dispatchEvent(new CustomEvent('focus-window', { detail: { id } }));
    }
  }, [isOpen, isMinimized, id]);

  // Reset minimized/maximized state when the window is completely closed
  useEffect(() => {
    if (!isOpen) {
      setIsMinimized(false);
      setIsMaximized(false);
      window.dispatchEvent(
        new CustomEvent('close-window', {
          detail: { id },
        })
      );
    }
  }, [isOpen, id]);

  const handleMinimize = () => {
    setIsMinimized(true);
    // Notify the dock that this window is minimized
    window.dispatchEvent(
      new CustomEvent('minimize-window', {
        detail: { id, title, variant },
      })
    );
  };

  const handleExpand = () => {
    setIsMaximized(prev => !prev);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop (hidden if window is minimized) */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate={isMinimized ? 'hidden' : 'visible'}
            exit="hidden"
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
            style={{
              background: 'rgba(0, 0, 0, 0.25)',
              backdropFilter: 'blur(2px)',
              WebkitBackdropFilter: 'blur(2px)',
              pointerEvents: isMinimized ? 'none' : 'auto',
            }}
            aria-hidden="true"
          />

          {/* Window Flex Container */}
          <div
            className="fixed inset-0 z-[41] flex items-center justify-center"
            style={{ pointerEvents: 'none' }}
          >
            <motion.div
              key="window"
              role="dialog"
              aria-label={title}
              onMouseDown={() => {
                window.dispatchEvent(new CustomEvent('focus-window', { detail: { id } }));
              }}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{
                scale: isMinimized ? 0.05 : 1,
                opacity: isMinimized ? 0 : 1,
                y: isMinimized ? 420 : 0, // Fly into the bottom dock
                x: isMinimized ? 0 : 0,
                width: (isMaximized || isMobile) ? '100vw' : effectiveWidth,
                height: (isMaximized || isMobile) ? 'calc(100dvh - 22px)' : effectiveHeight,
                top: (isMaximized || isMobile) ? (isMobile ? '22px' : '24px') : 'auto',
                position: (isMaximized || isMobile) ? ('fixed' as const) : ('relative' as const),
              }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{
                type: 'spring',
                stiffness: isMinimized ? 220 : 380,
                damping: isMinimized ? 26 : 30,
              }}
              className="flex flex-col"
              style={{
                pointerEvents: isMinimized ? 'none' : 'auto',
                borderRadius: (isMaximized || isMobile) ? '0' : '10px',
                boxShadow: (isMaximized || isMobile)
                  ? 'none'
                  : '0 22px 70px 4px rgba(0,0,0,0.25), 0 0 0 0.5px rgba(255,255,255,0.35), inset 0 0.5px 0 rgba(255,255,255,0.5)',
                zIndex: (isMaximized || isMobile) ? 49 : zIndex,
                overflow: 'hidden',
              }}
            >
              {/* Title bar — light mode */}
              <div
                className="group/tl relative flex flex-shrink-0 items-center"
                style={{
                  height: isMobile ? '32px' : '38px',
                  borderRadius: (isMaximized || isMobile) ? '0' : '10px 10px 0 0',
                  background: 'linear-gradient(180deg, rgba(240,240,240,0.82) 0%, rgba(225,225,225,0.78) 100%)',
                  backdropFilter: 'blur(40px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                  borderBottom: '0.5px solid rgba(0, 0, 0, 0.1)',
                  padding: isMobile ? '0 10px' : '0 14px',
                }}
              >
                {/* Traffic lights */}
                <div className="flex items-center gap-2">
                  <TrafficLight color="#FF5F57" icon={<CloseIcon />} onClick={onClose} ariaLabel="Close window" />
                  <TrafficLight color="#FFBD2E" icon={<MinimizeIcon />} onClick={handleMinimize} ariaLabel="Minimize window" />
                  <TrafficLight color="#28CA41" icon={<ExpandIcon />} onClick={handleExpand} ariaLabel="Toggle fullscreen" />
                </div>

                {/* Title (centered absolutely) */}
                <span
                  className="pointer-events-none absolute inset-x-0 select-none text-center"
                  style={{
                    fontSize: isMobile ? '12px' : '13px',
                    fontWeight: 500,
                    fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
                    color: 'rgba(0, 0, 0, 0.7)',
                    lineHeight: isMobile ? '32px' : '38px',
                  }}
                >
                  {title}
                </span>
              </div>

              {/* Body — light mode */}
              <div
                className="flex-1 overflow-y-auto"
                style={{
                  background: 'rgba(255, 255, 255, 0.82)',
                  backdropFilter: 'blur(30px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(30px) saturate(160%)',
                  borderRadius: (isMaximized || isMobile) ? '0' : '0 0 10px 10px',
                  padding: padding ?? (isMobile ? '16px' : '24px'),
                }}
              >
                {children}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
