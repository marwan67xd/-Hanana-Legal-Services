'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

// Scroll-triggered reveal wrapper.
// Use this in Server Components instead of importing `motion` directly —
// framer-motion only works inside Client Components.
interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Direction the element slides in from */
  direction?: 'up' | 'left' | 'right' | 'none';
  /** Stagger delay in seconds */
  delay?: number;
  /** Animation duration in seconds */
  duration?: number;
}

const initialStates = {
  up: { opacity: 0, y: 30 },
  left: { opacity: 0, x: -50 },
  right: { opacity: 0, x: 50 },
  none: { opacity: 0, scale: 0.9 },
} as const;

export default function Reveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 0.6,
}: RevealProps) {
  return (
    <motion.div
      initial={initialStates[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
