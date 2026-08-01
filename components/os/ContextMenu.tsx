'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

export interface ContextMenuEntry {
  type?: 'item' | 'separator';
  label?: string;
  disabled?: boolean;
  action?: string;
}

interface ContextMenuProps {
  x: number;
  y: number;
  open: boolean;
  entries: ContextMenuEntry[];
  onAction: (action: string) => void;
  onClose: () => void;
}

/* ─── ContextMenu ────────────────────────────────────────────
   macOS-style right-click desktop menu: glass panel anchored
   at the cursor, clamped to the viewport, closed by clicking
   away, right-clicking away, or pressing Escape. */

export default function ContextMenu({
  x,
  y,
  open,
  entries,
  onAction,
  onClose,
}: ContextMenuProps): React.JSX.Element {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Escape closes while open
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  // Reset hover whenever the menu opens/moves
  useEffect(() => {
    setHoveredIndex(null);
  }, [open, x, y]);

  // Clamp position so the panel never overflows the viewport
  let panelX = x;
  let panelY = y;
  if (typeof window !== 'undefined') {
    if (x + 230 > window.innerWidth) {
      panelX = x - 220;
    }
    const heightEstimate = entries.length * 26 + 12;
    if (y + heightEstimate > window.innerHeight) {
      panelY = y - (y + heightEstimate - window.innerHeight);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <React.Fragment key="context-menu">
          {/* Transparent backdrop — catches clicks & right-clicks */}
          <div
            className="fixed inset-0 z-[99]"
            style={{ background: 'transparent', cursor: 'default' }}
            onMouseDown={onClose}
            onContextMenu={(e) => {
              e.preventDefault();
              onClose();
            }}
            aria-hidden="true"
          />

          {/* Menu panel */}
          <motion.div
            role="menu"
            className="fixed z-[100] select-none"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
            onContextMenu={(e) => e.preventDefault()}
            style={{
              top: panelY,
              left: panelX,
              width: '220px',
              transformOrigin: 'top left',
              background: 'rgba(246,246,246,0.72)',
              backdropFilter: 'blur(50px) saturate(200%)',
              WebkitBackdropFilter: 'blur(50px) saturate(200%)',
              border: '0.5px solid rgba(0,0,0,0.12)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.08)',
              borderRadius: '8px',
              padding: '4px',
              cursor: 'default',
              fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
            }}
          >
            {entries.map((entry, index) => {
              if (entry.type === 'separator') {
                return (
                  <div
                    key={`sep-${index}`}
                    aria-hidden="true"
                    style={{
                      height: '1px',
                      background: 'rgba(0,0,0,0.1)',
                      margin: '4px 10px',
                    }}
                  />
                );
              }

              const isHovered = hoveredIndex === index && !entry.disabled;

              return (
                <div
                  key={`item-${index}`}
                  role="menuitem"
                  aria-disabled={entry.disabled || undefined}
                  className="flex items-center select-none"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => {
                    if (entry.disabled) return;
                    onAction(entry.action ?? '');
                    onClose();
                  }}
                  style={{
                    height: '24px',
                    fontSize: '13px',
                    padding: '0 10px',
                    borderRadius: '5px',
                    cursor: 'default',
                    background: isHovered ? '#0A82FF' : 'transparent',
                    color: entry.disabled
                      ? 'rgba(0,0,0,0.3)'
                      : isHovered
                        ? '#ffffff'
                        : 'rgba(0,0,0,0.85)',
                  }}
                >
                  {entry.label}
                </div>
              );
            })}
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
