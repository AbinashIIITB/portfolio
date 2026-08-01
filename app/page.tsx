'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function EntryPage() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white font-sans text-black">
      
      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <div className="mb-4">
            <span className="text-sm font-bold tracking-widest uppercase text-black">
              Portfolio 2026
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-black">
            Choose your experience
          </h1>
          <p className="text-xl text-zinc-600 font-medium max-w-2xl mx-auto">
            Select how you would like to explore my work and background. 
          </p>
        </motion.div>

        {/* Options Container */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full justify-center items-stretch">
          
          {/* Mac Style Option */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            onHoverStart={() => setHovered('mac')}
            onHoverEnd={() => setHovered(null)}
            className="flex-1 w-full max-w-md"
          >
            <Link href="/mac" className="block relative group h-full">
              {/* Card content */}
              <div className="relative h-full p-10 border-2 border-black bg-white flex flex-col items-center justify-center gap-8 transition-colors duration-300 group-hover:bg-black group-hover:text-white rounded-none">
                <div className="w-28 h-28 flex items-center justify-center transition-transform duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" className="w-16 h-16 fill-current">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                  </svg>
                </div>
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-3">Mac OS Style</h3>
                  <p className="text-current opacity-80 text-base leading-relaxed font-medium">Interactive desktop environment with windows, apps, and familiar controls.</p>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Standard Option */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            onHoverStart={() => setHovered('standard')}
            onHoverEnd={() => setHovered(null)}
            className="flex-1 w-full max-w-md"
          >
            <Link href="/standard" className="block relative group h-full">
              {/* Card content */}
              <div className="relative h-full p-10 border-2 border-black bg-white flex flex-col items-center justify-center gap-8 transition-colors duration-300 group-hover:bg-black group-hover:text-white rounded-none">
                
                <div className="w-28 h-28 flex items-center justify-center transition-transform duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-16 h-16 fill-current">
                    <path d="M256,0C114.6,0,0,114.6,0,256s114.6,256,256,256s256-114.6,256-256S397.4,0,256,0z M176.4,120.3 c35.2-31,88.4-23.7,113.6,15.6c0,0-58.8,11.2-68,69.5c-7.8,49.6,14.6,83,14.6,83c-35.2,31-88.4,23.7-113.6-15.6 C123,272.8,181.8,261.6,191,203.3C198.8,153.7,176.4,120.3,176.4,120.3z M335.6,391.7c-35.2,31-88.4,23.7-113.6-15.6 c0,0,58.8-11.2,68-69.5c7.8-49.6-14.6-83-14.6-83c35.2-31,88.4-23.7,113.6,15.6C389,239.2,330.2,250.4,321,308.7 C313.2,358.3,335.6,391.7,335.6,391.7z"/>
                  </svg>
                </div>
                <div className="text-center">
                  <h3 className="text-3xl font-bold mb-3">Standard</h3>
                  <p className="text-current opacity-80 text-base leading-relaxed font-medium">Clean, minimal scrolling website format focused on classic typography.</p>
                </div>
              </div>
            </Link>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
