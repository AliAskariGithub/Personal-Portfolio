'use client';

import { ReactNode, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function ArcParallaxCurtain({ children }: { children: ReactNode }) {
  const curtainRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: curtainRef,
    // Tracks exact travel from when top of overlay enters bottom of viewport until it reaches top of viewport
    offset: ['start end', 'start start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.0005,
  });

  // Dynamic quadratic Bezier Arc dome flattening gracefully into crisp horizontal plane
  const arcPath = useTransform(smoothProgress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    // Curves start tall (-155 control peak -> ~160px arch) and flatten cleanly to 200 (flat flush)
    const edgeY = 175 + clamped * 25;
    const controlY = -155 + clamped * 355;
    return `M 0 ${edgeY.toFixed(1)} Q 720 ${controlY.toFixed(1)} 1440 ${edgeY.toFixed(1)} L 1440 202 L 0 202 Z`;
  });

  // Subtle highlight stroke tracing the curve ridge, fading out cleanly when settled
  const ridgePath = useTransform(smoothProgress, (p) => {
    const clamped = Math.min(1, Math.max(0, p));
    const edgeY = 175 + clamped * 25;
    const controlY = -155 + clamped * 355;
    return `M 0 ${edgeY.toFixed(1)} Q 720 ${controlY.toFixed(1)} 1440 ${edgeY.toFixed(1)}`;
  });

  const ridgeOpacity = useTransform(smoothProgress, [0, 0.7, 1], [0.75, 0.45, 0]);

  return (
    <div
      ref={curtainRef}
      className="relative z-20 -mt-[34vh] sm:-mt-[55vh] lg:-mt-[68vh] bg-[#FDFDFD] text-[#0B0B0B] selection:bg-[#FF492D]/20 selection:text-[#0B0B0B]"
    >
      {/* Sculptural Trending SVG Arc Horizon Overlaying the Sticky Hero — zero downward shadow bleed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[129px] sm:-top-[189px] left-0 right-0 h-[132px] sm:h-[192px] overflow-hidden z-20"
      >
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <motion.path fill="#FDFDFD" d={arcPath} />
          <motion.path
            fill="none"
            stroke="#FF492D"
            strokeWidth="1.5"
            style={{ opacity: ridgeOpacity }}
            d={ridgePath}
          />
        </svg>
      </div>

      {/* Preserve sticky descendants (EditorialStatementSection) by keeping container transform-free */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
