'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'react-feather';
import TechText from '@/components/motion/TechText';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef<number>(0);
  const currentTimeRef = useRef<number>(0);
  const durationRef = useRef<number>(5.0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [techTextActive, setTechTextActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Wait ~2.8s for initial Preloader + Hero reveal to settle, then engage interactive TechText on tablet/desktop
  useEffect(() => {
    if (isMobile) {
      setTechTextActive(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setTechTextActive(true);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.0005,
  });

  // Live right-rail scroll indicator
  const indicatorScaleY = useTransform(smoothProgress, [0, 0.75], [0, 1]);

  // Trending 3D Parallax recede as the curved About Arc curtain sweeps up over Hero
  const stageScale = useTransform(smoothProgress, [0.56, 1], [1, 0.9]);
  const stageY = useTransform(smoothProgress, [0.56, 1], ['0px', '72px']);
  const stageOpacity = useTransform(smoothProgress, [0.58, 1], [1, 0.32]);
  const scrimOpacity = useTransform(smoothProgress, [0.56, 0.98], [0, 0.65]);

  // On-demand rAF interpolation loop scrubbing single all-intra MP4 video cleanly without burning idle CPU/GPU
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleMetadata = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        durationRef.current = video.duration;
      }
      try {
        video.currentTime = 0.01;
      } catch {
        // ignore
      }
    };

    if (video.readyState >= 1) {
      handleMetadata();
    } else {
      video.addEventListener('loadedmetadata', handleMetadata);
    }

    let rafId = 0;
    let lastSeekTs = 0;
    let inView = true;

    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !rafId && Math.abs(targetTimeRef.current - currentTimeRef.current) > 0.002) {
        rafId = requestAnimationFrame(renderTick);
      }
    });
    if (containerRef.current) {
      intersection.observe(containerRef.current);
    }

    const renderTick = (now: number) => {
      rafId = 0;
      if (!inView) return;
      const vid = videoRef.current;
      const diff = targetTimeRef.current - currentTimeRef.current;
      if (Math.abs(diff) <= 0.002) return;

      if (vid && vid.readyState >= 2) {
        const minSeekInterval = window.innerWidth < 768 ? 32 : 0;
        if (now - lastSeekTs >= minSeekInterval && !vid.seeking) {
          currentTimeRef.current += diff * (window.innerWidth < 768 ? 0.24 : 0.16);
          vid.currentTime = currentTimeRef.current;
          lastSeekTs = now;
        }
      }
      rafId = requestAnimationFrame(renderTick);
    };

    const unsubscribeScroll = scrollYProgress.on('change', (latest) => {
      if (latest > 0.02) {
        setHasScrolled(true);
      }
      const norm = Math.min(1, Math.max(0, latest / 0.72));
      const maxT = Math.max(0.1, durationRef.current - 0.04);
      targetTimeRef.current = Math.min(maxT, Math.max(0.01, norm * maxT));
      if (inView && !rafId && Math.abs(targetTimeRef.current - currentTimeRef.current) > 0.002) {
        rafId = requestAnimationFrame(renderTick);
      }
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      intersection.disconnect();
      unsubscribeScroll();
      video.removeEventListener('loadedmetadata', handleMetadata);
    };
  }, [scrollYProgress]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-label="Ali Askari — Agentic AI & Design Engineer Hero"
      className="relative z-0 w-full h-[185vh] sm:h-[245vh] lg:h-[285vh] bg-[#0A0A0A]"
    >
      {/* Sticky Full-Viewport Editorial Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0A0A0A]">
        {/* Entire Hero visual + typography recedes softly in parallax depth behind rising Arc Curtain */}
        <motion.div
          style={{ scale: stageScale, y: stageY, opacity: stageOpacity }}
          className="relative w-full h-full will-change-transform origin-center"
        >
        {/* Scroll-Scrubbed Single All-Intra MP4 Video */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <video
            ref={videoRef}
            src="/hero/hero-bg.mp4"
            poster="/hero/hero-front.jpg"
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-[64%_20%] md:object-center pointer-events-none select-none"
            aria-label="Scroll-driven video of Ali Askari smoothly turning around in dark studio lighting"
          />
        </motion.div>

        {/* Sculptural dark editorial scrims for AAA typography contrast */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,10,0.38) 0%, rgba(10,10,10,0.0) 32%, rgba(10,10,10,0.22) 64%, rgba(10,10,10,0.86) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,10,10,0.68) 0%, rgba(10,10,10,0.2) 45%, rgba(10,10,10,0.0) 75%)',
          }}
        />

        {/* ── Foreground Editorial UI Overlay (1:1 Reference Video Layout) ── */}
        <div className="relative z-10 h-full w-full max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 lg:px-16 pt-7 sm:pt-10 lg:pt-12 pb-20 sm:pb-10 lg:pb-12 flex flex-col justify-between">
          {/* TOP LEFT: Oversized Display Wordmark ("Ali Askari®") transitioning into Interactive TechText after ~2.8s on desktop */}
          <div className="pr-14 sm:pr-12 relative">
            <motion.h1
              className="font-display font-bold text-white tracking-[-0.04em] leading-[1.02] select-none flex items-start transition-opacity duration-500"
              style={{
                fontSize: 'clamp(40px, 10.5vw, 134px)',
                opacity: techTextActive && !isMobile ? 0 : 1,
                pointerEvents: techTextActive && !isMobile ? 'none' : 'auto',
              }}
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
              animate={{
                clipPath: 'inset(0 0% 0 0)',
                opacity: techTextActive && !isMobile ? 0 : 1,
              }}
              transition={{
                delay: techTextActive && !isMobile ? 0 : 0.35,
                duration: techTextActive && !isMobile ? 0.45 : 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span>Ali Askari</span>
              <motion.sup
                className="font-normal text-[0.42em] tracking-normal ml-1 mt-[0.14em]"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.05, duration: 0.4, ease: 'easeOut' }}
              >
                ®
              </motion.sup>
            </motion.h1>

            {techTextActive && !isMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="hidden md:block absolute left-0 -top-2 sm:-top-3 w-[min(92vw,760px)] h-[145px] lg:h-[185px] font-display z-20"
              >
                <TechText
                  text="Ali Askari"
                  fontWeight={700}
                  fontSize={132}
                  letterSpacing={-0.04}
                  align="left"
                  color="#FFFFFF"
                  accentColor="#FF492D"
                  reveal="letter"
                  dashLength={4}
                  dashGap={2}
                  specks={15}
                  intro="none"
                  introDuration={2}
                  clickKick
                  guides={false}
                  className="font-display"
                />
              </motion.div>
            )}
          </div>

          {/* BOTTOM ROW: Role Headline + CTA (Left) & Two Accented Pillars (Right) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-7 lg:gap-12 pr-6 sm:pr-12">
            {/* Bottom-Left Column */}
            <div className="max-w-xl">
              <motion.h2
                className="font-display font-bold text-white tracking-[-0.03em] leading-[1.1]"
                style={{ fontSize: 'clamp(20px, 4.6vw, 44px)' }}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="block sm:whitespace-nowrap">Agentic AI Engineer</span>
                <span className="block sm:whitespace-nowrap">
                  <span className="text-[#FF492D] font-semibold">&amp;</span>{' '}
                  Full-Stack Developer
                </span>
              </motion.h2>

              <motion.p
                className="font-sans text-white/65 text-[12.5px] sm:text-[14px] tracking-[-0.01em] mt-2 mb-4 sm:mt-2.5 sm:mb-5 max-w-[34ch] sm:max-w-none"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                Engineering Intelligent Systems That Connect &amp; Scale
              </motion.p>

              {/* Signature #FF492D Pill Button ("Book a Call →") */}
              <motion.button
                type="button"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-3.5 sm:gap-4 rounded-full bg-[#FF492D] hover:bg-[#ff5c42] pl-4 sm:pl-5 pr-1.5 py-1.5 transition-all duration-300 shadow-[0_12px_36px_-8px_rgba(255,73,45,0.55)] cursor-pointer"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="font-label font-semibold text-white text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.1em]">
                  Book a Call
                </span>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#FF492D] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={15} strokeWidth={2.2} />
                </span>
              </motion.button>
            </div>

            {/* Bottom-Right Two Pillars */}
            <div className="grid grid-cols-2 gap-4 sm:gap-10 w-full lg:max-w-[520px] pr-12 sm:pr-0">
              {/* Pillar 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-display font-semibold text-white text-[15px] sm:text-[18px] tracking-[-0.02em] whitespace-nowrap">
                    Agentic AI
                  </h3>
                  <motion.div
                    className="h-[1.5px] flex-1 bg-[#FF492D] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.95, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <p className="font-sans text-white/60 text-[11px] sm:text-[13px] leading-[1.5]">
                  Building autonomous workflows, RAG agents, and smart systems that reason and execute.
                </p>
              </motion.div>

              {/* Pillar 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-display font-semibold text-white text-[15px] sm:text-[18px] tracking-[-0.02em] whitespace-nowrap">
                    Full-Stack
                  </h3>
                  <motion.div
                    className="h-[1.5px] flex-1 bg-[#FF492D] origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 2.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <p className="font-sans text-white/60 text-[11px] sm:text-[13px] leading-[1.5]">
                  Crafting scalable Next.js interfaces, FastAPI backends, and bold brand identities.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* FAR RIGHT VERTICAL TIMELINE RAIL + ROTATED "2026" STAMP */}
        <div className="absolute right-4 sm:right-7 lg:right-12 top-8 sm:top-10 lg:top-12 bottom-28 sm:bottom-32 lg:bottom-36 flex flex-col items-center gap-3 pointer-events-none z-20">
          <div className="flex-1 w-[1px] bg-white/15 relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-white/55 origin-top"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 2.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute top-0 left-0 right-0 bottom-0 bg-[#FF492D] origin-top"
              style={{ scaleY: indicatorScaleY }}
            />
          </div>
          <motion.span
            className="font-label font-medium text-[10px] sm:text-[11px] tracking-[0.22em] text-white/80 select-none [writing-mode:vertical-rl] rotate-180"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.45 }}
          >
            2026
          </motion.span>
        </div>

        {/* Subtle Scroll Story Cue */}
        <motion.div
          className="hidden sm:flex items-center gap-2 absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasScrolled ? 0 : 0.7 }}
          transition={{ delay: hasScrolled ? 0 : 2.8, duration: 0.5 }}
        >
          <span className="font-label font-medium text-[10px] uppercase tracking-[0.25em] text-white/55">
            Scroll
          </span>
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-[#FF492D]"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </motion.div>
        </motion.div>

        {/* Cinematic Depth Dimming Overlay while About Arc overlays the Hero */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: scrimOpacity }}
          className="pointer-events-none absolute inset-0 bg-black z-30"
        />
      </div>
    </section>
  );
}
