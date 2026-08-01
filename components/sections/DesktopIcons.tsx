'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FinderFolder from '@/components/ui/FinderFolder';
import MacWindow from '@/components/ui/MacWindow';
import CalendarWidget from '@/components/ui/CalendarWidget';
import WeatherWidget from '@/components/ui/WeatherWidget';
import About from '@/components/sections/About';
import Stack from '@/components/sections/Stack';
import Contact from '@/components/sections/Contact';
import { stack, projects, writings, otherWorks } from '@/data/index';

/* ─── Types ──────────────────────────────────────────────── */

type Section = 'projects' | 'writing' | 'works' | 'about' | 'stack' | 'contact' | 'music' | 'photos' | 'messages' | 'maps' | 'finder' | 'trash' | null;
type OpenSection = Exclude<Section, null>;

/* ─── useIsMobile hook ───────────────────────────────────── */

function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 639px)');
    setMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);
  return mobile;
}

/* ─── Placeholder card — light mode ──────────────────────── */

function PlaceholderCard({
  type,
  accentColor,
}: {
  type: 'project' | 'writing' | 'work';
  accentColor: string;
}) {
  const labels: Record<string, { tag1: string; tag2: string }> = {
    project: { tag1: 'React', tag2: 'TypeScript' },
    writing: { tag1: 'DevOps', tag2: '5 min read' },
    work:    { tag1: 'OSS', tag2: '2024' },
  };
  const { tag1, tag2 } = labels[type];

  return (
    <div
      className="relative overflow-hidden rounded-xl"
      style={{
        background: '#f8f8f8',
        border: '1px solid rgba(0, 0, 0, 0.08)',
        padding: '20px',
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute left-0 right-0 top-0"
        style={{ height: '2px', background: accentColor }}
      />

      {/* Title skeleton */}
      <div
        className="rounded"
        style={{
          width: '70%',
          height: '14px',
          background: 'rgba(0, 0, 0, 0.08)',
          marginBottom: '12px',
        }}
      />

      {/* Description skeleton */}
      <div
        className="rounded"
        style={{
          width: '100%',
          height: '10px',
          background: 'rgba(0, 0, 0, 0.05)',
          marginBottom: '6px',
        }}
      />
      <div
        className="rounded"
        style={{
          width: '85%',
          height: '10px',
          background: 'rgba(0, 0, 0, 0.05)',
          marginBottom: '16px',
        }}
      />

      {/* Tags + link */}
      <div className="flex items-center gap-2">
        <span
          className="rounded-full px-2 py-0.5"
          style={{
            fontSize: '10px',
            background: 'rgba(0, 0, 0, 0.05)',
            color: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          {tag1}
        </span>
        <span
          className="rounded-full px-2 py-0.5"
          style={{
            fontSize: '10px',
            background: 'rgba(0, 0, 0, 0.05)',
            color: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          {tag2}
        </span>
        <span
          className="ml-auto"
          style={{ fontSize: '11px', color: 'rgba(0, 0, 0, 0.3)' }}
        >
          →
        </span>
      </div>
    </div>
  );
}

/* ─── Section content renderers — light mode ─────────────── */

function ProjectsContent() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <div
          key={p.id}
          className="relative overflow-hidden rounded-xl"
          style={{
            background: '#f8f8f8',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            padding: '20px',
          }}
        >
          <div
            className="absolute left-0 right-0 top-0"
            style={{ height: '2px', background: p.accentColor }}
          />
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'rgba(0,0,0,0.85)', marginBottom: '6px' }}>
            {p.title}
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(0,0,0,0.55)', lineHeight: 1.5, marginBottom: '12px' }}>
            {p.description}
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2 py-0.5"
                style={{ fontSize: '10px', background: 'rgba(0,0,0,0.05)', color: 'rgba(0,0,0,0.5)' }}
              >
                {tag}
              </span>
            ))}
            <span
              className="rounded-full px-2 py-0.5 ml-auto"
              style={{
                fontSize: '10px',
                background: p.status === 'live' ? '#E8F5E9' : p.status === 'wip' ? '#FFF3E0' : '#F5F5F5',
                color: p.status === 'live' ? '#2E7D32' : p.status === 'wip' ? '#E65100' : '#757575',
                fontWeight: 500,
              }}
            >
              {p.status === 'live' ? '● Live' : p.status === 'wip' ? '◐ WIP' : '○ Archived'}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function WritingContent() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {writings.map((w) => (
        <div
          key={w.id}
          className="relative overflow-hidden rounded-xl"
          style={{
            background: '#f8f8f8',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            padding: '20px',
          }}
        >
          <div
            className="absolute left-0 right-0 top-0"
            style={{ height: '2px', background: '#9575CD' }}
          />
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'rgba(0,0,0,0.85)', marginBottom: '6px' }}>
            {w.title}
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(0,0,0,0.55)', lineHeight: 1.5, marginBottom: '12px' }}>
            {w.excerpt}
          </p>
          <div className="flex items-center gap-2">
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: '10px', background: 'rgba(0,0,0,0.05)', color: 'rgba(0,0,0,0.5)' }}>
              {w.readingTime}
            </span>
            {w.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-full px-2 py-0.5" style={{ fontSize: '10px', background: 'rgba(0,0,0,0.05)', color: 'rgba(0,0,0,0.5)' }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function WorksContent() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {otherWorks.map((w) => (
        <div
          key={w.id}
          className="relative overflow-hidden rounded-xl"
          style={{
            background: '#f8f8f8',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            padding: '20px',
          }}
        >
          <div
            className="absolute left-0 right-0 top-0"
            style={{ height: '2px', background: '#FF9800' }}
          />
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'rgba(0,0,0,0.85)', marginBottom: '6px' }}>
            {w.title}
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(0,0,0,0.55)', lineHeight: 1.5, marginBottom: '12px' }}>
            {w.description}
          </p>
          <div className="flex items-center gap-2">
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: '10px', background: 'rgba(0,0,0,0.05)', color: 'rgba(0,0,0,0.5)' }}>
              {w.category}
            </span>
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: '10px', background: 'rgba(0,0,0,0.05)', color: 'rgba(0,0,0,0.5)' }}>
              {w.year}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Section configuration ──────────────────────────────── */

