'use client';

import { useId } from 'react';

/* ────────────────────────────────────────────────────────────────────
   AppIcons — pixel-faithful macOS Big Sur / Sequoia app icon set.

   Every icon (except TrashIcon) sits on the standard macOS squircle:
   viewBox "0 0 120 120" with a base rect of rx = SQUIRCLE_RX (27).
   No outer drop-shadows are baked in — the dock supplies those.

   All <defs> ids (gradients / clipPaths) are namespaced per-instance
   via React's useId() so multiple mounted copies never collide.
   ──────────────────────────────────────────────────────────────────── */

export const SQUIRCLE_RX = 27;

interface IconProps {
  size?: number;
}

const APPLE_FONT = '-apple-system, BlinkMacSystemFont, system-ui, sans-serif';

/* ─── Shared helpers ─────────────────────────────────────── */

/** Per-instance id factory. useId() output is sanitised so the ids are
 *  always safe inside `url(#…)` fill/clip references. */
function useSvgIds(prefix: string): (name: string) => string {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9_-]/g, '');
  return (name: string) => `${prefix}-${uid}-${name}`;
}

/** Round to 2 decimals — keeps generated path/line data compact and
 *  deterministic between server and client renders. */
const r2 = (n: number): number => Math.round(n * 100) / 100;

/* ════════════════════════════════════════════════════════════════════
   1. FinderIcon — the classic two-tone smiling face
   ════════════════════════════════════════════════════════════════════ */

/** S-curved divider between the light (left) and blue (right) halves,
 *  running slightly right of centre from top edge to bottom edge. */
const FINDER_DIVIDER = 'M 67 0 C 60 22 74 44 66 66 C 60 82 63 102 68 120';

export function FinderIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('finder');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={id('clip')}>
          <rect width={120} height={120} rx={SQUIRCLE_RX} />
        </clipPath>
        {/* Left half: white → pale blue */}
        <linearGradient id={id('left')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7FBFF" />
          <stop offset="100%" stopColor="#C8DCF1" />
        </linearGradient>
        {/* Right half: Finder blue */}
        <linearGradient id={id('right')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4EA6F5" />
          <stop offset="100%" stopColor="#1D7BE0" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${id('clip')})`}>
        {/* Base — light half fills the whole squircle */}
        <rect width={120} height={120} fill={`url(#${id('left')})`} />

        {/* Blue right half, bounded by the wavy divider */}
        <path
          d={`${FINDER_DIVIDER} L 120 120 L 120 0 Z`}
          fill={`url(#${id('right')})`}
        />

        {/* Subtle edge shading where the two halves meet */}
        <path
          d={FINDER_DIVIDER}
          stroke="rgba(0,0,0,0.08)"
          strokeWidth={1}
          fill="none"
        />

        {/* Eyes — tall dark-navy vertical ellipses */}
        <ellipse cx={40} cy={52} rx={4.5} ry={9} fill="#26425C" />
        <ellipse cx={82} cy={52} rx={4.5} ry={9} fill="#26425C" />

        {/* Wide smiling mouth crossing both halves */}
        <path
          d="M 24 74 C 36 87 84 87 96 74"
          stroke="#26425C"
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   2. LaunchpadIcon — frosted grid of colourful mini apps
   ════════════════════════════════════════════════════════════════════ */

const LAUNCHPAD_COLORS = [
  '#FF3B30', '#FF9500', '#FFCC00',
  '#34C759', '#5AC8FA', '#007AFF',
  '#AF52DE', '#FF2D55', '#8E8E93',
] as const;

const LP_CELL = 17;
const LP_GAP = 7;
const LP_START = (120 - (3 * LP_CELL + 2 * LP_GAP)) / 2; // 27.5 — grid centred

export function LaunchpadIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('launchpad');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3E3E8" />
          <stop offset="100%" stopColor="#C2C2CA" />
        </linearGradient>
        {/* Faint white top highlight shared by every mini square */}
        <linearGradient id={id('hl')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.55} />
          <stop offset="48%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Frosted translucent squircle */}
      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} opacity={0.92} />

      {/* 3×3 grid of mini app squares */}
      {LAUNCHPAD_COLORS.map((color, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = LP_START + col * (LP_CELL + LP_GAP);
        const y = LP_START + row * (LP_CELL + LP_GAP);
        return (
          <g key={color + i}>
            <rect x={x} y={y} width={LP_CELL} height={LP_CELL} rx={5} fill={color} />
            <rect x={x} y={y} width={LP_CELL} height={LP_CELL} rx={5} fill={`url(#${id('hl')})`} />
          </g>
        );
      })}
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   3. SafariIcon — compass dial with tick ring and NE/SW needle
   ════════════════════════════════════════════════════════════════════ */

interface CompassTick {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  major: boolean;
}

function buildCompassTicks(cx: number, cy: number): CompassTick[] {
  const ticks: CompassTick[] = [];
  const OUTER = 42.5;
  for (let i = 0; i < 72; i++) {
    const major = i % 5 === 0;
    const inner = major ? 35 : 39.5;
    const a = (i * 5 * Math.PI) / 180;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    ticks.push({
      x1: r2(cx + OUTER * cos),
      y1: r2(cy + OUTER * sin),
      x2: r2(cx + inner * cos),
      y2: r2(cy + inner * sin),
      major,
    });
  }
  return ticks;
}

const SAFARI_TICKS = buildCompassTicks(60, 60);

export function SafariIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('safari');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAFBFD" />
          <stop offset="100%" stopColor="#E9EDF3" />
        </linearGradient>
        <linearGradient id={id('dial')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1FBAF5" />
          <stop offset="100%" stopColor="#0F6FDE" />
        </linearGradient>
        {/* Red needle half — light red at centre, deeper red at the tip */}
        <linearGradient
          id={id('needle')}
          gradientUnits="userSpaceOnUse"
          x1="0" y1="0" x2="33" y2="0"
        >
          <stop offset="0%" stopColor="#FF5150" />
          <stop offset="100%" stopColor="#E03131" />
        </linearGradient>
      </defs>

      {/* Near-white squircle */}
      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />

      {/* Blue compass dial */}
      <circle cx={60} cy={60} r={44} fill={`url(#${id('dial')})`} />

      {/* Tick ring — 72 ticks, every 5th long and fully opaque */}
      {SAFARI_TICKS.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke="#FFFFFF"
          strokeWidth={t.major ? 1.6 : 1}
          opacity={t.major ? 0.95 : 0.5}
          strokeLinecap="round"
        />
      ))}

      {/* Needle along the NE–SW diagonal (x-axis rotated to point NE) */}
      <g transform="translate(60 60) rotate(-45)">
        {/* NE half — red, tapering to a point */}
        <polygon points="0,-5.5 33,0 0,5.5" fill={`url(#${id('needle')})`} />
        {/* SW half — white */}
        <polygon points="0,-5.5 -33,0 0,5.5" fill="#FFFFFF" />
        {/* Centre dot */}
        <circle cx={0} cy={0} r={2.5} fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   4. MessagesIcon — green squircle with white speech bubble + tail
   ════════════════════════════════════════════════════════════════════ */

