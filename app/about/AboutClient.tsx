'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code,
  Cpu,
  Download,
  Feather,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
} from 'react-feather';
import { BiRocket } from 'react-icons/bi';
import EditorialPageShell from '@/components/layout/PageShell';
import CountUp from '@/components/motion/CountUp';
import AnimatedContent from '@/components/motion/AnimatedContent';
import PixelCard from '@/components/motion/PixelCard';

const Lanyard = dynamic(() => import('@/components/motion/Lanyard'), { ssr: false });
import { ScrollParagraphReveal, TextToken } from '@/components/motion/ScrollTextReveal';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialIconPop,
  MaskedLines,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';

const p1: TextToken[] = [
  {
    text: "My journey in engineering accelerated in 2023 at GIAIC (Governor Sindh IT Initiative), immersing myself in modern software architecture, Python, and the foundational mechanics of artificial intelligence. What started as disciplined study rapidly developed into building production platforms — learning through hands-on development, deploying systems, and constantly pushing into advanced frontiers like ",
  },
  {
    text: 'FDE (Forward Deployed Engineering) and Autonomous Agent Workflows.',
    highlight: 'accent',
  },
];

const p2: TextToken[] = [
  { text: "I've always straddled two worlds: the systems-thinking world of " },
  { text: 'Agentic AI & Full-Stack Development', highlight: 'ink' },
  { text: ', and the visual, human-centered world of ' },
  { text: 'Brand & Graphic Design', highlight: 'ink' },
  { text: ". In 2025, I formalized my visual craft at Memon Industrial and Technical Institute (MITI), refining typography, branding systems, and design precision. This dual track ensures every system I build is both architecturally robust and aesthetically memorable." },
];

const p3: TextToken[] = [
  { text: "Right now, I'm deep in " },
  { text: 'agentic AI systems', highlight: 'accent' },
  {
    text: " — building autonomous assistants and workflows that don't just respond to commands, but reason, plan, and execute using models from OpenAI, Groq, Gemini, and Claude. In design, I earned 4th Position in Pakistan at the National Level Competition World Shanghai 2026 in Islamabad, competing among the top designers in the nation.",
  },
];

const p4: TextToken[] = [
  { text: 'At GIAIC, I was selected as ' },
  { text: 'Lead Student & Peer Mentor', highlight: 'ink' },
  {
    text: ' to teach and guide fellow students through Python, web development, and AI fundamentals. Teaching solidified my engineering depth — translating complex distributed architectures into intuitive, actionable code.',
  },
];

const metrics = [
  { target: 15, suffix: '+', label: 'Projects Shipped', detail: 'Production web platforms & AI builds' },
  { target: 10, suffix: '+', label: 'Agentic Flows', detail: 'Autonomous multi-channel workflows' },
  { target: 40, suffix: '+', label: 'Brand Systems', detail: '4th Position — World Shanghai 2026 (National)' },
  { target: 3, suffix: '+', label: 'Years Crafting', detail: 'Engineering & visual craft since 2023' },
];

const pillars = [
  {
    icon: Cpu,
    label: 'Primary Role',
    title: 'Agentic AI Engineering',
    copy: 'Designing reasoning loops, RAG tutors, and multi-channel execution bots built with Python, OpenAI SDK, Groq, and MCP agents.',
  },
  {
    icon: Code,
    label: 'Primary Role',
    title: 'Full-Stack Platforms',
    copy: 'End-to-end Next.js, TypeScript, FastAPI & PostgreSQL platforms engineered for speed, low latency, and effortless scale.',
  },
  {
    icon: Layers,
    label: 'Secondary Role',
    title: 'Brand & Graphic Design',
    copy: 'Purposeful visual identities, logos, and typography systems developed through formal training at MITI and national recognition.',
  },
  {
    icon: Globe,
    label: 'Delivery',
    title: 'End-to-End Execution',
    copy: 'Transforming technical specifications into fast, production-ready digital products with zero compromise on quality.',
  },
];

