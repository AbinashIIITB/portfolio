'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { getWritings } from '@/lib/data';
import type { Writing } from '@/data/schema';
import GlassCard from '../ui/GlassCard';

/* ─── Inline SVG Icons ───────────────────────────────────── */

function CalendarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

/* ─── Writing Section ────────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 350, damping: 25 },
  },
};

export default function Writing() {
  return (
    <div id="writing" className="flex flex-col gap-6">
      {/* List Header */}
      <div className="flex items-center justify-between border-b pb-3 border-black/5">
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontWeight: 600 }}>
          RECENT ARTICLES
        </span>
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontFamily: 'monospace' }}>
          Format: Notes Markdown
        </span>
      </div>

      {/* Dynamic List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-4"
      >
        {getWritings().map((article: Writing) => {
          const date = new Date(article.publishedAt);
          const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          });

          return (
            <motion.div key={article.id} variants={itemVariants}>
              <GlassCard hoverLift className="flex flex-col gap-3 text-start">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '14.5px',
                      fontWeight: 700,
                      color: 'rgba(0, 0, 0, 0.88)',
                      lineHeight: 1.3,
                    }}
                  >
                    {article.title}
                  </h3>

                  {/* Platform Indicator */}
                  <span
                    style={{
                      fontSize: '9px',
                      fontWeight: 600,
                      color: 'rgba(0,0,0,0.4)',
                      background: 'rgba(0,0,0,0.04)',
                      padding: '1.5px 5.5px',
                      borderRadius: '4px',
                      border: '0.5px solid rgba(0,0,0,0.06)',
                    }}
                  >
                    {article.platform?.toUpperCase()}
                  </span>
                </div>

                {/* Excerpt */}
                <p
                  style={{
                    fontSize: '12.5px',
                    lineHeight: 1.5,
                    color: 'rgba(0, 0, 0, 0.65)',
                  }}
                >
                  {article.excerpt}
                </p>

                {/* Meta footer details */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-1 pt-2.5 border-t border-black/5">
                  <div className="flex items-center gap-4" style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)' }}>
                    {/* Date */}
                    <div className="flex items-center gap-1">
                      <CalendarIcon />
                      <span>{formattedDate}</span>
                    </div>

                    {/* Reading time */}
                    <div className="flex items-center gap-1">
                      <ClockIcon />
                      <span>{article.readingTime}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-1">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '9.5px',
                          color: 'rgba(0,0,0,0.45)',
                          background: 'rgba(0,0,0,0.03)',
                          padding: '1px 5px',
                          borderRadius: '4px',
                          border: '0.5px solid rgba(0,0,0,0.05)',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
