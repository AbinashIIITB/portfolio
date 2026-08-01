'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

export interface LaunchpadApp {
  id: string;
  label: string;
  action: string;
  icon: React.ReactNode;
}

interface LaunchpadProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (action: string) => void;
  apps: LaunchpadApp[];
}

/* ─── Icons ──────────────────────────────────────────────── */

function SearchGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <circle cx="5.5" cy="5.5" r="3.9" stroke="rgba(255,255,255,0.7)" strokeWidth="1.3" />
      <line
        x1="8.5"
        y1="8.5"
        x2="11.4"
        y2="11.4"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ─── Launchpad ──────────────────────────────────────────── */

export default function Launchpad({
  isOpen,
  onClose,
  onLaunch,
  apps,
}: LaunchpadProps): React.JSX.Element {
  const [query, setQuery] = useState('');

  /* Reset the search each time Launchpad opens */
  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  /* Escape closes while open */
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === '') return apps;
    return apps.filter((app) => app.label.toLowerCase().includes(q));
  }, [apps, query]);

  const handleLaunch = (app: LaunchpadApp) => {
    onLaunch(app.action);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="launchpad"
          role="dialog"
          aria-label="Launchpad"
          className="fixed inset-0 z-[80] overflow-y-auto"
          style={{
            background: 'rgba(50,50,60,0.4)',
            backdropFilter: 'blur(40px) saturate(160%)',
            WebkitBackdropFilter: 'blur(40px) saturate(160%)',
            fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
          }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
          onClick={onClose}
        >
          {/* Search field */}
          <div className="flex justify-center" style={{ paddingTop: '5vh' }}>
            <div
              className="flex items-center"
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '220px',
                height: '30px',
                gap: '6px',
                padding: '0 10px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.18)',
                border: '0.5px solid rgba(255,255,255,0.25)',
              }}
            >
              <span className="flex flex-shrink-0 items-center justify-center" aria-hidden="true">
                <SearchGlyph />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                aria-label="Search apps"
                className="min-w-0 flex-1 border-none bg-transparent outline-none placeholder:text-white/60"
                style={{ fontSize: '13px', color: '#FFFFFF', fontFamily: 'inherit' }}
              />
            </div>
          </div>

          {/* App grid */}
          {filteredApps.length > 0 ? (
            <div
              className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7"
              style={{
                maxWidth: '880px',
                margin: '7vh auto 0',
                columnGap: '28px',
                rowGap: '30px',
                padding: '0 28px 48px',
              }}
            >
              {filteredApps.map((app, i) => (
                <motion.button
                  key={app.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLaunch(app);
                  }}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    transition: {
                      delay: 0.05 + i * 0.02,
                      type: 'spring' as const,
                      stiffness: 380,
                      damping: 26,
                    },
                  }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: 'spring' as const, stiffness: 400, damping: 22 }}
                  className="flex cursor-pointer flex-col items-center border-none bg-transparent p-0"
                  aria-label={app.label}
                >
                  <div
                    className="flex items-center justify-center [&>svg]:h-full [&>svg]:w-full"
                    style={{
                      width: '76px',
                      height: '76px',
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.25))',
                    }}
                    aria-hidden="true"
                  >
                    {app.icon}
                  </div>
                  <span
                    className="max-w-full truncate"
                    style={{
                      marginTop: '8px',
                      fontSize: '13px',
                      color: '#FFFFFF',
                      textShadow: '0 1px 3px rgba(0,0,0,0.4)',
                    }}
                  >
                    {app.label}
                  </span>
                </motion.button>
              ))}
            </div>
          ) : (
            <div
              className="flex justify-center text-center"
              style={{
                marginTop: '10vh',
                fontSize: '15px',
                color: 'rgba(255,255,255,0.7)',
                textShadow: '0 1px 3px rgba(0,0,0,0.4)',
              }}
            >
              No Results for &ldquo;{query.trim()}&rdquo;
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
