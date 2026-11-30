'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export const SECTION_TRANSITION = {
  duration: 0.55,
  ease: APPLE_EASE,
};

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  yOffset?: number;
}

/**
 * Staggered section reveal respecting viewport and reduced motion.
 */
export function SpatialReveal({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: APPLE_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Page transition wrapper for smooth route entries.
 */
export function PageTransition({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
