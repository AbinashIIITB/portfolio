'use client';

import React, { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Types ──────────────────────────────────────────────── */

export interface WallpaperOption {
  id: string;
  name: string;
  css: string;
}

interface ControlCenterProps {
  isOpen: boolean;
  onClose: () => void;
  brightness: number; // 0.4 to 1
  onBrightnessChange: (v: number) => void;
  volume: number; // 0 to 100
  onVolumeChange: (v: number) => void;
  wallpaperId: string;
  wallpapers: WallpaperOption[];
  onWallpaperChange: (id: string) => void;
}

/* ─── Constants ──────────────────────────────────────────── */

const FONT_STACK = '-apple-system, BlinkMacSystemFont, system-ui, sans-serif';

const panelSpring = {
  type: 'spring',
  stiffness: 460,
  damping: 34,
  mass: 0.9,
} as const;

const CARD_STYLE: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.55)',
  borderRadius: '14px',
  border: '0.5px solid rgba(0, 0, 0, 0.08)',
  boxShadow: '0 1px 4px rgba(0, 0, 0, 0.06)',
  padding: '10px',
};

const CARD_LABEL_STYLE: React.CSSProperties = {
  fontSize: '12px',
  fontWeight: 600,
  color: 'rgba(0, 0, 0, 0.85)',
  lineHeight: 1.25,
};

const SUBLABEL_STYLE: React.CSSProperties = {
  fontSize: '10.5px',
  fontWeight: 400,
  color: 'rgba(0, 0, 0, 0.45)',
  lineHeight: 1.25,
};

/* ─── SVG Glyphs (all use currentColor, no <defs>) ───────── */

function WifiGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.5 7.4a7.6 7.6 0 0 1 11 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M5 10a4.4 4.4 0 0 1 6 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="8" cy="12.4" r="1.3" fill="currentColor" />
    </svg>
  );
}

function BluetoothGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.8 4.7 11.1 11.2 8 13.6 V2.4 L11.1 4.8 4.8 11.3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AirDropGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {/* Radar arcs opening at the bottom */}
      <path
        d="M4.4 12 A5.6 5.6 0 1 1 11.6 12"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M6 10.7 A3 3 0 1 1 10 10.7"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8.2" r="1.3" fill="currentColor" />
    </svg>
  );
}

function MoonGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13.1 9.6 A5.6 5.6 0 1 1 6.4 2.9 A4.5 4.5 0 0 0 13.1 9.6 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SunGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="2.6" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 8 + 4.4 * Math.cos(rad);
        const y1 = 8 + 4.4 * Math.sin(rad);
        const x2 = 8 + 6.4 * Math.cos(rad);
        const y2 = 8 + 6.4 * Math.sin(rad);
        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

function SpeakerGlyph() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2.8 6.2 H5.2 L8.4 3.5 V12.5 L5.2 9.8 H2.8 Z"
        fill="currentColor"
        strokeLinejoin="round"
      />
      <path
        d="M10.4 5.6 a3.4 3.4 0 0 1 0 4.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M12.2 4 a6 6 0 0 1 0 8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

function NoteGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6.2 12V4.2l5.2-1.1v7.4"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4.7" cy="12" r="1.5" fill="white" />
      <circle cx="9.9" cy="10.5" r="1.5" fill="white" />
    </svg>
  );
}

function PlayGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.8 3.2 L13 8 L4.8 12.8 Z" fill="currentColor" strokeLinejoin="round" />
    </svg>
  );
}

function PauseGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="4" y="3.2" width="2.6" height="9.6" rx="0.8" fill="currentColor" />
      <rect x="9.4" y="3.2" width="2.6" height="9.6" rx="0.8" fill="currentColor" />
    </svg>
  );
}

/* ─── Toggle row (icon circle + label + sublabel) ────────── */

interface ToggleRowProps {
  on: boolean;
  onToggle: () => void;
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  onBackground?: string;
}

