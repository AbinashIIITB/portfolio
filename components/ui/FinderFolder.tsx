'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

type FolderVariant = 'blue' | 'purple' | 'orange' | 'green' | 'gray';

interface FinderFolderProps {
  label: string;
  sublabel?: string;
  variant: FolderVariant;
  size?: number;
  isOpen?: boolean;
  onClick?: () => void;
}

const GRADIENTS: Record<
  FolderVariant,
  {
    backStart: string;
    backEnd: string;
    frontStart: string;
    frontMid: string;
    frontEnd: string;
    shadow: string;
  }
> = {
  blue: {
    backStart: '#56B2FA',
    backEnd: '#318DE0',
    frontStart: '#63C1FF',
    frontMid: '#4BAEFF',
    frontEnd: '#1F84E2',
    shadow: 'rgba(31, 132, 226, 0.4)',
  },
  purple: {
    backStart: '#C095FC',
    backEnd: '#935FE2',
    frontStart: '#CA9FFF',
    frontMid: '#A06BF2',
    frontEnd: '#7A40D8',
    shadow: 'rgba(122, 64, 216, 0.4)',
  },
  orange: {
    backStart: '#FFB85C',
    backEnd: '#E58300',
    frontStart: '#FFC275',
    frontMid: '#FA9A22',
    frontEnd: '#D66B00',
    shadow: 'rgba(214, 107, 0, 0.4)',
  },
  green: {
    backStart: '#78E085',
    backEnd: '#3CA34A',
    frontStart: '#88EC95',
    frontMid: '#4FBE5E',
    frontEnd: '#289234',
    shadow: 'rgba(40, 146, 52, 0.4)',
  },
  gray: {
    backStart: '#C1D1D9',
    backEnd: '#8FA3AF',
    frontStart: '#CBDDE7',
    frontMid: '#9CB2BF',
    frontEnd: '#728896',
    shadow: 'rgba(114, 136, 150, 0.4)',
  },
};

/* ─── FinderFolder ───────────────────────────────────────── */

export default function FinderFolder({
  label,
  sublabel,
  variant,
  size = 68,
  isOpen = false,
  onClick,
}: FinderFolderProps) {
  const [pressed, setPressed] = useState(false);
  const gradient = GRADIENTS[variant];

  const svgW = size;
  const svgH = size * 0.82;

  const handleClick = () => {
    setPressed(true);
    setTimeout(() => setPressed(false), 200);
    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      className="flex cursor-pointer flex-col items-center border-none bg-transparent p-0 outline-none"
      aria-label={`Open ${label}`}
    >
      {/* SVG wrapper with hover + press physics */}
      <motion.div
        whileHover={{
          scale: 1.08,
          y: -4,
          filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.18))',
        }}
        animate={pressed ? { scale: 0.94 } : { scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        style={{ transformOrigin: 'center bottom' }}
      >
        <svg
          width={svgW}
          height={svgH}
          viewBox="0 0 74 58"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            {/* Soft folder outer shadow filter */}
            <filter id={`folder-shadow-${variant}`} x="-20%" y="-20%" width="140%" height="145%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.22" />
              <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor={gradient.shadow} floodOpacity="0.15" />
            </filter>

            {/* Front flap shadow filter */}
            <filter id={`front-shadow-${variant}`} x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.16" />
            </filter>

            {/* Back flap linear gradient */}
            <linearGradient id={`backGrad-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={gradient.backStart} />
              <stop offset="100%" stopColor={gradient.backEnd} />
            </linearGradient>

            {/* Front flap linear gradient */}
            <linearGradient id={`frontGrad-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={gradient.frontStart} />
              <stop offset="40%" stopColor={gradient.frontMid} />
              <stop offset="100%" stopColor={gradient.frontEnd} />
            </linearGradient>
          </defs>

          {/* Combined Folder Component Group with Drop Shadow */}
          <g filter={`url(#folder-shadow-${variant})`}>
            {/* 1. Back flap path with slope tab */}
            <path
              d="M 3,51 L 3,8 C 3,5 5,3 8,3 L 26,3 C 29,3 32,5 34,7 L 39,12 C 40,13 42,14 44,14 L 66,14 C 69,14 71,16 71,19 L 71,51 C 71,54 69,56 66,56 L 8,56 C 5,56 3,54 3,51 Z"
              fill={`url(#backGrad-${variant})`}
            />

            {/* Back flap internal subtle lighting border */}
            <path
              d="M 8,3.5 L 25.8,3.5 C 28.5,3.5 31.2,5.3 33.2,7.3 L 38.3,12.4 C 39.5,13.6 41.5,14.5 44,14.5 L 66,14.5"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="0.8"
              fill="none"
            />

            {/* 2. Peeking stacks of white papers inside */}
            {/* Tilted sheet */}
            <rect
              x="8"
              y="11"
              width="58"
              height="36"
              rx="2.5"
              fill="#FFFFFF"
              transform="rotate(-1.5 8 11)"
              opacity="0.95"
            />
            {/* Straight sheet */}
            <rect
              x="9"
              y="12"
              width="56"
              height="34"
              rx="2"
              fill="#FFFFFF"
              opacity="0.88"
            />

            {/* 3. Front flap container with custom shadow layer */}
            <path
              d="M 2,21 C 2,18 4,16 7,16 L 67,16 C 70,16 72,18 72,21 L 72,52 C 72,55 70,57 67,57 L 7,57 C 4,57 2,55 2,52 Z"
              fill={`url(#frontGrad-${variant})`}
              filter={`url(#front-shadow-${variant})`}
            />

            {/* Highlight line on top lip of front flap */}
            <path
              d="M 7,16.8 L 67,16.8"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="0.8"
            />

            {/* Subtle inside shade below top lip */}
            <path
              d="M 3,21 L 71,21"
              stroke="rgba(0,0,0,0.06)"
              strokeWidth="1"
            />
          </g>

          {/* Active Folder Open Indicator */}
          {isOpen && (
            <circle cx="37" cy="38" r="3.5" fill="#FFFFFF" opacity="0.8" />
          )}
        </svg>
      </motion.div>

      {/* Label — dark text for light desktop */}
      <span
        className="mt-1.5 select-none truncate text-center"
        style={{
          maxWidth: `${size + 12}px`,
          fontSize: '11px',
          fontWeight: 500,
          fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
          color: 'rgba(0, 0, 0, 0.78)',
          lineHeight: 1.3,
          textShadow: '0 0.5px 1px rgba(255,255,255,0.6)',
        }}
      >
        {label}
      </span>

      {/* Sublabel */}
      {sublabel && (
        <span
          className="select-none text-center"
          style={{
            fontSize: '9px',
            color: 'rgba(0, 0, 0, 0.45)',
            lineHeight: 1.2,
          }}
        >
          {sublabel}
        </span>
      )}
    </button>
  );
}
