'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform, MotionValue } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowUpRight, Check, ChevronDown, Download, FileText, Image as ImageIcon } from 'react-feather';
import CountUp from '@/components/motion/CountUp';

const Lanyard = dynamic(() => import('@/components/motion/Lanyard'), { ssr: false });
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialIconPop,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';

const bioSentence =
  'A passionate Agentic AI Engineer & Full-Stack Developer committed to blending technical precision with purposeful design, crafting fast, scalable web platforms and autonomous AI systems. Skilled in translating complex problems into intuitive digital products that leave a lasting impact.';

const words = bioSentence.split(' ');

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Progressive scroll illumination spanning the entire bio container cleanly (matches ref video)
  const start = (index / total) * 0.88;
  const end = Math.min(1, start + 0.08);
  const color = useTransform(progress, [start, end], ['#E2E2E2', '#0B0B0B']);

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.26em] transition-none">
      {word}
    </motion.span>
  );
}

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  title: string;
  subtitle: string;
}

const stats: StatItem[] = [
  {
    target: 15,
    suffix: '+',
    label: 'Projects',
    title: 'Web & App Engineering',
    subtitle: 'Shipping full-stack Next.js & FastAPI platforms globally.',
  },
  {
    target: 10,
    suffix: '+',
    label: 'AI Agents',
    title: 'Agentic AI & RAG Flows',
    subtitle: 'Autonomous workflows with Python, OpenAI SDK & Groq.',
  },
  {
    target: 3,
    suffix: '+',
    label: 'Experience',
    title: 'Full-Stack & Brand Craft',
    subtitle: 'Delivering digital excellence across web and identity since 2023.',
  },
  {
    target: 40,
    suffix: '+',
    label: 'Designs',
    title: 'Awards & Brand Systems',
    subtitle: '4th Position — National Level Competition World Shanghai 2026.',
  },
];

