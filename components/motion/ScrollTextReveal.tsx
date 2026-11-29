'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import React, { useRef } from 'react';

interface RevealWordProps {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: 'purple' | 'accent' | 'white' | 'ink' | 'none';
  variant?: 'light' | 'dark';
}

function RevealWord({
  children,
  progress,
  range,
  highlight = 'none',
  variant = 'light',
}: RevealWordProps) {
  const opacity = useTransform(progress, range, variant === 'light' ? [0.24, 1] : [0.18, 1]);
  const y = useTransform(progress, range, [3, 0]);

  const highlightClass =
    highlight === 'purple' || highlight === 'accent'
      ? 'text-[#FF492D] font-semibold'
      : highlight === 'white' || highlight === 'ink'
      ? variant === 'light'
        ? 'text-[#0B0B0B] font-semibold'
        : 'text-white font-medium'
      : variant === 'light'
      ? 'text-[#2D2D2D]'
      : 'text-[#a3a3a3]';

  return (
    <span className="inline-block mr-[0.26em] my-[0.04em]">
      <motion.span
        style={{ opacity, y }}
        className={`inline-block select-text transition-colors duration-150 ${highlightClass}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

export interface TextToken {
  text: string;
  highlight?: 'purple' | 'accent' | 'white' | 'ink' | 'none';
}

export function ScrollParagraphReveal({
  tokens,
  className = '',
  variant = 'light',
}: {
  tokens: TextToken[];
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.45'],
  });

  const words: { word: string; highlight?: TextToken['highlight'] }[] = [];
  tokens.forEach((token) => {
    const splitWords = token.text.split(/\s+/).filter(Boolean);
    splitWords.forEach((word) => {
      words.push({ word, highlight: token.highlight });
    });
  });

  const total = Math.max(1, words.length);

  return (
    <p
      ref={containerRef}
      className={`font-display text-[18px] sm:text-[21px] leading-[1.6] tracking-[-0.015em] select-text ${className}`}
    >
      {words.map((item, i) => {
        const start = (i / total) * 0.86;
        const end = Math.min(1, start + 0.14);
        return (
          <RevealWord
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            highlight={item.highlight}
            variant={variant}
          >
            {item.word}
          </RevealWord>
        );
      })}
    </p>
  );
}