/** Bubble (76×56, r≈26, centred on (60,56)) merged with a curved tail
 *  flowing from the bottom-left down to a point near (30,96) — one path. */
const MESSAGES_BUBBLE =
  'M 48 28 ' +
  'H 72 ' +
  'A 26 26 0 0 1 98 54 ' +
  'L 98 58 ' +
  'A 26 26 0 0 1 72 84 ' +
  'L 50 84 ' +
  // Tail: outer edge sweeps down-left to the tip…
  'C 43 84 36 89.5 30 96 ' +
  // …then a concave return curve climbs back to the bubble's left side.
  'C 31.5 90 29.5 84 26 77.5 ' +
  'C 23.5 72.5 22 65.5 22 58 ' +
  'L 22 54 ' +
  'A 26 26 0 0 1 48 28 ' +
  'Z';

export function MessagesIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('messages');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5DF877" />
          <stop offset="100%" stopColor="#0DBC2C" />
        </linearGradient>
      </defs>

      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />
      <path d={MESSAGES_BUBBLE} fill="#FFFFFF" />
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   5. MailIcon — blue squircle with white envelope and fold lines
   ════════════════════════════════════════════════════════════════════ */

export function MailIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('mail');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4FB0F8" />
          <stop offset="100%" stopColor="#1D77EF" />
        </linearGradient>
        <clipPath id={id('env')}>
          <rect x={20} y={32} width={80} height={56} rx={7} />
        </clipPath>
      </defs>

      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />

      {/* Envelope body */}
      <rect x={20} y={32} width={80} height={56} rx={7} fill="#FFFFFF" />

      {/* Fold creases, clipped so nothing bleeds past the rounded corners */}
      <g
        clipPath={`url(#${id('env')})`}
        stroke="#D7DCE3"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Top flap V */}
        <path d="M 22 34 L 60 66 L 98 34" />
        {/* Bottom corner diagonals */}
        <path d="M 24 86 L 48 62" />
        <path d="M 96 86 L 72 62" />
      </g>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   6. PhotosIcon — 8-petal pinwheel on white
   ════════════════════════════════════════════════════════════════════ */

