'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Trending Scroll-Driven SVG Arc Horizon transitioning cleanly from a dark section (#000000)
 * into a light editorial surface (#FDFDFD), flattening gracefully as the section enters view.
 */
export default function SectionScrollArc({ fill = '#FDFDFD' }: { fill?: string }) {
  const triggerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ['start end', 'start start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 24,
    mass: 0.9,
    restDelta: 0.0005,
  });

  const arcPath = useTransform(smoothProgress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    const edgeY = 172 + clamped * 28;
    const controlY = -128 + clamped * 328;
    return `M 0 ${edgeY.toFixed(1)} Q 720 ${controlY.toFixed(1)} 1440 ${edgeY.toFixed(1)} L 1440 202 L 0 202 Z`;
  });

  const ridgePath = useTransform(smoothProgress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    const edgeY = 172 + clamped * 28;
    const controlY = -128 + clamped * 328;
    return `M 0 ${edgeY.toFixed(1)} Q 720 ${controlY.toFixed(1)} 1440 ${edgeY.toFixed(1)}`;
  });

  const ridgeOpacity = useTransform(smoothProgress, [0, 0.72, 1], [0.75, 0.45, 0]);

  return (
    <div
      ref={triggerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-[96px] sm:-top-[142px] left-0 right-0 h-[98px] sm:h-[144px] overflow-hidden z-20"
    >
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full block">
        <motion.path fill={fill} d={arcPath} />
        <motion.path
          fill="none"
          stroke="#FF492D"
          strokeWidth="1.5"
          style={{ opacity: ridgeOpacity }}
          d={ridgePath}
        />
      </svg>
    </div>
  );
}
