'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverLift?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  onClick,
  hoverLift = true,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverLift ? {
        scale: 1.02,
        y: -4,
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
      } : undefined}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className={`rounded-2xl p-5 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.45)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        border: '0.5px solid rgba(255, 255, 255, 0.6)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04), 0 1px 4px rgba(0, 0, 0, 0.02)',
        overflow: 'hidden',
      }}
    >
      {children}
    </motion.div>
  );
}