export default function AboutClient() {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadedItem, setDownloadedItem] = useState<'resume' | 'portfolio' | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const downloadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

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
    window.setTimeout(() => setDownloadedItem(null), 3200);
    setIsDownloadOpen(false);
  };

  return (
    <EditorialPageShell
      eyebrowPrimary="ABOUT ALI"
      eyebrowSecondary="STORY & PHILOSOPHY"
      titleLines={['Engineer,', 'Builder & Designer.']}
      description="18-year-old Agentic AI Engineer & Full-Stack Developer, and Brand Designer — blending deep software architecture with visual brand precision from Karachi."
      stat={{ value: 3, suffix: '+ YRS', label: 'Building Since 2023' }}
      headerExtra={
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF492D] hover:bg-[#ff5d43] text-white px-5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] transition-all"
          >
            <span>Start a Conversation</span>
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Download Dropdown */}
          <div className="relative z-30" ref={downloadRef}>
            <button
              type="button"
              onClick={() => setIsDownloadOpen((prev) => !prev)}
              aria-expanded={isDownloadOpen}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-4 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90 hover:bg-white hover:text-[#0B0B0B] transition-all group"
            >
              <Download size={13} className="text-[#FF492D] group-hover:text-[#0B0B0B]" />
              <span>Download</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-300 ${isDownloadOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>

            <AnimatePresence>
              {isDownloadOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="absolute left-0 top-full mt-2 z-50 min-w-[260px] rounded-2xl bg-[#141416] border border-white/15 p-1.5 shadow-[0_20px_48px_rgba(0,0,0,0.75)] backdrop-blur-xl"
                >
                  <button
                    type="button"
                    onClick={() => handleDownload('/resume.pdf', 'Ali_Askari_Resume.pdf', 'resume')}
                    className="w-full flex items-center gap-3 rounded-xl p-2.5 text-left hover:bg-white/[0.08] transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/[0.06] group-hover:bg-[#FF492D]/20 flex items-center justify-center text-[#FF492D] shrink-0 transition-colors">
                      {downloadedItem === 'resume' ? <Check size={14} className="text-emerald-400" /> : <FileText size={14} />}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-[13px] font-semibold text-white group-hover:text-[#FF492D] transition-colors">
                        {downloadedItem === 'resume' ? 'Resume Saved' : 'Resume'}
                      </div>
                      <div className="font-sans text-[11px] text-white/55">
                        AI &amp; Full-Stack CV (PDF)
                      </div>
                    </div>
                  </button>

                  <div className="w-full h-px bg-white/10 my-1" />

                  <button
                    type="button"
                    onClick={() =>
                      handleDownload('/Portfolio - Graphics.pdf', 'Ali_Askari_Graphic_Portfolio.pdf', 'portfolio')
                    }
                    className="w-full flex items-center gap-3 rounded-xl p-2.5 text-left hover:bg-white/[0.08] transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/[0.06] group-hover:bg-[#FF492D]/20 flex items-center justify-center text-[#FF492D] shrink-0 transition-colors">
                      {downloadedItem === 'portfolio' ? <Check size={14} className="text-emerald-400" /> : <ImageIcon size={14} />}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-[13px] font-semibold text-white group-hover:text-[#FF492D] transition-colors">
                        {downloadedItem === 'portfolio' ? 'Portfolio Saved' : 'Graphic Portfolio'}
                      </div>
                      <div className="font-sans text-[11px] text-white/55">
                        Brand Identity &amp; Visuals (PDF)
                      </div>
                    </div>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      }
    >
      <div className="relative">
        {/* Full-Width Interactive 3D Lanyard attached directly to top edge of #page-surface (non-sticky) */}
        <div className="pointer-events-none absolute -top-12 sm:-top-16 sm:-left-16 right-0 w-full z-20 h-[390px] sm:h-[480px] lg:h-[780px]">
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
              strapLength={isMobile ? 0.14 : 0.12}
              size={isMobile ? 0.75 : 0.43}
              metal="graphite"
              breeze={isMobile ? 0 : 0.45}
              interactive
              intro
            />
          </div>
        </div>

        <div className="relative z-10 pointer-events-none">
          {/* ─── Top Editorial Portrait Spacer + Scroll Scrub Story ─── */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:self-stretch">
              <div className="h-[340px] sm:h-[400px] w-full max-w-[360px] mx-auto lg:mx-0" aria-hidden="true" />

              <div className="lg:sticky lg:top-24">
                <div className="mt-3 max-w-[360px] mx-auto lg:mx-0 flex items-center justify-between font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
                  <span className="inline-flex items-center gap-1.5 text-[#0B0B0B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
                    Ali Askari
                  </span>
                  <span>Karachi, Pakistan</span>
                </div>

                {/* Highlight Badges */}
                <div className="mt-6 max-w-[360px] mx-auto lg:mx-0 space-y-2.5">
                  {[
                    { icon: BiRocket, text: 'Agentic AI & Full-Stack @ GIAIC (2023)' },
                    { icon: Feather, text: '4th Position — National World Shanghai 2026' },
                    { icon: Layers, text: 'Graphic Design @ MITI (2025)' },
                    { icon: Code, text: 'Lead Student & Peer Mentor @ GIAIC' },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.text}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_OPTS}
                      transition={{ delay: idx * 0.08, duration: 0.5, ease: EDITORIAL_EASE }}
                      className="flex items-center gap-3 rounded-lg bg-[#F5F5F5] border border-black/[0.06] px-3.5 py-2.5"
                    >
                      <EditorialIconPop delay={idx * 0.08 + 0.05}>
                        <item.icon size={15} className="text-[#FF492D] shrink-0" />
                      </EditorialIconPop>
                      <span className="font-sans text-[12.5px] font-medium text-[#222222]">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Scroll Narrative */}
            <div className="lg:col-span-8 space-y-8">
              <EditorialEyebrow primary="NARRATIVE" secondary="BACKGROUND" />
              <ScrollParagraphReveal tokens={p1} variant="light" />
              <EditorialDivider />
              <ScrollParagraphReveal tokens={p2} variant="light" />
              <EditorialDivider />
              <ScrollParagraphReveal tokens={p3} variant="light" />
              <EditorialDivider />
              <ScrollParagraphReveal tokens={p4} variant="light" />
            </div>
          </section>

          {/* ─── Live CountUp Strip ─── */}
          <section className="relative z-30 pointer-events-auto mt-20 sm:mt-28 pt-14 border-t border-black/[0.08]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {metrics.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ delay: idx * 0.07, duration: 0.6, ease: EDITORIAL_EASE }}
                >
                  <div className="font-display font-medium text-[38px] sm:text-[48px] leading-[1.06] tracking-[-0.03em] text-[#0B0B0B] tabular-nums">
                    <CountUp
                      from={0}
                      to={m.target}
                      suffix={m.suffix}
                      mode="roll"
                      easing="spring"
                      duration={1.6}
                      delay={idx * 0.08}
                      trigger="view"
                      replayOnHover
                    />
                  </div>
                  <div className="mt-2 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FF492D]">
                    {m.label}
                  </div>
                  <p className="mt-1 font-sans text-[12.5px] text-[#777777] leading-[1.5]">
                    {m.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ─── 4-Pillar Capabilities Grid ─── */}
          <section className="relative z-30 pointer-events-auto mt-20 sm:mt-28 pt-14 border-t border-black/[0.08]">
            <div className="mb-12">
              <EditorialEyebrow primary="CAPABILITIES" secondary="FOUR PILLARS" />
              <MaskedLines
                lines={['Where Code Meets', 'Creative Identity']}
                className="font-display font-medium text-[clamp(30px,4vw,52px)] leading-[1.04] tracking-[-0.03em] text-[#0B0B0B]"
              />
            </div>

            <AnimatedContent
              distance={40}
              blur={8}
              duration={0.85}
              stagger={0.08}
              ease="power3.out"
              threshold={0.12}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {pillars.map((pillar, idx) => (
                <PixelCard
                  key={pillar.title}
                  theme="light"
                  colors={['#ffbeaf', '#ff451f', '#ff2d00']}
                  glowColor="#f97316"
                  shape="square"
                  origin="pointer"
                  gap={8}
                  pixelSize={3.4}
                  speed={50}
                  revealDuration={800}
                  spotlight={0.5}
                  glow={0.5}
                  opacity={0.22}
                  fade={0.7}
                  trigger="hover"
                  radius={16}
                  clickPulse
                  intro
                  introDelay={idx * 90}
                  className="w-full h-full border border-black/[0.06] hover:border-[#FF492D]/35 transition-colors"
                >
                  <div className="p-7 w-full h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-label text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                          {pillar.label}
                        </span>
                        <span className="w-9 h-9 rounded-full bg-white border border-black/[0.08] group-hover:border-[#FF492D]/40 flex items-center justify-center transition-colors">
                          <pillar.icon size={15} className="text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors" />
                        </span>
                      </div>
                      <h3 className="font-display text-[22px] font-semibold text-[#0B0B0B] group-hover:text-[#FF492D] tracking-[-0.02em] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-[14px] text-[#555555] leading-[1.6]">
                        {pillar.copy}
                      </p>
                    </div>
                  </div>
                </PixelCard>
              ))}
            </AnimatedContent>
          </section>
        </div>
      </div>
    </EditorialPageShell>
  );
}
