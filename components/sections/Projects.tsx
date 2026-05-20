'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { getProjects } from '@/lib/data';
import type { Project } from '@/data/schema';
import GlassCard from '../ui/GlassCard';

/* ─── Inline SVG Icons ───────────────────────────────────── */

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.64 8.2 11.2.6.11.82-.25.82-.57v-2.17c-3.34.71-4.04-1.42-4.04-1.42-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.71.08-.71 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.8 1.28 3.49.98.1-.76.42-1.28.76-1.58-2.67-.3-5.47-1.31-5.47-5.84 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.5.12-3.12 0 0 1-.32 3.3 1.21a11.6 11.6 0 016.02 0c2.28-1.53 3.29-1.21 3.29-1.21.66 1.62.25 2.82.12 3.12.77.83 1.24 1.88 1.24 3.17 0 4.54-2.81 5.53-5.49 5.83.43.37.82 1.09.82 2.2v3.26c0 .32.21.69.83.57A12.04 12.04 0 0024 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

/* ─── Projects Section ───────────────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 15 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
};

export default function Projects() {
  return (
    <div id="projects" className="flex flex-col gap-6">
      {/* Header Info */}
      <div className="flex items-center justify-between border-b pb-3 border-black/5">
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontWeight: 600 }}>
          3 SELECTED ITEMS
        </span>
        <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontFamily: 'monospace' }}>
          Sorted by: Impact
        </span>
      </div>

      {/* Dynamic Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-5 md:grid-cols-1"
      >
        {getProjects().map((project: Project) => {
          // Parse project description bullet points safely
          const bullets = project.description
            .split(/(?<=\.)\s+/)
            .filter((p: string) => p.trim().length > 0);

          return (
            <motion.div key={project.id} variants={cardVariants}>
              <GlassCard hoverLift className="flex flex-col gap-4">
                {/* Header details */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {/* Visual Tag Indicator dot */}
                    <div
                      className="rounded-full shadow-inner animate-pulse"
                      style={{
                        width: '10px',
                        height: '10px',
                        background: project.accentColor,
                        boxShadow: `0 0 8px ${project.accentColor}aa`,
                      }}
                    />
                    <div>
                      <h3
                        style={{
                          fontSize: '15.5px',
                          fontWeight: 700,
                          color: 'rgba(0, 0, 0, 0.88)',
                          lineHeight: 1.2,
                        }}
                      >
                        {project.title}
                      </h3>
                      <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.35)', fontFamily: 'monospace' }}>
                        {project.year} • Status: {project.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Right: Repository Actions */}
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1"
                        style={{
                          fontSize: '11px',
                          color: 'rgba(0, 0, 0, 0.72)',
                          background: 'rgba(0, 0, 0, 0.04)',
                          border: '0.5px solid rgba(0, 0, 0, 0.08)',
                          fontWeight: 500,
                        }}
                      >
                        <GitHubIcon />
                        GitHub
                      </motion.a>
                    )}
                    {project.url && (
                      <motion.a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1"
                        style={{
                          fontSize: '11px',
                          color: '#007AFF',
                          background: 'rgba(0, 122, 255, 0.05)',
                          border: '0.5px solid rgba(0, 122, 255, 0.15)',
                          fontWeight: 600,
                        }}
                      >
                        <ExternalIcon />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Description bullet blocks */}
                <div className="flex flex-col gap-2 pl-3.5 border-l-2 border-black/5">
                  {bullets.map((bullet, idx) => (
                    <div key={idx} className="flex gap-2 text-start items-start">
                      <span style={{ color: 'rgba(0,0,0,0.35)', fontSize: '12px', marginTop: '1.5px' }}>•</span>
                      <p
                        style={{
                          fontSize: '13px',
                          lineHeight: 1.5,
                          color: 'rgba(0, 0, 0, 0.7)',
                        }}
                      >
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tag Badges list */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="select-none rounded-md px-2 py-0.5"
                      style={{
                        fontSize: '10px',
                        fontWeight: 500,
                        background: 'rgba(0,0,0,0.03)',
                        color: 'rgba(0,0,0,0.5)',
                        border: '0.5px solid rgba(0,0,0,0.06)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