/** Clockwise from 12 o'clock. SVG rotate() is clockwise in screen space,
 *  so petal i simply rotates i × 45° around the centre. */
const PHOTOS_PETALS = [
  '#FFCC00', '#FF9500', '#FF3B30', '#FF2D55',
  '#AF52DE', '#007AFF', '#5AC8FA', '#34C759',
] as const;

export function PhotosIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('photos');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDFDFF" />
          <stop offset="100%" stopColor="#F2F2F5" />
        </linearGradient>
      </defs>

      {/* White squircle with a barely-there grey edge gradient */}
      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />
      <rect
        x={0.5} y={0.5} width={119} height={119} rx={26.5}
        fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth={1}
      />

      {/* Petals: ellipse rx 10.5 / ry 21, centre offset 21px from (60,60),
          rotated in 45° steps. Translucency creates the overlap blend. */}
      {PHOTOS_PETALS.map((color, i) => (
        <ellipse
          key={color}
          cx={60}
          cy={39}
          rx={10.5}
          ry={21}
          fill={color}
          opacity={0.82}
          transform={`rotate(${i * 45} 60 60)`}
        />
      ))}
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   7. MusicIcon — Apple Music gradient with white beamed eighth-note
   ════════════════════════════════════════════════════════════════════ */

export function MusicIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('music');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FB5C74" />
          <stop offset="100%" stopColor="#FA233B" />
        </linearGradient>
      </defs>

      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />

      {/* Beamed eighth-note, drawn as one white group. The right side sits
          slightly higher than the left for the characteristic slant. */}
      <g fill="#FFFFFF">
        {/* Note heads — tilted ellipses */}
        <ellipse cx={42} cy={84} rx={8} ry={6} transform="rotate(-20 42 84)" />
        <ellipse cx={78} cy={78} rx={8} ry={6} transform="rotate(-20 78 78)" />
        {/* Stems (width 5), rising from the right side of each head */}
        <rect x={44.5} y={31} width={5} height={54} rx={1} />
        <rect x={80.5} y={27} width={5} height={52} rx={1} />
        {/* Slanted beam — thick parallelogram joining the stem tops */}
        <polygon points="44.5,30 85.5,26 85.5,36 44.5,40" />
      </g>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   8. MapsIcon — pale-green map with coastline, freeway and pin
   ════════════════════════════════════════════════════════════════════ */

export function MapsIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('maps');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={id('clip')}>
          <rect width={120} height={120} rx={SQUIRCLE_RX} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${id('clip')})`}>
        {/* Land */}
        <rect width={120} height={120} fill="#D8EDC8" />

        {/* Park patches */}
        <ellipse cx={29} cy={27} rx={16} ry={11} fill="#B4DF98" transform="rotate(-12 29 27)" />
        <ellipse cx={63} cy={17} rx={11} ry={7.5} fill="#B4DF98" transform="rotate(8 63 17)" />
        <ellipse cx={45} cy={39} rx={8.5} ry={6} fill="#B4DF98" transform="rotate(-18 45 39)" />

        {/* Water — wavy coastline over the right ~30% */}
        <path
          d="M 88 -2 C 79 20 95 36 86 54 C 78 71 93 92 85 122 L 122 122 L 122 -2 Z"
          fill="#9BD5F2"
        />

        {/* Freeway — cream diagonal sweeping bottom-left → top-right */}
        <path
          d="M -6 112 C 30 100 44 74 62 54 C 78 36 96 24 126 12"
          stroke="#FFFFFF"
          strokeWidth={12}
          strokeLinecap="round"
          fill="none"
        />

        {/* Yellow road crossing the freeway, left-middle → bottom-right */}
        <path
          d="M -6 62 C 24 66 48 78 68 92 C 82 102 96 110 126 116"
          stroke="#F7CE46"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
        />

        {/* Blue location dot with white ring, upper-right on the land */}
        <circle cx={74} cy={28} r={10} fill="#FFFFFF" />
        <circle cx={74} cy={28} r={7} fill="#2E7CF6" />
      </g>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   9. NotesIcon — yellow header band, perforation dots, ruled lines
   ════════════════════════════════════════════════════════════════════ */

const NOTES_PERFORATIONS: number[] = Array.from(
  { length: 12 },
  (_, i) => r2(14 + (i * 92) / 11), // evenly spaced 14 → 106
);

export function NotesIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('notes');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={id('clip')}>
          <rect width={120} height={120} rx={SQUIRCLE_RX} />
        </clipPath>
        <linearGradient id={id('band')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7C845" />
          <stop offset="100%" stopColor="#F5B914" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${id('clip')})`}>
        {/* Paper */}
        <rect width={120} height={120} fill="#FDFDFD" />

        {/* Yellow top band (top corners rounded via the squircle clip) */}
        <rect width={120} height={30} fill={`url(#${id('band')})`} />

        {/* Perforation dots along the band's bottom edge */}
        {NOTES_PERFORATIONS.map((cx) => (
          <circle key={cx} cx={cx} cy={26} r={1.6} fill="#FDFDFD" />
        ))}

        {/* Ruled note lines — last one shorter */}
        <rect x={20} y={48} width={80} height={4} rx={2} fill="#D4D4DA" />
        <rect x={20} y={64} width={80} height={4} rx={2} fill="#D4D4DA" />
        <rect x={20} y={80} width={80} height={4} rx={2} fill="#D4D4DA" />
        <rect x={20} y={96} width={52} height={4} rx={2} fill="#D4D4DA" />
      </g>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   10. CalendarIcon — red month, big thin day number
   ════════════════════════════════════════════════════════════════════ */

