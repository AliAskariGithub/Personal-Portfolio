'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'react-feather';
import CountUp from '@/components/ui/CountUp';
import Footer from '@/components/Footer';
import { EDITORIAL_EASE, EditorialEyebrow, MaskedLines } from '@/components/ui/EditorialMotion';

export interface PageStat {
  value: number;
  suffix?: string;
  label: string;
}

interface EditorialPageShellProps {
  eyebrowPrimary: string;
  eyebrowSecondary?: string;
  titleLines: string[];
  description: string;
  backHref?: string;
  backLabel?: string;
  stat?: PageStat;
  headerExtra?: ReactNode;
  children: ReactNode;
}

export default function EditorialPageShell({
  eyebrowPrimary,
  eyebrowSecondary,
  titleLines,
  description,
  backHref = '/',
  backLabel = 'Back to Home',
  stat,
  headerExtra,
  children,
}: EditorialPageShellProps) {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* ─── Obsidian Atmospheric Editorial Header ─── */}
      <header
        data-cursor-bg="dark"
        className="relative bg-[#0A0A0A] text-white pt-10 sm:pt-14 pb-24 sm:pb-32 overflow-hidden"
      >
        {/* Subtle Burnt-Orange Ambient Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,73,45,0.85) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-8%] w-[360px] h-[360px] rounded-full opacity-15 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,82,0.7) 0%, transparent 72%)',
          }}
        />

        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Back Pill */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="mb-10 sm:mb-12"
          >
            <Link
              href={backHref}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#FF492D] hover:bg-[#FF492D] px-4 py-2 font-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/85 hover:text-white transition-all duration-300"
            >
              <ArrowLeft
                size={13}
                className="text-[#FF492D] group-hover:text-white group-hover:-translate-x-0.5 transition-all"
              />
              <span>{backLabel}</span>
            </Link>
          </motion.div>

          {/* Header Grid */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <EditorialEyebrow primary={eyebrowPrimary} secondary={eyebrowSecondary} className="mb-4" />

              <MaskedLines
                as="h1"
                lines={titleLines}
                className="font-display font-medium text-white text-[clamp(40px,6.4vw,84px)] leading-[1.03] tracking-[-0.035em]"
              />

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
                className="mt-5 font-sans text-[14.5px] sm:text-[16px] text-white/65 leading-[1.65] max-w-2xl"
              >
                {description}
              </motion.p>

              {headerExtra && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: EDITORIAL_EASE }}
                  className="mt-7"
                >
                  {headerExtra}
                </motion.div>
              )}
            </div>

            {stat && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
                className="shrink-0 rounded-2xl border border-white/[0.1] bg-white/[0.03] backdrop-blur-md px-6 py-5 sm:px-8 sm:py-6"
              >
                <div className="font-display font-medium text-[42px] sm:text-[54px] leading-[1.04] tracking-[-0.03em] text-white tabular-nums">
                  <CountUp
                    from={0}
                    to={stat.value}
                    suffix={stat.suffix ?? ''}
                    mode="roll"
                    easing="spring"
                    duration={1.6}
                    trigger="load"
                    replayOnHover
                  />
                </div>
                <div className="mt-1.5 font-label text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                  {stat.label}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </header>

      {/* ─── Curved Editorial Curtain Rising into Light #FDFDFD Canvas ─── */}
      <div
        id="page-surface"
        className="relative z-20 -mt-12 sm:-mt-16 rounded-t-[28px] sm:rounded-t-[48px] border-t border-[#FF492D]/40 bg-[#FDFDFD] text-[#0B0B0B]"
      >
        <main className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 sm:pt-16 pb-20 sm:pb-28">
          {children}
        </main>

        <Footer variant="light" />
      </div>
    </div>
  );
}
