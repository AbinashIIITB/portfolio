'use client';

import React from 'react';
import { motion } from 'framer-motion';

/* ─── Inline SVG icons (16px) ────────────────────────────── */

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

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7l-10 6L2 7" />
    </svg>
  );
}

function TwitterXIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3L17.61 20.65z" />
    </svg>
  );
}

function ResumeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

/* ─── Link row data ──────────────────────────────────────── */

interface ContactLink {
  icon: React.ReactNode;
  label: string;
  url: string;
  display: string;
}

const LINKS: ContactLink[] = [
  { icon: <GitHubIcon />,   label: 'GitHub',      url: 'https://github.com/AbinashIIITB/', display: 'github.com/AbinashIIITB' },
  { icon: <LinkedInIcon />, label: 'LinkedIn',     url: 'https://linkedin.com/in/abinash-iiitb', display: 'linkedin.com/in/abinash-iiitb' },
  { icon: <MailIcon />,     label: 'Email',        url: 'mailto:abinashiiitb@gmail.com', display: 'abinashiiitb@gmail.com' },
  { icon: <TwitterXIcon />, label: 'Twitter / X',  url: '#', display: '@abinashmohanty' },
  { icon: <ResumeIcon />,   label: 'Resume / CV',  url: '#', display: 'Download PDF →' },
];

/* ─── ContactRow — light mode ────────────────────────────── */

function ContactRow({ link }: { link: ContactLink }) {
  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover="hovered"
      className="group relative flex cursor-pointer items-center justify-between no-underline"
      style={{
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        transition: 'background 150ms ease',
        minHeight: '44px',
        padding: '8px 0',
      }}
    >
      {/* Hover accent bar */}
      <motion.div
        variants={{
          hovered: { scaleY: 1, opacity: 1 },
        }}
        initial={{ scaleY: 0, opacity: 0 }}
        className="absolute left-0 top-0 bottom-0 origin-center"
        style={{
          width: '2px',
          background: '#007AFF',
          borderRadius: '1px',
        }}
      />

      {/* Hover background */}
      <motion.div
        variants={{
          hovered: { opacity: 1 },
        }}
        initial={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 rounded-md"
        style={{ background: 'rgba(0, 122, 255, 0.04)' }}
      />

      {/* Left: icon + label */}
      <div className="relative z-10 flex items-center gap-3 pl-3">
        <span style={{ color: 'rgba(0, 0, 0, 0.45)' }}>{link.icon}</span>
        <span style={{ fontSize: '14px', color: 'rgba(0, 0, 0, 0.8)', fontWeight: 500 }}>{link.label}</span>
      </div>

      {/* Right: display url + chevron — hide URL text on very small screens */}
      <div className="relative z-10 flex items-center gap-2 pr-2">
        <span
          className="hidden sm:inline"
          style={{
            fontSize: '12px',
            color: 'rgba(0, 0, 0, 0.4)',
            fontFamily: 'var(--font-mono, monospace)',
          }}
        >
          {link.display}
        </span>
        <span style={{ fontSize: '13px', color: 'rgba(0, 0, 0, 0.3)' }}>›</span>
      </div>
    </motion.a>
  );
}

/* ─── Contact ────────────────────────────────────────────── */

export default function Contact() {
  return (
    <div id="contact">
      {/* Terminal header — light mode */}
      <div className="mb-5 flex items-center gap-1" style={{ fontFamily: 'var(--font-mono, monospace)' }}>
        <span style={{ fontSize: '13px', color: '#007AFF', fontWeight: 500 }}>
          $ cat contact.txt
        </span>
        <span
          className="inline-block"
          style={{
            width: '7px',
            height: '15px',
            background: '#007AFF',
            marginLeft: '2px',
            animation: 'blink-cursor 1s infinite step-end',
          }}
        />
      </div>

      {/* Link rows */}
      <div>
        {LINKS.map((link) => (
          <ContactRow key={link.label} link={link} />
        ))}
      </div>

      {/* Footer */}
      <p
        className="mt-6 text-center"
        style={{
          fontSize: '13px',
          fontStyle: 'italic',
          color: 'rgba(0, 0, 0, 0.45)',
        }}
      >
        Open to interesting problems. Currently{' '}
        <span style={{ color: '#007AFF' }}>[ available ]</span>.
      </p>
    </div>
  );
}
