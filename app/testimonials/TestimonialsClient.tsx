'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import BorderGlow from '@/components/motion/BorderGlow';
import { EDITORIAL_EASE, MaskedLines } from '@/components/motion/Primitives';
import { testimonials } from '@/data/testimonials';

export default function TestimonialsClient() {
  return (
    <EditorialPageShell
      eyebrowPrimary="CLIENT FEEDBACK"
      eyebrowSecondary="TESTIMONIALS"
      titleLines={['Trusted by Founders', '& Global Teams']}
      description="Verified feedback from founders, clients, and collaborators on shipped platforms, AI integrations, and brand systems."
      stat={{ value: testimonials.length, label: 'Verified Endorsements' }}
    >
      <AnimatedContent
        distance={44}
        blur={10}
        tilt={6}
        duration={0.85}
        stagger={0.09}
        ease="power3.out"
        threshold={0.1}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
      >
        {testimonials.map((item, idx) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="h-full"
          >
            <BorderGlow
              backgroundColor="#FFFFFF"
              borderRadius={20}
              glowColor="10 100 50"
              colors={['#ff2d00', '#ff451f', '#ffdcd4']}
              glowRadius={32}
              glowIntensity={0.85}
              edgeSensitivity={20}
              fillOpacity={0.04}
              animated={idx < 2}
              className="h-full group border border-black/[0.08] shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)]"
            >
              <blockquote className="relative flex flex-col justify-between h-full p-5 sm:p-9 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#FF492D]/[0.04] group-hover:bg-[#FF492D]/[0.08] blur-[50px] transition-colors duration-500"
                />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                        0{idx + 1}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-black/20" />
                      <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            size={11}
                            className="text-[#FF492D] fill-[#FF492D]"
                          />
                        ))}
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-display text-[44px] leading-none text-[#FF492D]/20 group-hover:text-[#FF492D]/60 transition-colors duration-300 select-none -my-3"
                    >
                      &ldquo;
                    </span>
                  </div>

                  <p className="relative z-10 font-sans text-[14.5px] sm:text-[15.5px] text-[#222222] group-hover:text-[#0B0B0B] leading-[1.7] transition-colors">
                    {item.quote}
                  </p>
                </div>

                <footer className="relative z-10 mt-8 pt-5 border-t border-black/[0.08] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF492D] to-[#c72c12] text-white font-label text-[11px] font-semibold tracking-[0.06em] shrink-0 flex items-center justify-center shadow-[0_6px_18px_rgba(255,73,45,0.25)]">
                      {item.initials}
                    </span>
                    <div>
                      <div className="font-display text-[15px] font-semibold text-[#0B0B0B]">
                        {item.name}
                      </div>
                      <div className="font-sans text-[12px] text-[#666666]">
                        {item.role}
                        {item.company ? ` • ${item.company}` : ''}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] border border-black/[0.08] px-2.5 py-1 font-label font-semibold text-[9.5px] uppercase tracking-[0.12em] text-[#444444]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
                    Verified
                  </span>
                </footer>
              </blockquote>
            </BorderGlow>
          </motion.div>
        ))}
      </AnimatedContent>

      {/* Bottom Project Invite Strip */}
      <BorderGlow
        backgroundColor="#0B0B0B"
        borderRadius={18}
        glowColor="10 100 58"
        colors={['#ff2d00', '#ff451f', '#ffdcd4']}
        glowRadius={36}
        glowIntensity={1.0}
        edgeSensitivity={18}
        animated
        className="mt-16 text-white"
      >
        <div className="p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <MaskedLines
              lines={['Ready to build your', 'next flagship product?']}
              className="font-display text-[26px] sm:text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-white"
            />
            <p className="mt-2 font-sans text-[13.5px] text-white/60">
              Let&apos;s scope your AI agent, web platform, or brand identity together.
            </p>
          </div>

          <Link
            href="/#contact"
            className="group shrink-0 inline-flex items-center gap-2.5 rounded-full bg-[#FF492D] hover:bg-[#ff5d43] text-white px-6 py-3 font-label text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-all"
          >
            <span>Book a Call</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </BorderGlow>
    </EditorialPageShell>
  );
}
