'use client';

import React from 'react';
import { motion } from 'framer-motion';

/* ─── Inline SVG icons (16px, currentColor) ──────────────── */

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.64 8.2 11.2.6.11.82-.25.82-.57v-2.17c-3.34.71-4.04-1.42-4.04-1.42-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.71.08-.71 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.8 1.28 3.49.98.1-.76.42-1.28.76-1.58-2.67-.3-5.47-1.31-5.47-5.84 0-1.29.47-2.34 1.24-3.17-.13-.3-.54-1.5.12-3.12 0 0 1-.32 3.3 1.21a11.6 11.6 0 016.02 0c2.28-1.53 3.29-1.21 3.29-1.21.66 1.62.25 2.82.12 3.12.77.83 1.24 1.88 1.24 3.17 0 4.54-2.81 5.53-5.49 5.83.43.37.82 1.09.82 2.2v3.26c0 .32.21.69.83.57A12.04 12.04 0 0024 12.29C24 5.78 18.63.5 12 .5z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 11-.01-4.13 2.06 2.06 0 01.01 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 6L2 7" />
    </svg>
  );
}

/* ─── Social link button — light mode ────────────────────── */

function SocialButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.06, backgroundColor: 'rgba(0,0,0,0.08)' }}
      transition={{ duration: 0.15 }}
      className="flex cursor-pointer items-center justify-center rounded-lg"
      style={{
        width: '34px',
        height: '34px',
        color: 'rgba(0, 0, 0, 0.7)',
        background: 'rgba(0, 0, 0, 0.04)',
        border: '1px solid rgba(0, 0, 0, 0.08)',
      }}
    >
      {children}
    </motion.a>
  );
}

/* ─── Experience/Education entry — light mode ────────────── */

interface InfoItemProps {
  title: string;
  subtitle: string;
  duration: string;
  description?: string;
}

function InfoItem({ title, subtitle, duration, description }: InfoItemProps) {
  return (
    <div style={{ padding: '8px 0', borderBottom: '0.5px solid rgba(0,0,0,0.05)' }}>
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <div className="min-w-0">
          <span style={{ fontSize: '13px', color: 'rgba(0,0,0,0.85)', fontWeight: 600 }}>{title}</span>
          <span className="hidden sm:inline" style={{ fontSize: '12px', color: 'rgba(0,0,0,0.5)', marginLeft: '6px' }}>• {subtitle}</span>
          <span className="block sm:hidden" style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)' }}>{subtitle}</span>
        </div>
        <span className="flex-shrink-0" style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)', fontFamily: 'monospace' }}>
          {duration}
        </span>
      </div>
      {description && (
        <p className="mt-1" style={{ fontSize: '11.5px', color: 'rgba(0,0,0,0.6)', lineHeight: 1.45 }}>
          {description}
        </p>
      )}
    </div>
  );
}

/* ─── About ──────────────────────────────────────────────── */

export default function About() {
  return (
    <div id="about" className="grid gap-8 md:grid-cols-[2fr_3fr]">
      {/* LEFT COLUMN */}
      <div className="flex flex-col items-center gap-4 md:items-start">
        {/* Avatar */}
        <div
          className="flex items-center justify-center rounded-2xl select-none shadow-md"
          style={{
            width: '90px',
            height: '90px',
            background: 'linear-gradient(135deg, #007AFF, #5856D6, #FF9500)',
            fontSize: '28px',
            fontWeight: 700,
            color: '#fff',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          AM
        </div>

        {/* Name + title */}
        <div className="text-center md:text-left">
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 700,
              color: 'rgba(0, 0, 0, 0.88)',
              marginBottom: '2px',
            }}
          >
            Abinash Mohanty
          </h2>
          <p style={{ fontSize: '12.5px', color: 'rgba(0, 0, 0, 0.55)', fontWeight: 500 }}>
            Full Stack &amp; DevOps Engineer
          </p>
        </div>

        {/* Location + Contact details */}
        <div className="flex flex-col gap-1 text-center md:text-left" style={{ fontSize: '12px', color: 'rgba(0, 0, 0, 0.55)' }}>
          <div>📍 Bhubaneswar, Odisha, India</div>
          <div>📞 +91 78150 52090</div>
        </div>

        {/* Social links */}
        <div className="flex gap-2">
          <SocialButton href="https://github.com/AbinashIIITB" label="GitHub"><GitHubIcon /></SocialButton>
          <SocialButton href="https://linkedin.com/in/abinash-iiitb" label="LinkedIn"><LinkedInIcon /></SocialButton>
          <SocialButton href="mailto:abinashiiitb@gmail.com" label="Email"><EmailIcon /></SocialButton>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="flex flex-col gap-6">
        {/* Bio */}
        <p
          style={{
            fontSize: '13.5px',
            lineHeight: 1.65,
            color: 'rgba(0, 0, 0, 0.72)',
          }}
        >
          Full stack web developer experienced with Next.js, Node.js, Docker, and Redis — with freelance experience shipping production applications. Highly interested in building scalable systems and automated DevOps pipelines.
        </p>

        {/* Currently */}
        <div
          style={{
            paddingBottom: '8px',
            borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
          }}
        >
          <span
            style={{
              fontSize: '10px',
              letterSpacing: '0.08em',
              color: 'rgba(0, 0, 0, 0.4)',
              display: 'block',
              marginBottom: '4px',
              fontWeight: 700,
            }}
          >
            STATUS
          </span>
          <span
            style={{
              fontSize: '12.5px',
              color: '#34C759',
              fontWeight: 600,
            }}
          >
            ● Available for Full-Time Roles &amp; Freelance Dev
          </span>
        </div>

        {/* Experience */}
        <div>
          <span
            style={{
              fontSize: '10px',
              letterSpacing: '0.08em',
              color: 'rgba(0, 0, 0, 0.4)',
              display: 'block',
              marginBottom: '6px',
              fontWeight: 700,
            }}
          >
            EXPERIENCE
          </span>
          <InfoItem 
            title="Freelance Full Stack Developer" 
            subtitle="AkashTalks.in" 
            duration="Feb 2026"
            description="Built and deployed the platform in Next.js and TypeScript, covering 85+ college pages with fast TTFB and SEO metadata configured per route for improved search engine indexing. Integrated Google Sheets, Telegram, and WhatsApp into a unified lead capture pipeline using parallel API calls; consumed the YouTube Data API with server-side caching."
          />
        </div>

        {/* Education */}
        <div>
          <span
            style={{
              fontSize: '10px',
              letterSpacing: '0.08em',
              color: 'rgba(0, 0, 0, 0.4)',
              display: 'block',
              marginBottom: '6px',
              fontWeight: 700,
            }}
          >
            EDUCATION
          </span>
          <InfoItem 
            title="B.Tech in Computer Science and Engineering" 
            subtitle="International Institute of Information Technology, Bhubaneswar" 
            duration="2023 – 2027 (Expected)"
            description="Acquired deep theoretical and practical knowledge in advanced Algorithms, Operating Systems, Systems Architecture, and Database Design. Maintained an excellent academic record with a cumulative CGPA of 8.50."
          />
        </div>
      </div>
    </div>
  );
}
