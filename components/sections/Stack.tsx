'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllStack, getStackByCategory } from '@/lib/data';
import type { StackItem } from '@/data/schema';

/* ─── Types ──────────────────────────────────────────────── */

type CategoryFilter = StackItem['category'] | 'all';

interface TabDef {
  id: CategoryFilter;
  label: string;
}

const TABS: TabDef[] = [
  { id: 'all',       label: 'All' },
  { id: 'language',  label: 'Languages' },
  { id: 'framework', label: 'Frameworks' },
  { id: 'devops',    label: 'DevOps' },
  { id: 'cloud',     label: 'Cloud' },
  { id: 'database',  label: 'Databases' },
  { id: 'tool',      label: 'Tools' },
];

const PROFICIENCY_LABEL: Record<StackItem['proficiency'], string> = {
  expert: 'Expert',
  proficient: 'Proficient',
  familiar: 'Familiar',
};

/* ─── Stagger variants ───────────────────────────────────── */

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 22 },
  },
};

/* ─── StackItemCard — light mode ─────────────────────────── */

function StackItemCard({ item }: { item: StackItem }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        scale: 1.08,
        boxShadow: '0 4px 16px rgba(0,122,255,0.15)',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="relative flex cursor-pointer flex-col items-center gap-2 rounded-xl p-3"
      style={{
        background: '#f5f5f5',
        border: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      {/* Proficiency badge on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 4 }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none absolute select-none rounded-md px-2 py-0.5"
            style={{
              top: '-8px',
              fontSize: '10px',
              color: '#fff',
              background: 'rgba(0, 0, 0, 0.75)',
              zIndex: 10,
            }}
          >
            {PROFICIENCY_LABEL[item.proficiency]}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Icon circle */}
      <div
        className="flex items-center justify-center rounded-full"
        style={{
          width: '40px',
          height: '40px',
          background: 'rgba(0, 0, 0, 0.05)',
        }}
      >
        {imgError ? (
          <span
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: 'rgba(0,0,0,0.4)',
              fontFamily: 'system-ui',
            }}
          >
            {item.name.slice(0, 2)}
          </span>
        ) : (
          <img
            src={`https://cdn.simpleicons.org/${item.iconSlug}`}
            alt={item.name}
            width={24}
            height={24}
            style={{ objectFit: 'contain' }}
            onError={() => setImgError(true)}
          />
        )}
      </div>

      {/* Label */}
      <span
        className="select-none text-center"
        style={{
          fontSize: '11px',
          color: 'rgba(0, 0, 0, 0.6)',
          fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
          lineHeight: 1.2,
        }}
      >
        {item.name}
      </span>
    </motion.div>
  );
}

/* ─── Stack ──────────────────────────────────────────────── */

export default function Stack() {
  const [active, setActive] = useState<CategoryFilter>('all');

  const items: StackItem[] =
    active === 'all' ? getAllStack() : getStackByCategory(active);

  return (
    <div id="stack">
      {/* Filter tabs — light mode, scrollable on mobile */}
      <div className="mb-6 flex gap-1.5 overflow-x-auto pb-1 scrollbar-none" style={{ WebkitOverflowScrolling: 'touch' }}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className="relative cursor-pointer border-none bg-transparent px-3 py-1.5 transition-colors duration-150 flex-shrink-0 whitespace-nowrap"
            style={{
              fontSize: '12px',
              fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
              color: active === tab.id ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.4)',
              fontWeight: active === tab.id ? 600 : 400,
              borderRadius: '8px',
              zIndex: 1,
            }}
          >
            {active === tab.id && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-0 rounded-lg"
                style={{
                  background: 'rgba(0, 0, 0, 0.06)',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  zIndex: -1,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        key={active}
        variants={gridVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6"
      >
        {items.map((item) => (
          <StackItemCard key={item.name} item={item} />
        ))}
      </motion.div>
    </div>
  );
}
