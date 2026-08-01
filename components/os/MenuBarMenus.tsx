'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

export interface MenuEntry {
  type?: 'item' | 'separator';
  label?: string;
  shortcut?: string;
  disabled?: boolean;
  action?: string;
}

export interface MenuDef {
  id: string;
  label: string;
  entries: MenuEntry[];
}

/* ─── Menu definitions ───────────────────────────────────── */

export const APPLE_MENU_ENTRIES: MenuEntry[] = [
  { label: 'About This Mac', action: 'about-this-mac' },
  { type: 'separator' },
  { label: 'System Settings…', action: 'system-settings' },
  { label: 'App Store…', disabled: true },
  { type: 'separator' },
  { label: 'Sleep', action: 'sleep' },
  { label: 'Restart…', action: 'restart' },
  { label: 'Shut Down…', action: 'shutdown' },
  { type: 'separator' },
  { label: 'Lock Screen', shortcut: '⌃⌘Q', action: 'sleep' },
  { label: 'Log Out Abinash…', shortcut: '⇧⌘Q', action: 'shutdown' },
];

export const APP_MENUS: MenuDef[] = [
  {
    id: 'file',
    label: 'File',
    entries: [
      { label: 'New Finder Window', shortcut: '⌘N', action: 'open-finder' },
      { label: 'New Folder', shortcut: '⇧⌘N', disabled: true },
      { type: 'separator' },
      { label: 'Open Projects', action: 'open-projects' },
      { label: 'Open Writing', action: 'open-writing' },
      { label: 'Open Other Works', action: 'open-works' },
      { type: 'separator' },
      { label: 'Close All Windows', shortcut: '⌘W', action: 'close-all' },
    ],
  },
  {
    id: 'edit',
    label: 'Edit',
    entries: [
      { label: 'Undo', shortcut: '⌘Z', disabled: true },
      { label: 'Redo', shortcut: '⇧⌘Z', disabled: true },
      { type: 'separator' },
      { label: 'Cut', shortcut: '⌘X', disabled: true },
      { label: 'Copy', shortcut: '⌘C', disabled: true },
      { label: 'Paste', shortcut: '⌘V', disabled: true },
      { label: 'Select All', shortcut: '⌘A', disabled: true },
    ],
  },
  {
    id: 'view',
    label: 'View',
    entries: [
      { label: 'as Icons', disabled: true },
      { label: 'as List', disabled: true },
      { type: 'separator' },
      { label: 'Enter Full Screen', action: 'fullscreen' },
    ],
  },
  {
    id: 'go',
    label: 'Go',
    entries: [
      { label: 'About Me', action: 'open-about' },
      { label: 'Projects', action: 'open-projects' },
      { label: 'Writing', action: 'open-writing' },
      { label: 'Other Works', action: 'open-works' },
      { label: 'Stack & Skills', action: 'open-stack' },
      { label: 'Contact', action: 'open-contact' },
      { type: 'separator' },
      { label: 'GitHub', action: 'open-github' },
    ],
  },
  {
    id: 'window',
    label: 'Window',
    entries: [
      { label: 'Minimize All', shortcut: '⌘M', action: 'minimize-all' },
      { label: 'Zoom', disabled: true },
      { type: 'separator' },
      { label: 'Music', action: 'open-music' },
      { label: 'Photos', action: 'open-photos' },
      { label: 'Messages', action: 'open-messages' },
      { label: 'Maps', action: 'open-maps' },
      { type: 'separator' },
      { label: 'Bring All to Front', disabled: true },
    ],
  },
  {
    id: 'help',
    label: 'Help',
    entries: [
      { label: 'Spotlight', shortcut: '⌘Space', action: 'spotlight' },
      { label: 'Launchpad', action: 'launchpad' },
      { type: 'separator' },
      { label: 'Contact Abinash', action: 'open-contact' },
      { label: 'View GitHub', action: 'open-github' },
    ],
  },
];

/* ─── MenuDropdown ───────────────────────────────────────── */

export function MenuDropdown({
  open,
  entries,
  onAction,
  onClose,
}: {
  open: boolean;
  entries: MenuEntry[];
  onAction: (action: string) => void;
  onClose: () => void;
}): React.JSX.Element {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="menu"
          initial={{ opacity: 0, scaleY: 0.95 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0, scaleY: 0.95 }}
          transition={{ duration: 0.1 } as const}
          className="absolute z-50 select-none"
          style={{
            left: 0,
            top: 'calc(100% + 4px)',
            minWidth: '215px',
            transformOrigin: 'top',
            background: 'rgba(246,246,246,0.72)',
            backdropFilter: 'blur(50px) saturate(200%)',
            WebkitBackdropFilter: 'blur(50px) saturate(200%)',
            border: '0.5px solid rgba(0,0,0,0.12)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.08)',
            borderRadius: 8,
            padding: '4px',
            cursor: 'default',
            fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
          }}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {entries.map((entry, index) => {
            if (entry.type === 'separator') {
              return (
                <div
                  key={`sep-${index}`}
                  role="separator"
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
                key={`${entry.label}-${index}`}
                role="menuitem"
                aria-disabled={entry.disabled || undefined}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  if (entry.disabled) return;
                  onAction(entry.action ?? '');
                  onClose();
                }}
                style={{
                  height: '24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '24px',
                  padding: '0 10px',
                  borderRadius: 5,
                  fontSize: '13px',
                  whiteSpace: 'nowrap',
                  background: isHovered ? '#0A82FF' : 'transparent',
                  color: entry.disabled
                    ? 'rgba(0,0,0,0.3)'
                    : isHovered
                      ? '#FFFFFF'
                      : 'rgba(0,0,0,0.85)',
                }}
              >
                <span>{entry.label}</span>
                {entry.shortcut && (
                  <span
                    style={{
                      textAlign: 'right',
                      color: entry.disabled
                        ? 'rgba(0,0,0,0.25)'
                        : isHovered
                          ? 'rgba(255,255,255,0.7)'
                          : 'rgba(0,0,0,0.4)',
                    }}
                  >
                    {entry.shortcut}
                  </span>
                )}
              </div>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
