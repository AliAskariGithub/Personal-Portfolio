'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';

export default function EditorialStatementSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.0005,
  });

  // Matches t=7.73s -> 8.38s: headline enters soft/scaled and locks sharp at center
  const headlineOpacity = useTransform(smoothProgress, [0.08, 0.24, 0.85, 0.96], [0.25, 1, 1, 0.25]);
  const headlineScale = useTransform(smoothProgress, [0.08, 0.26, 0.84], [0.92, 1, 1]);

  // Smooth vertical parallax glide over sticky headline on tablet/desktop (zero overlap on mobile)
  const leftCardY = useTransform(smoothProgress, [0.22, 0.88], [160, -210]);
  const rightCardY = useTransform(smoothProgress, [0.26, 0.92], [230, -250]);

  return (
    <section
      ref={containerRef}
      data-cursor-bg="dark"
      aria-label="Design & engineering philosophy"
      className="relative bg-[#000000] text-white min-h-fit md:min-h-[165vh] lg:min-h-[185vh] py-16 sm:py-20 md:pt-20 md:pb-28 border-t border-white/[0.08] overflow-x-clip"
    >
      {/* Sticky Display Typography Layer with Optical Difference Blend on md+, clean stacked headline on mobile */}
      <div className="md:sticky md:top-0 md:h-screen flex items-center md:justify-center pointer-events-none z-20 px-5 sm:px-8 mb-10 md:mb-0 md:mix-blend-difference">
        <motion.h2
          style={isMobile ? undefined : { opacity: headlineOpacity, scale: headlineScale }}
          className="font-display font-medium text-white text-[clamp(36px,9vw,108px)] md:text-[clamp(44px,7.3vw,108px)] leading-[1.02] tracking-[-0.04em] select-none max-w-[920px] will-change-transform"
        >
          <span className="block">Simplicity</span>
          <span className="block">through code</span>
          <span className="block">&amp; Strategy.</span>
        </motion.h2>
      </div>

      {/* Asymmetric Parallax Visual Media Layer */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 md:-mt-[30vh]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* Left Studio Showcase Frame — Bright #E8EAEE Studio Backing for Authentic optical difference */}
          <motion.div
            style={isMobile ? undefined : { y: leftCardY }}
            className="md:col-span-8 relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#E8EAEE] border border-white/[0.12] will-change-transform"
          >
            {/* Soft Studio Lighting Backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#F5F6F8_0%,#E4E6EB_60%,#D6D9E0_100%)]"
            />

            {/* Architectural Chrome & Orange Tubes matching reference contrast */}
            <div
              aria-hidden="true"
              className="absolute -left-16 top-[23%] w-[125%] h-14 sm:h-20 rotate-[11deg] bg-gradient-to-b from-[#FFFFFF] via-[#D8DCE2] to-[#9DA3AE] shadow-[0_12px_30px_rgba(0,0,0,0.12)] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -left-14 bottom-[19%] w-[125%] h-14 sm:h-20 -rotate-[12deg] bg-gradient-to-b from-[#FF6E4E] via-[#FF492D] to-[#CC3218] shadow-[0_14px_32px_rgba(255,73,45,0.28)] pointer-events-none"
            />

            {/* Floating High-Contrast Hardware/Product Centerpiece Framing Ali's Flagship Work */}
            <div className="relative z-10 h-full w-full flex items-center justify-center p-6 sm:p-10">
              <div className="relative w-[56%] sm:w-[48%] aspect-[4/3] rounded-[14px] overflow-hidden bg-[#141414] border-[6px] border-[#262629] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.45)]">
                <Image
                  src="/work_front/ai-todo.png"
                  alt="AI Todo Application interface"
                  fill
                  sizes="(max-width: 768px) 60vw, 35vw"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Staggered 2x2 Creative Mosaic Card */}
          <motion.div
            style={isMobile ? undefined : { y: rightCardY }}
            className="md:col-span-4 md:mt-20 lg:mt-28 flex flex-col will-change-transform"
          >
            <div className="grid grid-cols-2 gap-1.5 rounded-[6px] overflow-hidden bg-[#141414] p-1.5 border border-white/[0.12]">
              <div className="relative aspect-[4/3] bg-[#F1F1F1] p-3 flex flex-col justify-between overflow-hidden rounded-[4px]">
                <span className="font-display font-bold text-[15px] lg:text-[18px] leading-[0.95] tracking-[-0.03em] text-[#0B0B0B]">
                  RECENT
                  <br />
                  WORK©
                </span>
                <div className="flex items-center justify-between">
                  <span className="font-label font-medium text-[8px] uppercase tracking-[0.14em] text-[#8C8C8C]">
                    PORTFOLIO
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF492D]" />
                </div>
              </div>

              <div className="relative aspect-[4/3] bg-[#161515] p-3 flex flex-col justify-between overflow-hidden rounded-[4px]">
                <span className="font-display font-bold text-[15px] lg:text-[18px] leading-[1.02] tracking-[-0.02em] text-white">
                  SERVICES
                </span>
                <div className="font-label font-medium text-[8px] uppercase tracking-[0.14em] text-white/60 leading-relaxed">
                  AGENTIC AI
                  <br />
                  FULL-STACK
                </div>
              </div>

              <div className="relative aspect-[4/3] bg-[#1C1412] p-3 flex flex-col justify-end overflow-hidden rounded-[4px]">
                <Image
                  src="/Graphic_Portfolio/Branding/Branding-01.png"
                  alt="Brand identity showcase tile"
                  fill
                  sizes="220px"
                  className="object-cover opacity-55"
                />
                <div className="relative z-10 font-display font-bold text-[12px] lg:text-[14px] leading-[1.05] tracking-[-0.02em] text-[#FF492D]">
                  BUILDING
                  <br />
                  <span className="text-white">BRANDS THAT SCALE</span>
                </div>
              </div>

              <div className="relative aspect-[4/3] bg-[#FF492D] p-3 flex flex-col justify-between overflow-hidden rounded-[4px]">
                <span className="font-display font-bold text-[17px] lg:text-[21px] leading-[0.98] tracking-[-0.025em] text-white">
                  MORE
                  <br />
                  WORK
                </span>
                <span className="font-label font-semibold text-[8px] uppercase tracking-[0.16em] text-white/85">
                  AI &amp; DESIGN
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4"
            >
              <h3 className="font-display text-[15px] font-semibold text-white tracking-[-0.015em]">
                My Mission, My Vision &amp; My Authenticity
              </h3>
              <p className="font-sans text-[12px] text-white/60 leading-[1.5] mt-1">
                Combining agentic AI architecture with sharp visual craftsmanship to ship products that command attention.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