function AnimatedStatCard({ item, index }: { item: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });
  const baseDelay = index * 0.08;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, delay: baseDelay, ease: EDITORIAL_EASE }}
      className="flex flex-col"
    >
      <div className="font-display font-medium text-[36px] sm:text-[44px] lg:text-[48px] leading-[1.08] tracking-[-0.03em] text-[#0B0B0B] tabular-nums">
        <div className="block">
          <CountUp
            from={0}
            to={item.target}
            suffix={item.suffix}
            mode="roll"
            easing="spring"
            duration={1.8}
            delay={index * 0.1}
            trigger="view"
            replayOnHover
          />
        </div>
        <div className="block">{item.label}</div>
      </div>

      <EditorialDivider delay={baseDelay + 0.14} className="w-full h-px bg-black/10 my-4 sm:my-5" />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.55, delay: baseDelay + 0.2, ease: EDITORIAL_EASE }}
      >
        <div className="font-label text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.06em] text-[#0B0B0B]">
          {item.title}
        </div>
        <p className="font-sans text-[11px] sm:text-[12px] text-[#8C8C8C] leading-[1.45] mt-1">
          {item.subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
}

  export default function AboutSection() {
    const bioRef = useRef<HTMLDivElement>(null);
    const downloadRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
      target: bioRef,
      // Start revealing when section enters viewport, complete around when portrait leaves center
      offset: ['start 0.78', 'end 0.42'],
    });

    const [isDownloadOpen, setIsDownloadOpen] = useState(false);
    const [downloadedItem, setDownloadedItem] = useState<'resume' | 'portfolio' | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const mq = window.matchMedia('(max-width: 767px)');
      const update = () => setIsMobile(mq.matches);
      update();
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }, []);

      // Close dropdown on outside click or Esc key
      useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
          if (downloadRef.current && !downloadRef.current.contains(e.target as Node)) {
            setIsDownloadOpen(false);
          }
        };
        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'Escape') setIsDownloadOpen(false);
        };

        if (isDownloadOpen) {
          document.addEventListener('mousedown', handleClickOutside);
          document.addEventListener('keydown', handleKeyDown);
        }
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
          document.removeEventListener('keydown', handleKeyDown);
        };
      }, [isDownloadOpen]);

      const handleDownload = (url: string, filename: string, itemType: 'resume' | 'portfolio') => {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setDownloadedItem(itemType);
        window.setTimeout(() => setDownloadedItem(null), 3000);
        setIsDownloadOpen(false);
      };

      return (
        <section
          id="about"
          className="relative min-h-screen flex flex-col justify-center bg-[#FDFDFD] text-[#0B0B0B] pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-24"
        >
          {/* Full-Width Interactive 3D Lanyard attached directly to top edge */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-[370px] sm:h-[480px] md:h-[740px] z-20">
            <div className="w-full h-full pointer-events-auto">
              <Lanyard
                frontImage="/About.jpeg"
                backImage="/profile.jpg"
                cardColor="#ff451f"
                finish="matte"
                cornerRadius={0.2}
                anchor={isMobile ? 'center' : 0.19}
                strapColor="#ff451f"
                strapWidth={0.7}
                strapLength={isMobile ? 0.14 : 0.18}
                size={isMobile ? 0.4 : 0.44}
                metal="graphite"
                breeze={isMobile ? 0 : 0.45}
                interactive
                intro
              />
            </div>
          </div>

          <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
            {/* Top Asymmetric Portrait + Scroll-Reveal Bio */}
            <div
              ref={bioRef}
              className="flex flex-col md:flex-row items-start gap-10 lg:gap-20 xl:gap-28"
            >
              {/* Left Spacer + Caption Strip */}
              <div className="relative w-full max-w-[330px] sm:max-w-[350px] md:w-[300px] lg:w-[350px] mx-auto md:mx-0 shrink-0 pointer-events-none">
                <div className="h-[340px] sm:h-[380px] md:h-[400px] w-full" aria-hidden="true" />

                {/* Clean Architectural Caption Strip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
                  className="mt-3 flex items-center justify-between font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#666666]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[#0B0B0B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
                    Ali Askari
                  </span>
                  <span>Karachi, PK</span>
                </motion.div>
              </div>

              {/* Right Bio Paragraph + Action Controls */}
              <div className="flex-1 min-w-0 md:pt-2">
                <div className="relative z-10 pointer-events-none">
                  <EditorialEyebrow
                    primary="WHO AM I"
                    secondary="ABOUT ALI"
                    marker="square"
                    className="mb-5"
                  />

                  {/* Word-by-Word Scroll Scrubbed Reveal Statement */}
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_OPTS}
                    transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                    className="font-display font-medium text-[26px] sm:text-[32px] lg:text-[38px] xl:text-[42px] leading-[1.18] tracking-[-0.03em]"
                  >
                    {words.map((word, idx) => (
                      <RevealWord
                        key={`${word}-${idx}`}
                        word={word}
                        index={idx}
                        total={words.length}
                        progress={scrollYProgress}
                      />
                    ))}
                  </motion.h2>
                </div>

                {/* Action Row with Interactive Download Dropdown */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
                  className="mt-9 sm:mt-10 flex flex-wrap items-center gap-3 relative z-30 pointer-events-auto"
                >
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0B] hover:bg-[#FF492D] text-white px-5 py-2.5 font-label text-[11.5px] uppercase tracking-[0.08em] font-semibold transition-all duration-300 group"
                  >
                    <span>More About Me</span>
                    <EditorialIconPop delay={0.2}>
                      <ArrowUpRight
                        size={14}
                        className="text-[#FF492D] group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </EditorialIconPop>
                  </Link>

                        {/* Download Dropdown Trigger */ }
                        < div className="relative" ref={downloadRef}>
                      <button
                        type="button"
                        onClick={() => setIsDownloadOpen((prev) => !prev)}
                        aria-expanded={isDownloadOpen}
                        aria-haspopup="true"
                        className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] hover:border-black/35 bg-transparent px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.08em] font-medium text-[#444444] hover:text-[#0B0B0B] transition-all duration-300 group"
                      >
                        <EditorialIconPop delay={0.3}>
                          <Download
                            size={13}
                            className="text-[#FF492D] transition-transform duration-300 group-hover:translate-y-0.5"
                          />
                        </EditorialIconPop>
                        <span>Download</span>
                        <ChevronDown
                          size={13}
                          className={`text-[#888888] transition-transform duration-300 ${isDownloadOpen ? 'rotate-180 text-[#0B0B0B]' : ''
                            }`}
                        />
                      </button>

                      {/* Dropdown Menu Options */}
                      <AnimatePresence>
                        {isDownloadOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                            className="absolute left-0 top-full mt-2 z-30 min-w-[250px] rounded-2xl bg-white border border-black/[0.08] p-1.5 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.14)]"
                          >
                            {/* Option 1: Tech Resume */}
                            <button
                              type="button"
                              onClick={() => handleDownload('/resume.pdf', 'Ali_Askari_Resume.pdf', 'resume')}
                              className="w-full flex items-center gap-3 rounded-xl p-2.5 text-left hover:bg-[#F5F5F5] transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-[#F5F5F5] group-hover:bg-[#FF492D]/10 flex items-center justify-center text-[#FF492D] shrink-0 transition-colors">
                                {downloadedItem === 'resume' ? (
                                  <Check size={14} className="text-emerald-600" />
                                ) : (
                                  <FileText size={14} />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="font-display text-[13px] font-semibold text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                                  {downloadedItem === 'resume' ? 'Resume Saved' : 'Resume'}
                                </div>
                                <div className="font-sans text-[11px] text-[#777777]">
                                  AI &amp; Full-Stack CV (PDF)
                                </div>
                              </div>
                            </button>

                            <div className="w-full h-px bg-black/[0.06] my-1" />

                            {/* Option 2: Graphic Portfolio */}
                            <button
                              type="button"
                              onClick={() =>
                                handleDownload('/Portfolio - Graphics.pdf', 'Ali_Askari_Graphic_Portfolio.pdf', 'portfolio')
                              }
                              className="w-full flex items-center gap-3 rounded-xl p-2.5 text-left hover:bg-[#F5F5F5] transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-[#F5F5F5] group-hover:bg-[#FF492D]/10 flex items-center justify-center text-[#FF492D] shrink-0 transition-colors">
                                {downloadedItem === 'portfolio' ? (
                                  <Check size={14} className="text-emerald-600" />
                                ) : (
                                  <ImageIcon size={14} />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="font-display text-[13px] font-semibold text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                                  {downloadedItem === 'portfolio' ? 'Portfolio Saved' : 'Graphic Portfolio'}
                                </div>
                                <div className="font-sans text-[11px] text-[#777777]">
                                  Brand Identity &amp; Visuals (PDF)
                                </div>
                              </div>
                            </button>
                          </motion.div>
                        )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 4-Column Live Metrics Strip */ }
      <div className="relative z-30 pointer-events-auto mt-16 sm:mt-24 lg:mt-32 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 sm:gap-x-8 sm:gap-y-12">
        {stats.map((item, idx) => (
          <AnimatedStatCard key={item.label} item={item} index={idx} />
        ))}
      </div>
      </div >
    </section >
  );
  }
