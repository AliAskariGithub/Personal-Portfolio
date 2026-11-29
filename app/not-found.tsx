'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Home } from 'react-feather';

export default function NotFound() {
  return (
    <div
      data-cursor-bg="dark"
      className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-5 relative overflow-hidden"
    >
      {/* Subtle Orange Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full opacity-20 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,73,45,0.85) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-lg text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block font-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF492D] mb-3">
            Error 404
          </span>
          <h1
            className="font-display font-bold text-white tracking-[-0.04em] leading-[1.02]"
            style={{ fontSize: 'clamp(108px, 18vw, 184px)' }}
          >
            404
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
        >
          <h2 className="font-display font-medium text-white text-2xl sm:text-3xl tracking-[-0.02em] mb-3">
            Page Not Found
          </h2>
          <p className="font-sans text-white/60 text-sm sm:text-base mb-8 max-w-md mx-auto leading-[1.6]">
            Looks like this route moved or doesn&apos;t exist. Return home or browse the shipped project archive.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.55 }}
        >
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF492D] hover:bg-[#ff5d43] text-white font-label text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-all"
          >
            <Home size={14} />
            <span>Go Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-white text-white font-label text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-all hover:bg-white hover:text-[#0B0B0B]"
          >
            <ArrowLeft size={14} />
            <span>Explore Projects</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