export function CalendarIcon({
  size = 64,
  day = 1,
  month = 'AUG',
}: {
  size?: number;
  day?: number;
  month?: string;
}) {
  const id = useSvgIds('calendar');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F6F6F8" />
        </linearGradient>
      </defs>

      {/* White squircle */}
      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />

      {/* Month */}
      <text
        x={60}
        y={30}
        textAnchor="middle"
        fill="#FF3B30"
        fontSize={16}
        fontWeight={600}
        letterSpacing={2}
        fontFamily={APPLE_FONT}
      >
        {month.toUpperCase()}
      </text>

      {/* Day */}
      <text
        x={60}
        y={87}
        textAnchor="middle"
        fill="#3A3A3C"
        fontSize={58}
        fontWeight={300}
        fontFamily={APPLE_FONT}
      >
        {day}
      </text>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   11. TerminalIcon — dark squircle with white prompt glyph
   ════════════════════════════════════════════════════════════════════ */

export function TerminalIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('terminal');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A4A4E" />
          <stop offset="100%" stopColor="#1C1C1F" />
        </linearGradient>
      </defs>

      {/* Dark glass squircle */}
      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />

      {/* 1px inner highlight along the top edge */}
      <rect
        x={1.5}
        y={1.5}
        width={117}
        height={117}
        rx={25.5}
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth={1}
      />

      {/* Prompt chevron '>' */}
      <path
        d="M 24 34 L 40 46 L 24 58"
        stroke="#FFFFFF"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Underscore bar */}
      <rect x={46} y={52} width={20} height={7} rx={2} fill="#FFFFFF" />
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   12. SettingsIcon — System Settings silver gear
   ════════════════════════════════════════════════════════════════════ */

const GEAR_TOOTH_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

