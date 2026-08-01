'use client';

import React, { useEffect, useMemo, useRef, useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

export interface SpotlightItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  action: string;
  keywords?: string[];
  icon?: React.ReactNode;
}

interface SpotlightProps {
  isOpen: boolean;
  onClose: () => void;
  onAction: (action: string) => void;
  items: SpotlightItem[];
}

/* ─── Icons ──────────────────────────────────────────────── */

function MagnifierIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.75" stroke="rgba(0,0,0,0.45)" strokeWidth="1.6" />
      <line
        x1="12.9"
        y1="12.9"
        x2="17"
        y2="17"
        stroke="rgba(0,0,0,0.45)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GenericDocIcon() {
  const uid = useId();
  const gradId = `${uid}-doc-grad`;
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M5 2.5 H13 L17.5 7 V19 A0.8 0.8 0 0 1 16.7 19.8 H5.3 A0.8 0.8 0 0 1 4.5 19 V3.3 A0.8 0.8 0 0 1 5.3 2.5 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(0,0,0,0.22)"
        strokeWidth="0.5"
      />
      <path d="M13 2.5 V6.2 A0.8 0.8 0 0 0 13.8 7 H17.5 Z" fill="#E4E4E6" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
      <line x1="7" y1="10.5" x2="15" y2="10.5" stroke="rgba(0,0,0,0.28)" strokeWidth="0.9" strokeLinecap="round" />
      <line x1="7" y1="13.5" x2="15" y2="13.5" stroke="rgba(0,0,0,0.28)" strokeWidth="0.9" strokeLinecap="round" />
      <line x1="7" y1="16.5" x2="12" y2="16.5" stroke="rgba(0,0,0,0.28)" strokeWidth="0.9" strokeLinecap="round" />
      <defs>
        <linearGradient id={gradId} x1="11" y1="2.5" x2="11" y2="19.8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F0F0F2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Spotlight ──────────────────────────────────────────── */

export default function Spotlight({
  isOpen,
  onClose,
  onAction,
  items,
}: SpotlightProps): React.JSX.Element {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  /* Flattened, filtered results (keyboard navigation order) */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === '') {
      return items.filter((item) => item.category === 'Applications');
    }
    return items.filter((item) => {
      if (item.title.toLowerCase().includes(q)) return true;
      if (item.subtitle && item.subtitle.toLowerCase().includes(q)) return true;
      if (item.keywords && item.keywords.some((k) => k.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [items, query]);

  /* Group results by category, preserving flat indices */
  const groups = useMemo(() => {
    const map = new Map<string, { item: SpotlightItem; index: number }[]>();
    filtered.forEach((item, index) => {
      const arr = map.get(item.category) ?? [];
      arr.push({ item, index });
      map.set(item.category, arr);
    });
    return Array.from(map.entries());
  }, [filtered]);

  /* Reset + focus when opened */
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [isOpen]);

  /* Selection resets when the query changes */
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  /* Keyboard navigation while open */
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length > 0) {
          setSelectedIndex((prev) => (prev + 1) % filtered.length);
        }
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length > 0) {
          setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
        }
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const selected = filtered[selectedIndex];
        if (selected) {
          onAction(selected.action);
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onAction, onClose]);

  /* Keep the selected row visible while arrowing */
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-spotlight-index="${selectedIndex}"]`
    );
    el?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  const handleActivate = (item: SpotlightItem) => {
    onAction(item.action);
    onClose();
  };

  const hasResults = filtered.length > 0;
  const showNoResults = !hasResults && query.trim() !== '';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="spotlight-overlay"
          className="fixed inset-0 z-[90] flex items-start justify-center"
          style={{ paddingTop: '24vh' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
        >
          <motion.div
            key="spotlight-panel"
            role="dialog"
            aria-label="Spotlight Search"
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring' as const, stiffness: 480, damping: 34 }}
            style={{
              width: 'min(580px, 92vw)',
              background: 'rgba(246,246,246,0.72)',
              backdropFilter: 'blur(50px) saturate(200%)',
              WebkitBackdropFilter: 'blur(50px) saturate(200%)',
              border: '0.5px solid rgba(0,0,0,0.12)',
              borderRadius: '14px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.08)',
              overflow: 'hidden',
              fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
            }}
          >
            {/* Search header */}
            <div className="flex items-center" style={{ gap: '12px', padding: '13px 16px' }}>
              <span className="flex flex-shrink-0 items-center justify-center">
                <MagnifierIcon />
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Spotlight Search"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                aria-label="Spotlight Search"
                className="min-w-0 flex-1 border-none bg-transparent outline-none placeholder:text-black/30"
                style={{
                  fontSize: '22px',
                  fontWeight: 300,
                  color: 'rgba(0,0,0,0.85)',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            {/* Results */}
            {(hasResults || showNoResults) && (
              <>
                <div style={{ borderTop: '0.5px solid rgba(0,0,0,0.1)' }} />

                {showNoResults ? (
                  <div
                    className="flex items-center justify-center text-center"
                    style={{
                      padding: '28px 20px',
                      fontSize: '13px',
                      color: 'rgba(0,0,0,0.5)',
                    }}
                  >
                    No Results for &ldquo;{query.trim()}&rdquo;
                  </div>
                ) : (
                  <div
                    ref={listRef}
                    className="overflow-y-auto"
                    style={{ maxHeight: '320px', padding: '6px' }}
                  >
                    {groups.map(([category, entries]) => (
                      <div key={category}>
                        <div
                          className="select-none uppercase"
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            letterSpacing: '0.04em',
                            color: 'rgba(0,0,0,0.4)',
                            padding: '7px 10px 3px',
                          }}
                        >
                          {category}
                        </div>
                        {entries.map(({ item, index }) => {
                          const isSelected = index === selectedIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              data-spotlight-index={index}
                              onClick={() => handleActivate(item)}
                              onMouseMove={() => {
                                if (!isSelected) setSelectedIndex(index);
                              }}
                              className="flex w-full cursor-pointer items-center border-none text-left"
                              style={{
                                height: '36px',
                                gap: '10px',
                                padding: '0 10px',
                                borderRadius: '8px',
                                background: isSelected ? '#0A82FF' : 'transparent',
                              }}
                            >
                              <span
                                className="flex flex-shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full"
                                style={{ width: '22px', height: '22px' }}
                                aria-hidden="true"
                              >
                                {item.icon ?? <GenericDocIcon />}
                              </span>
                              <span
                                className="truncate"
                                style={{
                                  fontSize: '13px',
                                  color: isSelected ? '#FFFFFF' : 'rgba(0,0,0,0.85)',
                                }}
                              >
                                {item.title}
                              </span>
                              {item.subtitle && (
                                <span
                                  className="ml-auto flex-shrink-0 truncate"
                                  style={{
                                    fontSize: '11px',
                                    maxWidth: '45%',
                                    color: isSelected
                                      ? 'rgba(255,255,255,0.7)'
                                      : 'rgba(0,0,0,0.45)',
                                  }}
                                >
                                  {item.subtitle}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
