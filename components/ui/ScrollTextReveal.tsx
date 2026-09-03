'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import React, { useRef } from 'react';

interface RevealWordProps {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  highlight?: 'purple' | 'white' | 'none';
}

function RevealWord({ children, progress, range, highlight = 'none' }: RevealWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [3, 0]);

  const highlightClass =
    highlight === 'purple'
      ? 'text-[#c47ef5] font-semibold drop-shadow-[0_0_12px_rgba(157,76,204,0.35)]'
      : highlight === 'white'
      ? 'text-white font-medium'
      : 'text-[#ccc7dc]';

  return (
    <span className="inline-block mr-[0.28em] my-[0.06em]">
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
  highlight?: 'purple' | 'white' | 'none';
}

export function ScrollParagraphReveal({
  tokens,
  className = '',
}: {
  tokens: TextToken[];
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.42'],
  });

  const words: { word: string; highlight?: 'purple' | 'white' | 'none' }[] = [];
  tokens.forEach(token => {
    const splitWords = token.text.split(/\s+/).filter(Boolean);
    splitWords.forEach(word => {
      words.push({ word, highlight: token.highlight });
    });
  });

  const total = words.length;

  return (
    <p
      ref={containerRef}
      className={`font-poppins text-base sm:text-[17px] leading-[1.8] select-text ${className}`}
    >
      {words.map((item, i) => {
        const start = i / total;
        const end = Math.min(1, start + 0.12);
        return (
          <RevealWord
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            highlight={item.highlight}
          >
            {item.word}
          </RevealWord>
        );
      })}
    </p>
  );
}
