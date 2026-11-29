'use client';

import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const VIEWPORT_OPTS = { once: true, amount: 0.08 } as const;

export function EditorialEyebrow({
  primary,
  secondary,
  marker = 'chevron',
  className = 'mb-4',
}: {
  primary: string;
  secondary?: string;
  marker?: 'chevron' | 'square';
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VIEWPORT_OPTS}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className={`flex items-center gap-2 font-label font-semibold text-[10px] sm:text-[11px] tracking-[0.16em] uppercase ${className}`}
    >
      {marker === 'square' ? (
        <motion.span
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={VIEWPORT_OPTS}
          transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
          className="inline-block w-1.5 h-1.5 bg-[#FF492D] rounded-[1px]"
        />
      ) : (
        <motion.span
          initial={{ opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_OPTS}
          transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
          className="text-[#FF492D] font-bold"
        >
          &gt;
        </motion.span>
      )}
      <span className="text-[#FF492D] font-semibold">{primary}</span>
      {secondary && <span className="text-[#B0B0B0]">{secondary}</span>}
    </motion.div>
  );
}

export function MaskedLines({
  lines,
  className = '',
  as = 'h2',
  baseDelay = 0.05,
}: {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  baseDelay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  // Measure unclipped outer wrapper so translated lines inside overflow-hidden always trigger reliably
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span
            key={`${line}-${i}`}
            className="block overflow-hidden pt-[0.05em] pb-[0.18em] -mt-[0.05em] -mb-[0.18em] px-[0.04em] -mx-[0.04em]"
          >
            <motion.span
              className="block will-change-transform"
              initial={{ y: '115%', opacity: 0.01 }}
              animate={isInView ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0.01 }}
              transition={{
                duration: 0.78,
                delay: baseDelay + i * 0.09,
                ease: EDITORIAL_EASE,
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

export function EditorialDivider({
  delay = 0,
  className = 'w-full h-px bg-black/10',
}: {
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_OPTS}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={`${className} origin-left`}
    />
  );
}

export function EditorialIconPop({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ scale: 0.55, rotate: -14, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={VIEWPORT_OPTS}
      transition={{ duration: 0.5, delay, ease: EDITORIAL_EASE }}
      className={`inline-flex items-center justify-center ${className}`}
    >
      {children}
    </motion.span>
  );
}

export function EditorialFadeUp({
  children,
  delay = 0,
  y = 26,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_OPTS}
      transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