function ToggleRow({
  on,
  onToggle,
  icon,
  label,
  sublabel,
  onBackground = '#007AFF',
}: ToggleRowProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={on}
        aria-label={label}
        className="cursor-pointer"
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          padding: 0,
          background: on ? onBackground : 'rgba(120, 120, 128, 0.2)',
          color: on ? '#FFFFFF' : 'rgba(0, 0, 0, 0.65)',
          transition: 'background 0.15s ease, color 0.15s ease',
        }}
      >
        {icon}
      </button>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          gap: '1px',
        }}
      >
        <span
          style={{
            ...CARD_LABEL_STYLE,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {label}
        </span>
        <span
          style={{
            ...SUBLABEL_STYLE,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {sublabel}
        </span>
      </div>
    </div>
  );
}

/* ─── macOS-thick pointer-driven slider ──────────────────── */

interface MacSliderProps {
  fraction: number; // 0 to 1
  onFraction: (t: number) => void;
  icon: React.ReactNode;
  ariaLabel: string;
}

function MacSlider({ fraction, onFraction, icon, ariaLabel }: MacSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const clamped = Math.min(1, Math.max(0, fraction));
  const pct = clamped * 100;

  const setFromClientX = useCallback(
    (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const t = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      onFraction(t);
    },
    [onFraction],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      draggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
    },
    [setFromClientX],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;
      setFromClientX(e.clientX);
    },
    [setFromClientX],
  );

  const handlePointerEnd = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      let next: number | null = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = clamped + 0.05;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = clamped - 0.05;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = 1;
      if (next !== null) {
        e.preventDefault();
        onFraction(Math.min(1, Math.max(0, next)));
      }
    },
    [clamped, onFraction],
  );

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onKeyDown={handleKeyDown}
      className="cursor-pointer"
      style={{
        position: 'relative',
        height: '22px',
        borderRadius: '9999px',
        background: 'rgba(120, 120, 128, 0.16)',
        overflow: 'hidden',
        touchAction: 'none',
        outlineColor: '#007AFF',
      }}
    >
      {/* Filled portion — no transition so dragging feels live */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: `${pct}%`,
          background: '#FFFFFF',
          border: '0.5px solid rgba(0, 0, 0, 0.12)',
          borderRadius: '9999px',
        }}
      />
      {/* Icon inside the track, always above the fill */}
      <span
        style={{
          position: 'absolute',
          left: '5px',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          alignItems: 'center',
          zIndex: 2,
          pointerEvents: 'none',
          color: 'rgba(0, 0, 0, 0.62)',
        }}
      >
        {icon}
      </span>
    </div>
  );
}

/* ─── ControlCenter (main export) ────────────────────────── */