interface FolderEntry {
  section: Exclude<Section, null>;
  label: string;
  sublabel: string;
  variant: 'blue' | 'purple' | 'orange' | 'green' | 'gray';
  windowTitle: string;
  content: React.ReactNode;
}

const FOLDERS: FolderEntry[] = [
  {
    section: 'about',
    label: 'About',
    sublabel: 'README.md',
    variant: 'green',
    windowTitle: 'About — Abinash Mohanty',
    content: <About />,
  },
  {
    section: 'projects',
    label: 'Projects',
    sublabel: `${projects.length} items`,
    variant: 'blue',
    windowTitle: 'Projects',
    content: <ProjectsContent />,
  },
  {
    section: 'writing',
    label: 'Writing',
    sublabel: `${writings.length} items`,
    variant: 'purple',
    windowTitle: 'Writing',
    content: <WritingContent />,
  },
  {
    section: 'works',
    label: 'Other Works',
    sublabel: `${otherWorks.length} items`,
    variant: 'orange',
    windowTitle: 'Other Works',
    content: <WorksContent />,
  },
  {
    section: 'stack',
    label: 'Stack & Skills',
    sublabel: `${stack.length} items`,
    variant: 'gray',
    windowTitle: 'Stack & Skills',
    content: <Stack />,
  },
  {
    section: 'contact',
    label: 'Contact',
    sublabel: 'mail',
    variant: 'blue',
    windowTitle: 'Contact',
    content: <Contact />,
  },
];

/* ─── Apple Music Clone ──────────────────────────────────── */

interface Track {
  title: string;
  artist: string;
  duration: string;
  durationSec: number;
  cover: string;
}

const TRACKS: Track[] = [
  { title: 'Lo-Fi Coding Beats', artist: 'Abinash Beats', duration: '3:15', durationSec: 195, cover: 'linear-gradient(135deg, #4FACFE, #0076E4)' },
  { title: 'Synthwave Compiler Sessions', artist: 'Vite Core', duration: '4:42', durationSec: 282, cover: 'linear-gradient(135deg, #FF9500, #FF5E3A)' },
  { title: 'GRPO Adversarial Vibes', artist: 'Scalable Oversight', duration: '2:58', durationSec: 178, cover: 'linear-gradient(135deg, #30D158, #1B8E2A)' },
  { title: 'Sandboxed CPU Cap Mix', artist: 'Docker Exec', duration: '3:50', durationSec: 230, cover: 'linear-gradient(135deg, #BF5AF2, #AF52DE)' },
];

