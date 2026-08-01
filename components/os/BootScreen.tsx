'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── BootScreen ─────────────────────────────────────────────
   The macOS startup screen: opaque black, white Apple logo,
   thin progress bar filling over 2.4s, then a 0.5s fade-out
   before onDone() fires exactly once. */

export default function BootScreen({
  show,
  onDone,
}: {
  show: boolean;
  onDone: () => void;
}): React.JSX.Element {
  const [fading, setFading] = useState(false);
  const doneRef = useRef(false);

  // Reset guards whenever the boot screen is (re)shown
  useEffect(() => {
    if (show) {
      doneRef.current = false;
      setFading(false);
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="boot-screen"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center select-none"
          style={{ background: '#000000', cursor: 'default' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: fading ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          onAnimationComplete={() => {
            if (fading && !doneRef.current) {
              doneRef.current = true;
              onDone();
            }
          }}
          aria-label="Starting up"
          role="status"
        >
          {/* Apple logo */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 384 512"
            style={{ height: '64px', width: 'auto' }}
            fill="#ffffff"
            aria-hidden="true"
          >
            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
          </svg>

          {/* Progress track */}
          <div
            className="overflow-hidden rounded-full"
            style={{
              marginTop: '56px',
              width: '160px',
              height: '5px',
              background: 'rgba(255,255,255,0.22)',
            }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: '#ffffff' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.4, ease: 'easeInOut' }}
              onAnimationComplete={() => setFading(true)}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
