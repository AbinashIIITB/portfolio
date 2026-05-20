'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { getOtherWorks } from '@/lib/data';
import type { OtherWork } from '@/data/schema';
import GlassCard from '../ui/GlassCard';

/* ─── Category Configurations ────────────────────────────── */

const CATEGORY_META: Record<string, { label: string; bg: string; color: string; border: string }> = {
  talk: {
    label: 'HACKATHON',
    bg: 'rgba(255, 149, 0, 0.06)',
    color: '#FF9500', // orange
    border: 'rgba(255, 149, 0, 0.15)',
  },
  'open-source': {
    label: 'OPEN SOURCE',
    bg: 'rgba(88, 86, 214, 0.06)',
    color: '#5856D6', // purple
    border: 'rgba(88, 86, 214, 0.15)',
  },
  contribution: {
    label: 'COMPETITION',
    bg: 'rgba(255, 45, 85, 0.06)',
    color: '#FF2D55', // pink
    border: 'rgba(255, 45, 85, 0.15)',
  },
  tool: {
    label: 'RATING',
    bg: 'rgba(0, 122, 255, 0.06)',
    color: '#007AFF', // blue
    border: 'rgba(0, 122, 255, 0.15)',
  },
  'side-project': {
    label: 'FREELANCE',
    bg: 'rgba(52, 199, 89, 0.06)',
    color: '#34C759', // green
    border: 'rgba(52, 199, 89, 0.15)',
  },
};

/* ─── OtherWorks Component ─────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 350, damping: 25 },
  },
};

export default function OtherWorks() {
  return (
    <div id="other-works" className="flex flex-col gap-6">
      {/* Table Header Info */}
      <div className="flex items-center justify-between border-b pb-3 border-black/5">
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontWeight: 600 }}>
          EXPERIENCE &amp; HONORS
        </span>
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontFamily: 'monospace' }}>
          Updated: May 2026
        </span>
      </div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-4 sm:grid-cols-2"
      >
        {getOtherWorks().map((work: OtherWork) => {
          const meta = CATEGORY_META[work.category] || {
            label: 'ACHIEVEMENT',
            bg: 'rgba(142, 142, 147, 0.06)',
            color: '#8E8E93',
            border: 'rgba(142, 142, 147, 0.15)',
          };

          return (
            <motion.div key={work.id} variants={itemVariants}>
              <GlassCard hoverLift className="flex h-full flex-col justify-between gap-3 text-start">
                <div className="flex flex-col gap-2">
                  {/* Category Badge + Year */}
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        fontSize: '9px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        padding: '2px 6px',
                        borderRadius: '5px',
                        background: meta.bg,
                        color: meta.color,
                        border: `0.5px solid ${meta.border}`,
                      }}
                    >
                      {meta.label}
                    </span>
                    <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.3)', fontFamily: 'monospace' }}>
                      {work.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h4
                    style={{
                      fontSize: '13.5px',
                      fontWeight: 700,
                      color: 'rgba(0, 0, 0, 0.85)',
                      lineHeight: 1.3,
                    }}
                  >
                    {work.title}
                  </h4>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '12px',
                      color: 'rgba(0, 0, 0, 0.6)',
                      lineHeight: 1.5,
                    }}
                  >
                    {work.description}
                  </p>
                </div>

                {/* Optional Action Trigger */}
                {work.url && (
                  <div className="mt-1">
                    <motion.a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 2 }}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold"
                      style={{ color: '#007AFF' }}
                    >
                      Visit Platform
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </motion.a>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