export default function ControlCenter({
  isOpen,
  onClose,
  brightness,
  onBrightnessChange,
  volume,
  onVolumeChange,
  wallpaperId,
  wallpapers,
  onWallpaperChange,
}: ControlCenterProps): React.JSX.Element {
  const [wifiOn, setWifiOn] = useState(true);
  const [bluetoothOn, setBluetoothOn] = useState(true);
  const [airdropOn, setAirdropOn] = useState(true);
  const [focusOn, setFocusOn] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // brightness 0.4–1  ->  0–1 fraction
  const brightnessFraction = (brightness - 0.4) / 0.6;
  const handleBrightnessFraction = useCallback(
    (t: number) => onBrightnessChange(0.4 + t * 0.6),
    [onBrightnessChange],
  );

  const volumeFraction = volume / 100;
  const handleVolumeFraction = useCallback(
    (t: number) => onVolumeChange(Math.round(t * 100)),
    [onVolumeChange],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Transparent click-catcher */}
          <div
            key="cc-catcher"
            className="fixed inset-0 z-[94]"
            style={{ background: 'transparent' }}
            onMouseDown={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="cc-panel"
            role="dialog"
            aria-label="Control Center"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={panelSpring}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
            }}
            className="fixed z-[95] select-none"
            style={{
              top: '32px',
              right: '8px',
              width: '330px',
              maxWidth: 'calc(100vw - 16px)',
              transformOrigin: 'top right',
              background: 'rgba(246, 246, 246, 0.72)',
              backdropFilter: 'blur(50px) saturate(200%)',
              WebkitBackdropFilter: 'blur(50px) saturate(200%)',
              border: '0.5px solid rgba(0, 0, 0, 0.12)',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2), 0 2px 8px rgba(0, 0, 0, 0.08)',
              borderRadius: '16px',
              padding: '10px',
              fontFamily: FONT_STACK,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '8px',
              }}
            >
              {/* 1 — Connectivity (span 2, three stacked rows) */}
              <div
                style={{
                  ...CARD_STYLE,
                  gridColumn: 'span 2',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <ToggleRow
                  on={wifiOn}
                  onToggle={() => setWifiOn((v) => !v)}
                  icon={<WifiGlyph />}
                  label="Wi-Fi"
                  sublabel={wifiOn ? "Abinash's Studio" : 'Off'}
                />
                <ToggleRow
                  on={bluetoothOn}
                  onToggle={() => setBluetoothOn((v) => !v)}
                  icon={<BluetoothGlyph />}
                  label="Bluetooth"
                  sublabel={bluetoothOn ? 'On' : 'Off'}
                />
                <ToggleRow
                  on={airdropOn}
                  onToggle={() => setAirdropOn((v) => !v)}
                  icon={<AirDropGlyph />}
                  label="AirDrop"
                  sublabel={airdropOn ? 'Contacts Only' : 'Off'}
                />
              </div>

              {/* 2 — Focus (span 2) */}
              <div
                style={{
                  ...CARD_STYLE,
                  gridColumn: 'span 2',
                  display: 'flex',
                  alignItems: 'flex-start',
                }}
              >
                <ToggleRow
                  on={focusOn}
                  onToggle={() => setFocusOn((v) => !v)}
                  icon={<MoonGlyph />}
                  label="Focus"
                  sublabel={focusOn ? 'On' : 'Do Not Disturb'}
                  onBackground="linear-gradient(135deg, #7D7AFF, #5E5CE6)"
                />
              </div>

              {/* 3 — Now Playing (span 4) */}
              <div
                style={{
                  ...CARD_STYLE,
                  gridColumn: 'span 4',
                  height: '52px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '8px 10px',
                }}
              >
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    flexShrink: 0,
                    borderRadius: '6px',
                    background: 'linear-gradient(135deg, #4FACFE, #0076E4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.15)',
                  }}
                  aria-hidden="true"
                >
                  <NoteGlyph />
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    minWidth: 0,
                    flex: 1,
                    gap: '1px',
                  }}
                >
                  <span
                    style={{
                      ...CARD_LABEL_STYLE,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    Lo-Fi Coding Beats
                  </span>
                  <span
                    style={{
                      ...SUBLABEL_STYLE,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    Abinash Beats
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPlaying((v) => !v)}
                  aria-pressed={isPlaying}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="cursor-pointer"
                  style={{
                    width: '28px',
                    height: '28px',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none',
                    padding: 0,
                    borderRadius: '50%',
                    background: 'transparent',
                    color: 'rgba(0, 0, 0, 0.9)',
                  }}
                >
                  {isPlaying ? <PauseGlyph /> : <PlayGlyph />}
                </button>
              </div>

              {/* 4 — Display (span 4) */}
              <div style={{ ...CARD_STYLE, gridColumn: 'span 4' }}>
                <div style={{ ...CARD_LABEL_STYLE, marginBottom: '7px' }}>Display</div>
                <MacSlider
                  fraction={brightnessFraction}
                  onFraction={handleBrightnessFraction}
                  icon={<SunGlyph />}
                  ariaLabel="Display brightness"
                />
              </div>

              {/* 5 — Sound (span 4) */}
              <div style={{ ...CARD_STYLE, gridColumn: 'span 4' }}>
                <div style={{ ...CARD_LABEL_STYLE, marginBottom: '7px' }}>Sound</div>
                <MacSlider
                  fraction={volumeFraction}
                  onFraction={handleVolumeFraction}
                  icon={<SpeakerGlyph />}
                  ariaLabel="Sound volume"
                />
              </div>

              {/* 6 — Wallpaper (span 4) */}
              <div style={{ ...CARD_STYLE, gridColumn: 'span 4' }}>
                <div style={{ ...CARD_LABEL_STYLE, marginBottom: '7px' }}>Wallpaper</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {wallpapers.map((w) => {
                    const selected = w.id === wallpaperId;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        title={w.name}
                        aria-label={`Wallpaper: ${w.name}`}
                        aria-pressed={selected}
                        onClick={() => onWallpaperChange(w.id)}
                        className="cursor-pointer"
                        style={{
                          width: '34px',
                          height: '24px',
                          flexShrink: 0,
                          borderRadius: '6px',
                          border: '0.5px solid rgba(0, 0, 0, 0.15)',
                          padding: 0,
                          background: w.css,
                          boxShadow: selected
                            ? '0 0 0 2px #007AFF, 0 1px 3px rgba(0, 0, 0, 0.15)'
                            : '0 1px 2px rgba(0, 0, 0, 0.08)',
                          transform: selected ? 'scale(1.08)' : 'scale(1)',
                          transition: 'box-shadow 0.15s ease, transform 0.15s ease',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