export function SettingsIcon({ size = 64 }: IconProps) {
  const id = useSvgIds('settings');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        {/* Radial-ish grey background: light centre → darker edges */}
        <radialGradient id={id('bg')} cx="50%" cy="42%" r="78%">
          <stop offset="0%" stopColor="#97979E" />
          <stop offset="100%" stopColor="#5B5B62" />
        </radialGradient>
        {/* Metallic gear gradient shared by teeth + body
            (userSpaceOnUse so all pieces read from one vertical ramp) */}
        <linearGradient
          id={id('metal')}
          gradientUnits="userSpaceOnUse"
          x1="60" y1="17" x2="60" y2="94"
        >
          <stop offset="0%" stopColor="#F2F2F5" />
          <stop offset="100%" stopColor="#9C9CA6" />
        </linearGradient>
        {/* Centre hole */}
        <linearGradient id={id('hole')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#54545A" />
          <stop offset="100%" stopColor="#3A3A40" />
        </linearGradient>
      </defs>

      <rect width={120} height={120} rx={SQUIRCLE_RX} fill={`url(#${id('bg')})`} />

      {/* Gear teeth — rounded rects rotated in 45° steps at radius 36 */}
      {GEAR_TOOTH_ANGLES.map((angle) => (
        <rect
          key={angle}
          x={52}
          y={17}
          width={16}
          height={14}
          rx={5}
          fill={`url(#${id('metal')})`}
          transform={`rotate(${angle} 60 60)`}
        />
      ))}

      {/* Gear body */}
      <circle cx={60} cy={60} r={34} fill={`url(#${id('metal')})`} />

      {/* Subtle top-edge highlight arc on the gear body */}
      <path
        d="M 38.8 38.8 A 30 30 0 0 1 81.2 38.8"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
      />

      {/* Darker inner ring */}
      <circle cx={60} cy={60} r={20} fill="#6E6E76" />

      {/* Centre hole */}
      <circle cx={60} cy={60} r={11} fill={`url(#${id('hole')})`} />
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════
   13. TrashIcon — translucent metallic mesh bin (no squircle)
   ════════════════════════════════════════════════════════════════════ */

/* Body trapezoid geometry: top edge 72 wide at y=30 (x 24…96),
   bottom edge 58 wide at y=108 (x 31…89), bottom corners rounded. */
const TRASH_TOP_Y = 30;
const TRASH_BOTTOM_Y = 108;
const TRASH_TOP_L = 24;
const TRASH_TOP_W = 72;
const TRASH_BOTTOM_L = 31;
const TRASH_BOTTOM_W = 58;

const TRASH_BODY =
  'M 24 30 ' +
  'L 30.3 100 ' +
  'Q 31 108 39 108 ' +
  'L 81 108 ' +
  'Q 89 108 89.7 100 ' +
  'L 96 30 ' +
  'Z';

interface TrashRidge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** 7 vertical ridge lines, evenly spaced and following the body taper. */
function buildTrashRidges(): TrashRidge[] {
  const ridges: TrashRidge[] = [];
  const y1 = 39;
  const y2 = 103;
  const t1 = (y1 - TRASH_TOP_Y) / (TRASH_BOTTOM_Y - TRASH_TOP_Y);
  const t2 = (y2 - TRASH_TOP_Y) / (TRASH_BOTTOM_Y - TRASH_TOP_Y);
  for (let i = 1; i <= 7; i++) {
    const f = i / 8;
    const xTop = TRASH_TOP_L + f * TRASH_TOP_W;       // ridge x at the rim
    const xBottom = TRASH_BOTTOM_L + f * TRASH_BOTTOM_W; // ridge x at the base
    ridges.push({
      x1: r2(xTop + (xBottom - xTop) * t1),
      y1,
      x2: r2(xTop + (xBottom - xTop) * t2),
      y2,
    });
  }
  return ridges;
}

const TRASH_RIDGES = buildTrashRidges();

/** Crumpled paper ball peeking above the rim (used when `full`). */
function PaperBall({
  cx,
  cy,
  r,
  creases,
}: {
  cx: number;
  cy: number;
  r: number;
  creases: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#D9DBE0" strokeWidth={1} />
      <path
        d={creases}
        stroke="#D9DBE0"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

export function TrashIcon({
  size = 64,
  full = false,
}: {
  size?: number;
  full?: boolean;
}) {
  const id = useSvgIds('trash');

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id('body')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EBECF0" />
          <stop offset="100%" stopColor="#B7BAC4" />
        </linearGradient>
        <linearGradient id={id('rim')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4F5F8" />
          <stop offset="100%" stopColor="#C6C9D2" />
        </linearGradient>
      </defs>

      {/* Crumpled paper peeking above the rim (behind it) */}
      {full && (
        <g>
          <PaperBall
            cx={46}
            cy={21}
            r={10}
            creases="M 41 17 L 46 21 L 43 27 M 48 14 L 51 20 L 47 23"
          />
          <PaperBall
            cx={62}
            cy={17}
            r={8}
            creases="M 58 14 L 62 17 L 59 22 M 64 12 L 66 18"
          />
          <PaperBall
            cx={76}
            cy={22}
            r={9}
            creases="M 72 18 L 76 22 L 73 27 M 78 16 L 81 22 L 77 25"
          />
        </g>
      )}

      {/* Bin body — translucent metallic trapezoid */}
      <path d={TRASH_BODY} fill={`url(#${id('body')})`} fillOpacity={0.92} />

      {/* Vertical mesh ridges: a light line with a dark offset for depth */}
      {TRASH_RIDGES.map((ridge, i) => (
        <g key={i}>
          <line
            x1={r2(ridge.x1 + 2.2)}
            y1={ridge.y1}
            x2={r2(ridge.x2 + 2.2)}
            y2={ridge.y2}
            stroke="rgba(0,0,0,0.07)"
            strokeWidth={1}
          />
          <line
            x1={ridge.x1}
            y1={ridge.y1}
            x2={ridge.x2}
            y2={ridge.y2}
            stroke="rgba(255,255,255,0.75)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Rim sitting on top */}
      <rect x={20} y={24} width={80} height={12} rx={6} fill={`url(#${id('rim')})`} />

      {/* Inner shadow line just under the rim */}
      <ellipse cx={60} cy={38} rx={33} ry={2.2} fill="rgba(0,0,0,0.08)" />
    </svg>
  );
}
