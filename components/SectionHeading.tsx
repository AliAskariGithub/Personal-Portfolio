'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function SectionHeading({ children, className = '', style }: SectionHeadingProps) {
  return (
    <motion.h2
      className={`font-poppins font-bold text-white uppercase whitespace-nowrap tracking-tight leading-none ${className}`}
      style={{
        fontSize: 'clamp(20px, 3.2vw, 42px)',
        letterSpacing: '-0.025em',
        ...style,
      }}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.h2>
  );
}
