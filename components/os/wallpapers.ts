/* ─── Wallpaper definitions (pure data, safe on server & client) ─── */

export interface Wallpaper {
  id: string;
  name: string;
  css: string;
}

export const DEFAULT_WALLPAPER_ID = 'sequoia';

export const WALLPAPERS: Wallpaper[] = [
  {
    id: 'sequoia',
    name: 'Sequoia Light',
    css: 'linear-gradient(160deg, #c8c6c3 0%, #d6d4d1 25%, #c9c7c4 50%, #d2d0cd 75%, #cbc9c6 100%)',
  },
  {
    id: 'sonoma',
    name: 'Sonoma Horizon',
    css: 'linear-gradient(180deg, #7EB6E8 0%, #A8D4E8 42%, #D9E8D8 72%, #E8DCC8 100%)',
  },
  {
    id: 'ventura',
    name: 'Ventura Sunset',
    css: 'linear-gradient(135deg, #F5A623 0%, #F16A85 35%, #C33C8E 68%, #7A2E8E 100%)',
  },
  {
    id: 'monterey',
    name: 'Monterey Swirl',
    css: 'radial-gradient(120% 90% at 78% 22%, rgba(138,79,200,0.55) 0%, rgba(63,160,216,0.25) 45%, rgba(18,104,158,0) 75%), linear-gradient(120deg, #1B2A6B 0%, #4A3A9E 28%, #8A4FC8 52%, #3FA0D8 76%, #12689E 100%)',
  },
  {
    id: 'graphite',
    name: 'Graphite Dark',
    css: 'linear-gradient(160deg, #46464c 0%, #2a2a30 55%, #1c1c22 100%)',
  },
];