function MusicContent() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30); 
  const [volume, setVolume] = useState(75);
  const isMobile = useIsMobile();

  const track = TRACKS[activeTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setActiveTrackIndex((p) => (p + 1) % TRACKS.length);
            return 0;
          }
          return prev + 0.5; 
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => {
    setActiveTrackIndex((p) => (p + 1) % TRACKS.length);
    setProgress(0);
  };
  const handlePrev = () => {
    setActiveTrackIndex((p) => (p - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const progressMinutes = Math.floor(((progress / 100) * track.durationSec) / 60);
  const progressSeconds = Math.floor(((progress / 100) * track.durationSec) % 60);
  const timeElapsed = `${progressMinutes}:${String(progressSeconds).padStart(2, '0')}`;

  return (
    <div className="flex h-full flex-col font-sans select-none bg-white p-4" style={{ color: '#1d1d1f' }}>
      <div className={`flex flex-1 ${isMobile ? 'flex-col' : ''} gap-6 p-2 items-center`}>
        {/* Album Artwork Column */}
        <div className={`flex flex-col items-center justify-center gap-4 ${isMobile ? 'w-full' : 'w-48'}`}>
          <motion.div
            className={`${isMobile ? 'w-28 h-28' : 'w-36 h-36'} rounded-2xl flex items-center justify-center relative overflow-hidden`}
            style={{
              background: track.cover,
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            }}
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={isPlaying ? { repeat: Infinity, duration: 15, ease: 'linear' } : { duration: 0.5 }}
          >
            {/* Center vinyl cutout hole to look premium */}
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-black/10">
              <div className="w-2.5 h-2.5 rounded-full bg-black/70" />
            </div>
          </motion.div>
          <div className="text-center w-full">
            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#1d1d1f', margin: '0 0 2px' }}>{track.title}</h4>
            <p style={{ fontSize: '11px', color: '#86868b', margin: 0 }}>{track.artist}</p>
          </div>
        </div>

        {/* Controls Column */}
        <div className="flex-1 flex flex-col justify-center gap-5">
          {/* Visualizer and Time Progress */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] text-gray-500">
              <span>{timeElapsed}</span>
              {/* Audio Visualizer Waves */}
              <div className="flex items-end gap-0.5 h-5 px-3">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-[#E4003A] rounded-t"
                    animate={{
                      height: isPlaying
                        ? [4, 18, 6, 20, 8, 14, 4][(i + activeTrackIndex) % 7]
                        : 4
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6 + i * 0.1,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
              <span>{track.duration}</span>
            </div>
            
            {/* Progress Bar (Clickable) */}
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                setProgress((clickX / rect.width) * 100);
              }}
              className="h-1.5 w-full rounded-full cursor-pointer relative bg-black/10 overflow-hidden"
            >
              <div className="h-full bg-[#E4003A] rounded-full" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Media Buttons */}
          <div className="flex items-center justify-center gap-6">
            <button onClick={handlePrev} className="p-2 cursor-pointer border-none bg-transparent hover:bg-black/5 rounded-full transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6L18 6v12z"/>
              </svg>
            </button>
            <button
              onClick={handlePlayPause}
              className="w-11 h-11 flex items-center justify-center cursor-pointer border-none bg-[#E4003A] text-white rounded-full shadow-md hover:scale-105 active:scale-95 transition-transform"
            >
              {isPlaying ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ marginLeft: '2px' }}>
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>
            <button onClick={handleNext} className="p-2 cursor-pointer border-none bg-transparent hover:bg-black/5 rounded-full transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6zm9-12v12h2V6z"/>
              </svg>
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 px-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" opacity="0.6">
              <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
            </svg>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="flex-1 accent-[#E4003A] cursor-pointer h-1 rounded-lg bg-black/10"
            />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.6">
              <path d="M3 9v6h4l5 5V4L9 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Playlist Section */}
      <div className="border-t border-black/10 mt-2 p-1">
        <h5 style={{ fontSize: '11px', fontWeight: 600, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '4px 0 8px 4px' }}>
          Play Queue
        </h5>
        <div className="flex flex-col gap-1 max-h-[140px] overflow-y-auto pr-1">
          {TRACKS.map((t, idx) => {
            const isActive = idx === activeTrackIndex;
            return (
              <div
                key={idx}
                onClick={() => {
                  setActiveTrackIndex(idx);
                  setProgress(0);
                  setIsPlaying(true);
                }}
                className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors duration-150 ${
                  isActive ? 'bg-[#E4003A]/10 text-[#E4003A]' : 'hover:bg-black/5 text-[#1d1d1f]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ background: t.cover }} />
                  <div className="text-left">
                    <span style={{ fontSize: '12px', fontWeight: 500 }}>{t.title}</span>
                    <span style={{ fontSize: '10px', display: 'block', opacity: 0.7 }}>{t.artist}</span>
                  </div>
                </div>
                <span style={{ fontSize: '11px', opacity: 0.7 }}>{t.duration}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Photos masonry gallery with Zoom Modal overlay ────────── */

interface PhotoItem {
  id: string;
  title: string;
  sub: string;
  gradient: string;
}

const PHOTOS: PhotoItem[] = [
  { id: 'p1', title: 'Workspace Sequoia', sub: 'Vite + Next.js Compiler Setup', gradient: 'linear-gradient(135deg, #5AC8FA, #50E3C2)' },
  { id: 'p2', title: 'GRPO Oversight Model', sub: 'Unsloth LoRA Gym Adversary', gradient: 'linear-gradient(135deg, #AF52DE, #FF2D55)' },
  { id: 'p3', title: 'Competitive Coding', sub: 'LeetCode 1700+ Rating Session', gradient: 'linear-gradient(135deg, #FF9500, #FFCC00)' },
  { id: 'p4', title: 'SST Bangalore Hackathon', sub: 'Selected Finalist Presentation', gradient: 'linear-gradient(135deg, #007AFF, #00C6FF)' },
  { id: 'p5', title: 'Docker Sandboxed Engine', sub: 'Submission Execution Tester', gradient: 'linear-gradient(135deg, #4CD964, #5AD8A6)' },
  { id: 'p6', title: 'AkashTalks.in SEO Launch', sub: '100k+ Active Route Indexing', gradient: 'linear-gradient(135deg, #FF5E3A, #FF2A68)' },
];

function PhotosContent() {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  return (
    <div className="h-full flex flex-col font-sans select-none relative bg-white p-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 overflow-y-auto max-h-[440px] p-1">
        {PHOTOS.map((ph) => (
          <motion.div
            key={ph.id}
            onClick={() => setSelectedPhoto(ph)}
            whileHover={{ scale: 1.03, y: -2 }}
            className="rounded-xl overflow-hidden cursor-pointer relative group flex flex-col"
            style={{
              height: '130px',
              border: '1px solid rgba(0,0,0,0.08)',
              background: '#f8f8f8',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            }}
          >
            {/* Visual gradient background */}
            <div className="flex-1 w-full" style={{ background: ph.gradient }} />
            
            {/* Hover card label */}
            <div
              className="p-2 flex flex-col text-left"
              style={{
                background: '#ffffff',
                borderTop: '0.5px solid rgba(0,0,0,0.08)',
              }}
            >
              <span style={{ fontSize: '11px', fontWeight: 600, color: '#1d1d1f' }}>{ph.title}</span>
              <span style={{ fontSize: '9px', color: '#86868b' }}>{ph.sub}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Zoom Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-md rounded-b-lg"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-[460px] rounded-2xl overflow-hidden shadow-2xl flex flex-col bg-white"
              style={{ border: '0.5px solid rgba(255,255,255,0.2)' }}
            >
              {/* Photo top header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#ececec] border-b border-black/10">
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#1d1d1f' }}>{selectedPhoto.title}</span>
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="cursor-pointer border-none w-5 h-5 flex items-center justify-center rounded-full bg-black/10 hover:bg-black/20 text-[10px] font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Photo Large Image Gradient */}
              <div className="h-48 w-full" style={{ background: selectedPhoto.gradient }} />
              
              {/* Photo detailed description footer */}
              <div className="p-4 flex flex-col gap-1 text-left bg-white">
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#1d1d1f' }}>{selectedPhoto.title}</span>
                <span style={{ fontSize: '11px', color: '#86868b' }}>{selectedPhoto.sub}</span>
                <p style={{ fontSize: '11px', color: '#515154', lineHeight: 1.5, margin: '8px 0 0' }}>
                  A high-fidelity project artifact capture representing premium structural implementation metrics within Abinash's personal developer ecosystem. Fully optimized for production systems.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── iMessage Simulation recruiter bot ────────────────────── */

interface ChatMessage {
  sender: 'recruiter' | 'abinash';
  text: string;
  time: string;
}

const PRESETS: Record<string, string> = {
  'Tell me about your sandboxed code execution engine.': 
    'Sure! CodeLab sandboxes untrusted code execution using strict Docker container constraints (memory capped at 128MB, CPU shares at 0.5) to prevent infinite loops, system resource abuse, or fork bombs. We process runs asynchronously through a robust BullMQ + Redis job queue.',
  'What is Panacea Oversight?': 
    'Panacea is an asymmetric multi-agent simulation model designed to train LLM audit agents. It utilizes GRPO (Group Relative Policy Optimization) with Unsloth LoRA PEFT to systematically flag hospital billing fraud and extract canonical evidence citations under high stochastic uncertainty.',
  'Are you open to relocation or remote roles?': 
    'Yes, absolutely! I am currently based in Bhubaneswar, Odisha, India, and am highly flexible. I am eager to relocate to top tech hubs (Bengaluru, NCR, global) or work in high-intensity hybrid/remote structures!',
};

function MessagesContent() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'abinash',
      text: "Hi there! Welcome to my macOS Portfolio. I'm Abinash, a Full Stack & DevOps developer. Feel free to click any of the quick-action questions below to chat with my AI recruiter bot!",
      time: '07:55 AM',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const isMobile = useIsMobile();

  const handleAskQuestion = (question: string) => {
    if (isTyping) return;

    setMessages((prev) => [...prev, { sender: 'recruiter', text: question, time: 'Now' }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const answer = PRESETS[question] || "That's an excellent question! Feel free to mail me at mohantyabinash.cs@gmail.com and let's hop on a call to discuss!";
      setMessages((prev) => [...prev, { sender: 'abinash', text: answer, time: 'Now' }]);
    }, 1200);
  };

  return (
    <div className="h-full flex font-sans select-none bg-white" style={{ minHeight: '380px' }}>
      {/* Messages Left Sidebar — hide on mobile */}
      {!isMobile && (
        <div className="w-48 border-r border-black/10 flex flex-col bg-[#F6F6F6] pr-1">
          <div className="p-3">
            <input
              type="text"
              placeholder="Search"
              readOnly
              className="w-full bg-[#EDEDED] text-[11px] border-none rounded-md px-2 py-1.5 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 p-3 bg-white border-y border-black/5 cursor-default relative">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-inner relative flex-shrink-0">
              AM
              <div className="absolute right-0 bottom-0 w-2 h-2 bg-green-500 rounded-full border border-white" />
            </div>
            <div className="flex flex-col flex-1 min-w-0 text-left">
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#1d1d1f' }}>Abinash Mohanty</span>
              <span style={{ fontSize: '10px', color: '#86868b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {messages[messages.length - 1]?.text || 'Active conversation'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Messages Chat Area */}
      <div className="flex-1 flex flex-col bg-white p-4 justify-between">
        <div className="w-full flex flex-col">
          {/* Chat Header */}
          <div className="border-b border-black/10 pb-2 mb-3 text-center">
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#1d1d1f' }}>To: Abinash Mohanty</span>
            <span style={{ fontSize: '9px', color: '#86868b', display: 'block' }}>iMessage • Active Now</span>
          </div>

          {/* Chat History Panel */}
          <div className="flex flex-col gap-2.5 pr-1 mb-2 overflow-y-auto max-h-[220px]">
            {messages.map((msg, index) => {
              const isAbinash = msg.sender === 'abinash';
              return (
                <div
                  key={index}
                  className={`flex flex-col max-w-[85%] ${isAbinash ? 'self-start' : 'self-end'}`}
                >
                  <div
                    className={`rounded-2xl px-3 py-1.5 text-xs leading-relaxed text-left ${
                      isAbinash
                        ? 'bg-[#E9E9EB] text-black rounded-tl-sm'
                        : 'bg-[#007AFF] text-white rounded-tr-sm'
                    }`}
                    style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
                  >
                    {msg.text}
                  </div>
                  <span
                    style={{
                      fontSize: '8px',
                      color: '#86868b',
                      marginTop: '2px',
                      alignSelf: isAbinash ? 'flex-start' : 'flex-end',
                    }}
                  >
                    {msg.time}
                  </span>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="self-start flex flex-col max-w-[80%]">
                <div className="bg-[#E9E9EB] text-black rounded-2xl rounded-tl-sm px-4 py-2 flex items-center gap-1.5 h-7">
                  <motion.span className="w-1.5 h-1.5 bg-gray-500 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                  <motion.span className="w-1.5 h-1.5 bg-gray-500 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                  <motion.span className="w-1.5 h-1.5 bg-gray-500 rounded-full" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input & Recruiter Presets */}
        <div className="border-t border-black/10 pt-2 flex flex-col gap-2 bg-white">
          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-1">
            {Object.keys(PRESETS).map((q) => {
              const alreadyAsked = messages.some((m) => m.text === q);
              if (alreadyAsked) return null;
              return (
                <button
                  key={q}
                  onClick={() => handleAskQuestion(q)}
                  disabled={isTyping}
                  className="bg-black/5 hover:bg-black/10 active:bg-black/15 text-[10px] text-[#007AFF] px-2 py-1 rounded-full cursor-pointer transition-all border-none font-medium text-left"
                >
                  {q}
                </button>
              );
            })}
          </div>

          {/* Input field wrapper */}
          <div className="flex items-center gap-2 bg-[#F2F2F7] rounded-full px-3 py-1.5 border border-black/5">
            <input
              type="text"
              placeholder="Select conversation presets above..."
              readOnly
              className="flex-1 bg-transparent border-none focus:outline-none text-[11px] text-[#1d1d1f]"
            />
            <button className="bg-black/10 rounded-full p-1 cursor-default border-none flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 19V5M5 12l7-7 7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Apple Maps Simulator ────────────────────────────────── */

function MapsContent() {
  const [zoomLevel, setZoomLevel] = useState(2); 
  const isMobile = useIsMobile();

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.5, 4));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.5, 1));

  return (
    <div className="h-full flex font-sans select-none relative bg-[#E4E3E0]" style={{ minHeight: '400px' }}>
      {/* Background Vector Map Canvas */}
      <div className="flex-1 overflow-hidden relative flex items-center justify-center rounded-lg">
        <motion.div
          animate={{ scale: zoomLevel }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ width: '100%', height: '100%' }}
        >
          <svg width="100%" height="100%" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.6">
            <path d="M-100 200 H900" stroke="#FFFFFF" strokeWidth="36" />
            <path d="M-100 200 H900" stroke="#FFE9A6" strokeWidth="20" />
            
            <path d="M300 -100 V700" stroke="#FFFFFF" strokeWidth="28" />
            <path d="M300 -100 V700" stroke="#FFE9A6" strokeWidth="16" />

            <path d="M-100 450 Q400 300 900 450" stroke="#FFFFFF" strokeWidth="24" />
            <path d="M-100 450 Q400 300 900 450" stroke="#FFE9A6" strokeWidth="12" />

            <path d="M100 0 V600" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M500 0 V600" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M0 100 H800" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M0 350 H800" stroke="#FFFFFF" strokeWidth="6" />
          </svg>

          <div className="absolute w-64 h-64 rounded-full border border-blue-500/20 bg-blue-500/5 flex items-center justify-center">
            <span style={{ fontSize: '9px', color: 'rgba(0,0,0,0.3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '-30px' }}>
              Bhubaneswar
            </span>
          </div>

          {/* Custom Pulsing Pin */}
          <div className="absolute flex flex-col items-center justify-center z-10">
            <motion.div
              animate={{ scale: [1, 2.5], opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
              className="absolute w-10 h-10 rounded-full bg-blue-500/30"
            />
            <div className="w-3.5 h-3.5 rounded-full bg-blue-500 border border-white shadow-md relative z-10 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-white animate-pulse" />
            </div>
            <div
              className="mt-2.5 px-2.5 py-1 bg-black/80 text-white rounded-lg flex flex-col items-center shadow-lg whitespace-nowrap"
              style={{ border: '0.5px solid rgba(255,255,255,0.25)', transform: 'translateY(-2px)' }}
            >
              <span style={{ fontSize: '9px', fontWeight: 700 }}>Abinash Mohanty</span>
              <span style={{ fontSize: '7px', opacity: 0.8 }}>Home Location</span>
            </div>
          </div>
        </motion.div>

        {/* Floating Zoom Controls Card */}
        <div className="absolute right-4 bottom-4 z-20 flex flex-col gap-1 shadow-lg rounded-xl overflow-hidden bg-white border border-black/10">
          <button
            onClick={handleZoomIn}
            className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 active:bg-gray-200 cursor-pointer border-none text-base font-bold text-gray-700"
          >
            +
          </button>
          <div className="h-[0.5px] bg-black/10" />
          <button
            onClick={handleZoomOut}
            className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 active:bg-gray-200 cursor-pointer border-none text-base font-bold text-gray-700"
          >
            -
          </button>
        </div>

        {/* Compass Widget */}
        <div className="absolute right-4 top-4 z-20 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center border border-black/5">
          <svg width="16" height="16" viewBox="0 0 32 32" fill="none" className="rotate-45">
            <polygon points="16,4 20,16 16,18" fill="#FF3B30" />
            <polygon points="16,28 12,16 16,18" fill="#8E8E93" />
          </svg>
        </div>

        {/* Floating Details Card — hide on mobile */}
        {!isMobile && (
          <div
            className="absolute left-4 top-4 bottom-4 w-52 z-20 rounded-2xl flex flex-col p-3 shadow-xl overflow-y-auto text-left"
            style={{
              background: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '0.5px solid rgba(255,255,255,0.6)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
              color: '#1d1d1f',
            }}
          >
          <div className="flex flex-col gap-3">
            <div>
              <h3 style={{ fontSize: '12px', fontWeight: 700, margin: '0 0 2px' }}>Bhubaneswar, India</h3>
              <span style={{ fontSize: '9px', color: '#86868b', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Odisha State Capital
              </span>
            </div>

            <div className="h-[0.5px] bg-black/10" />

            <div className="flex flex-col gap-2">
              <div>
                <span className="text-gray-500" style={{ fontSize: '8px', display: 'block' }}>COORDINATES</span>
                <span style={{ fontSize: '10px', fontWeight: 500 }}>20.2961° N, 85.8245° E</span>
              </div>
              <div>
                <span className="text-gray-500" style={{ fontSize: '8px', display: 'block' }}>LOCAL WEATHER</span>
                <span style={{ fontSize: '10px', fontWeight: 500 }}>32°C, Partly Cloudy</span>
              </div>
              <div>
                <span className="text-gray-500" style={{ fontSize: '8px', display: 'block' }}>AIRPORT TRANSIT</span>
                <span style={{ fontSize: '10px', fontWeight: 500 }}>BBI Airport</span>
              </div>
              <div>
                <span className="text-gray-500" style={{ fontSize: '8px', display: 'block' }}>NEARBY CAMPUS</span>
                <span style={{ fontSize: '10px', fontWeight: 500 }}>IIIT Bhubaneswar</span>
              </div>
            </div>

            <div className="h-[0.5px] bg-black/10" />

            <div className="flex gap-2">
              <button className="flex-1 bg-[#007AFF] hover:bg-[#0062CC] text-white text-[10px] py-1 rounded-lg border-none cursor-pointer font-medium text-center">
                Directions
              </button>
              <button className="flex-1 bg-black/5 hover:bg-black/10 text-[10px] py-1 rounded-lg border-none cursor-pointer font-medium text-center text-[#007AFF]">
                Share
              </button>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

/* ─── Stagger animation variants ─────────────────────────── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const iconVariants = {
  hidden: { scale: 0, opacity: 0, y: 24 },
  visible: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 22 },
  },
};

/* ─── FinderContent ──────────────────────────────────────── */

function FinderContent({ onOpenFolder }: { onOpenFolder: (section: Section) => void }) {
  const isMobile = useIsMobile();
  const foldersList = [
    { section: 'about', label: 'About', variant: 'green', sublabel: 'README.md' },
    { section: 'projects', label: 'Projects', variant: 'blue', sublabel: `${projects.length} items` },
    { section: 'writing', label: 'Writing', variant: 'purple', sublabel: `${writings.length} items` },
    { section: 'works', label: 'Other Works', variant: 'orange', sublabel: `${otherWorks.length} items` },
    { section: 'stack', label: 'Stack & Skills', variant: 'gray', sublabel: `${stack.length} items` },
    { section: 'contact', label: 'Contact', variant: 'blue', sublabel: 'mail' },
  ] as const;

  return (
    <div className="flex h-full w-full bg-white select-none overflow-hidden" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* Finder Sidebar — hide on mobile */}
      {!isMobile && (
        <div className="w-[170px] h-full bg-[#F3F3F3]/90 border-r border-[#D9D9D9] p-3 flex flex-col gap-4 text-[12px] text-[#4A4A4A] flex-shrink-0">
        <div>
          <div className="text-[10px] font-bold text-[#8A8A8F] tracking-wider px-2 mb-1.5 uppercase">Favorites</div>
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-black/[0.06] text-[#007AFF] font-semibold cursor-pointer">
              <span className="text-[13px] opacity-90">🏠</span> Desktop
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-black/5 cursor-pointer">
              <span className="text-[13px] opacity-80">💻</span> Macintosh HD
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-black/5 cursor-pointer">
              <span className="text-[13px] opacity-80">📁</span> Applications
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-black/5 cursor-pointer">
              <span className="text-[13px] opacity-80">⬇️</span> Downloads
            </div>
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-black/5 cursor-pointer">
              <span className="text-[13px] opacity-80">📄</span> Documents
            </div>
          </div>
        </div>

        <div>
          <div className="text-[10px] font-bold text-[#8A8A8F] tracking-wider px-2 mb-1.5 uppercase">Tags</div>
          <div className="flex flex-col gap-2 px-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium cursor-pointer text-[#333]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#34C759] shadow-sm"></span> Work
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium cursor-pointer text-[#333]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#007AFF] shadow-sm"></span> Tech Stack
            </div>
            <div className="flex items-center gap-2 text-[11px] font-medium cursor-pointer text-[#333]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#AF52DE] shadow-sm"></span> Personal
            </div>
          </div>
        </div>
        </div>
      )}

      {/* Finder Main Content */}
      <div className="flex-1 h-full bg-white flex flex-col">
        {/* Finder Toolbar */}
        <div className="h-[44px] border-b border-[#E6E6E6] flex items-center justify-between px-4 bg-[#F6F6F6] flex-shrink-0">
          <div className="flex items-center gap-4">
            {/* Back/Forward buttons */}
            <div className="flex gap-1">
              <button className="w-6 h-5 flex items-center justify-center rounded bg-black/[0.02] text-black/25 hover:bg-black/[0.05] cursor-pointer border-none text-[9px] outline-none">◀</button>
              <button className="w-6 h-5 flex items-center justify-center rounded bg-black/[0.02] text-black/25 hover:bg-black/[0.05] cursor-pointer border-none text-[9px] outline-none">▶</button>
            </div>
            {/* Path indicator */}
            <span className="text-[11.5px] font-medium text-black/65 flex items-center gap-1.5">
              <span>Macintosh HD</span> <span className="text-black/25 text-[8px]">▶</span> <span>Desktop</span>
            </span>
          </div>

          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-[140px] bg-[#E5E5E5]/80 hover:bg-[#E0E0E0] focus:bg-white text-[11px] px-2.5 py-1 rounded-md border-none focus:outline-none focus:ring-[1px] focus:ring-[#007AFF] transition-all duration-150"
            />
          </div>
        </div>

        {/* Folders Grid */}
        <div className="flex-1 p-5 overflow-y-auto bg-white">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-6 justify-items-center">
            {foldersList.map((f) => (
              <div
                key={f.section}
                className="group flex flex-col items-center p-3 rounded-lg hover:bg-black/[0.04] active:bg-black/[0.07] cursor-pointer transition-colors duration-100 w-[110px]"
                onClick={() => onOpenFolder(f.section)}
              >
                {/* We pass an empty label to FinderFolder to suppress the white drop shadow desktop label rendering inside our white Finder window! */}
                <div className="transition-transform duration-100 group-hover:scale-105 active:scale-95">
                  <FinderFolder
                    label=""
                    variant={f.variant}
                    size={46}
                    isOpen={false}
                    onClick={() => {}}
                  />
                </div>
                {/* Custom dark theme label for inside Finder folder view */}
                <span className="text-[11px] font-medium text-[#222] mt-2.5 text-center truncate w-full">{f.label}</span>
                <span className="text-[9px] text-black/45 text-center mt-0.5 font-normal">{f.sublabel}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Trash content ──────────────────────────────────────── */

const TRASH_ITEMS = [
  { name: 'old_portfolio_v1.zip', kind: 'ZIP Archive', size: '14.2 MB', emoji: '🗜️' },
  { name: 'jquery_skills.txt', kind: 'Plain Text', size: '2 KB', emoji: '📄' },
  { name: 'comic_sans_resume.pdf', kind: 'PDF Document', size: '891 KB', emoji: '📕' },
  { name: 'todo_2019.md', kind: 'Markdown', size: '4 KB', emoji: '📝' },
];

function TrashContent() {
  const [emptied, setEmptied] = useState(false);

  return (
    <div className="flex h-full flex-col bg-white font-sans select-none">
      <div className="flex items-center justify-between border-b border-black/10 bg-[#F6F6F6] px-4 py-2">
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(0,0,0,0.65)' }}>
          {emptied ? '0 items' : `${TRASH_ITEMS.length} items`}
        </span>
        <button
          onClick={() => setEmptied(true)}
          disabled={emptied}
          className="cursor-pointer rounded-md border-none bg-black/5 px-2.5 py-1 text-[11px] font-medium text-[#007AFF] transition-colors hover:bg-black/10 disabled:cursor-default disabled:opacity-40"
        >
          Empty Trash
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {emptied ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 py-10">
            <span style={{ fontSize: '40px' }}>✨</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(0,0,0,0.6)' }}>Trash is Empty</span>
            <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)' }}>Old habits successfully deleted.</span>
          </div>
        ) : (
          TRASH_ITEMS.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-black/[0.04]"
            >
              <span style={{ fontSize: '20px' }}>{item.emoji}</span>
              <div className="flex min-w-0 flex-1 flex-col text-left">
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(0,0,0,0.8)' }}>{item.name}</span>
                <span style={{ fontSize: '10px', color: 'rgba(0,0,0,0.4)' }}>{item.kind}</span>
              </div>
              <span style={{ fontSize: '11px', color: 'rgba(0,0,0,0.4)' }}>{item.size}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ─── DesktopIcons ───────────────────────────────────────── */

export default function DesktopIcons() {
  const [openSections, setOpenSections] = useState<OpenSection[]>([]);
  const isMobile = useIsMobile();

  const openWindow = (section: OpenSection) => {
    setOpenSections((prev) => (prev.includes(section) ? prev : [...prev, section]));
    window.dispatchEvent(new CustomEvent('restore-window', { detail: { id: section } }));
  };

  const closeWindow = (section: OpenSection) => {
    setOpenSections((prev) => prev.filter((s) => s !== section));
  };

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.id) {
        const section = customEvent.detail.id as OpenSection;
        setOpenSections((prev) => (prev.includes(section) ? prev : [...prev, section]));
      }
    };
    const handleCloseAll = () => setOpenSections([]);
    window.addEventListener('open-window', handleOpen);
    window.addEventListener('close-all-windows', handleCloseAll);
    return () => {
      window.removeEventListener('open-window', handleOpen);
      window.removeEventListener('close-all-windows', handleCloseAll);
    };
  }, []);

  return (
    <>
      <div
        id="desktop"
        className="relative w-full"
        style={{
          padding: isMobile ? '12px' : '16px',
          minHeight: isMobile ? 'auto' : '100%',
          height: isMobile ? 'auto' : '100%',
        }}
      >
        {/* Widgets — top left on desktop, stacked on mobile */}
        <div
          className={isMobile
            ? 'flex gap-3 mb-4'
            : 'absolute flex gap-3'
          }
          style={!isMobile ? {
            top: '12px',
            left: '16px',
            zIndex: 5,
          } : undefined}
        >
          <CalendarWidget />
          <WeatherWidget />
        </div>

        {/* Desktop folders */}
        {isMobile ? (
          /* Mobile: responsive grid of folder cards */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-3 mt-2"
            style={{ justifyItems: 'center' }}
          >
            {FOLDERS.map((f) => (
              <motion.div key={f.section} variants={iconVariants}>
                <FinderFolder
                  label={f.label}
                  sublabel={f.sublabel}
                  variant={f.variant}
                  size={52}
                  isOpen={openSections.includes(f.section)}
                  onClick={() => openWindow(f.section)}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Desktop: absolute positioned columns */
          <>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="absolute flex flex-col items-center gap-4"
              style={{
                top: '12px',
                right: '24px',
                zIndex: 5,
              }}
            >
              {FOLDERS.slice(0, 4).map((f) => (
                <motion.div key={f.section} variants={iconVariants}>
                  <FinderFolder
                    label={f.label}
                    sublabel={f.sublabel}
                    variant={f.variant}
                    isOpen={openSections.includes(f.section)}
                    onClick={() => openWindow(f.section)}
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Second column of folders */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="absolute flex flex-col items-center gap-4"
              style={{
                top: '12px',
                right: '130px',
                zIndex: 5,
              }}
            >
              {FOLDERS.slice(4).map((f) => (
                <motion.div key={f.section} variants={iconVariants}>
                  <FinderFolder
                    label={f.label}
                    sublabel={f.sublabel}
                    variant={f.variant}
                    isOpen={openSections.includes(f.section)}
                    onClick={() => openWindow(f.section)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>

      {/* Windows (one per section, all can be open simultaneously) */}
      {FOLDERS.map((f) => (
        <MacWindow
          key={f.section}
          title={f.windowTitle}
          id={f.section}
          variant={f.variant}
          isOpen={openSections.includes(f.section)}
          onClose={() => closeWindow(f.section)}
          width={780}
          height={520}
        >
          {f.content}
        </MacWindow>
      ))}

      {/* Finder Window (displaying all desktop folders) */}
      <MacWindow
        title="Finder"
        id="finder"
        variant="blue"
        isOpen={openSections.includes('finder')}
        onClose={() => closeWindow('finder')}
        width={680}
        height={460}
        padding="0"
      >
        <FinderContent onOpenFolder={(sec) => sec && openWindow(sec)} />
      </MacWindow>

      {/* App Windows */}
      <MacWindow
        title="Music"
        id="music"
        variant="purple"
        isOpen={openSections.includes('music')}
        onClose={() => closeWindow('music')}
        width={620}
        height={500}
      >
        <MusicContent />
      </MacWindow>

      <MacWindow
        title="Photos"
        id="photos"
        variant="blue"
        isOpen={openSections.includes('photos')}
        onClose={() => closeWindow('photos')}
        width={680}
        height={500}
      >
        <PhotosContent />
      </MacWindow>

      <MacWindow
        title="Messages"
        id="messages"
        variant="green"
        isOpen={openSections.includes('messages')}
        onClose={() => closeWindow('messages')}
        width={700}
        height={490}
      >
        <MessagesContent />
      </MacWindow>

      <MacWindow
        title="Maps"
        id="maps"
        variant="blue"
        isOpen={openSections.includes('maps')}
        onClose={() => closeWindow('maps')}
        width={720}
        height={500}
      >
        <MapsContent />
      </MacWindow>

      <MacWindow
        title="Trash"
        id="trash"
        variant="gray"
        isOpen={openSections.includes('trash')}
        onClose={() => closeWindow('trash')}
        width={560}
        height={420}
        padding="0"
      >
        <TrashContent />
      </MacWindow>
    </>
  );
}
