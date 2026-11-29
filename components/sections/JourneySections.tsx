'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle,
  Plus,
  Star,
} from 'react-feather';
import { caseStudies } from '@/data/caseStudies';
import { experiences } from '@/data/experience';
import { achievements } from '@/data/achievements';
import { tools, toolCategories, Tool } from '@/data/tools';
import AnimatedContent from '@/components/motion/AnimatedContent';
import BorderGlow from '@/components/motion/BorderGlow';
import TechIcon from '@/components/shared/TechIcon';
import { IoReloadSharp } from 'react-icons/io5';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialFadeUp,
  EditorialIconPop,
  MaskedLines,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';

function ToolBadge({ tool, blurred = false }: { tool: Tool; blurred?: boolean }) {
  const inner = (
    <div className="flex items-center gap-3.5 px-4 py-3.5">
      <div className="w-8 h-8 rounded-[5px] bg-white border border-white/20 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105 shadow-sm">
        <TechIcon title={tool.title} size={20} className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-display text-[14px] font-semibold text-white group-hover:text-[#FF492D] transition-colors truncate">
          {tool.title}
        </div>
        <div className="font-sans text-[11px] text-white/55 group-hover:text-white/80 transition-colors truncate">
          {tool.description}
        </div>
      </div>
    </div>
  );

  if (blurred) {
    return (
      <div
        aria-hidden="true"
        className="rounded-[10px] bg-[#121214] border border-white/[0.08] blur-[4px] opacity-40 pointer-events-none select-none"
      >
        {inner}
      </div>
    );
  }

  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-[10px] focus:outline-none"
    >
      <BorderGlow
        backgroundColor="#121214"
        borderRadius={10}
        glowColor="10 100 58"
        colors={['#ff2d00', '#ff451f', '#ffdcd4']}
        glowRadius={22}
        glowIntensity={0.85}
        edgeSensitivity={18}
        fillOpacity={0.25}
      >
        {inner}
      </BorderGlow>
    </a>
  );
}

export default function EditorialJourneyAndCraft() {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [expandedExpIdx, setExpandedExpIdx] = useState<number | null>(0);
  const [activeToolCat, setActiveToolCat] = useState<string>('frontend');

  const stackToolsRef = useRef<HTMLElement>(null);
  const { scrollYProgress: stackProgress } = useScroll({
    target: stackToolsRef,
    offset: ['start end', 'start start'],
  });

  const smoothStack = useSpring(stackProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.0005,
  });

  // Experience & Honors recedes softly in depth ONLY as Tech Stack enters after Experience is complete
  const expScale = useTransform(smoothStack, [0, 1], [1, 0.95]);
  const expOpacity = useTransform(smoothStack, [0, 0.85, 1], [1, 0.8, 0.5]);
  const expY = useTransform(smoothStack, [0, 1], ['0%', '4%']);
  const expScrimOpacity = useTransform(smoothStack, [0, 1], [0, 0.28]);
  // Top corners of rising black Tech Stack panel round cleanly while sliding up, settling flush
  const toolsRadius = useTransform(smoothStack, [0, 0.85, 1], [44, 32, 0]);

  const activeCase = caseStudies[activeCaseIdx];
  const filteredTools = tools.filter((t) => t.category === activeToolCat).slice(0, 12);

  return (
    <div className="bg-[#FDFDFD] text-[#0B0B0B]">
      {/* ─── CASE STUDIES ─── */}
      <section
        id="case-studies"
        className="min-h-screen flex flex-col justify-center border-t border-black/[0.08] py-20 sm:py-28 lg:py-32"
      >
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <EditorialEyebrow primary="CASE STUDIES" secondary="DEEP DIVES" />
              <MaskedLines
                lines={['Architecture in', 'Real Production']}
                className="font-display font-medium text-[clamp(36px,4.8vw,64px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
              />
            </div>

            <EditorialFadeUp delay={0.14} className="self-start md:self-auto">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] hover:bg-[#0B0B0B] text-[#0B0B0B] hover:text-white px-5 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] font-semibold transition-all duration-300 group"
              >
                <span>All Case Studies</span>
                <EditorialIconPop delay={0.2}>
                  <ArrowUpRight
                    size={14}
                    className="text-[#FF492D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </EditorialIconPop>
              </Link>
            </EditorialFadeUp>
          </div>

          {/* Interactive Switcher Pills */}
          <EditorialFadeUp delay={0.1} className="flex flex-wrap gap-2 mb-8">
            {caseStudies.map((cs, idx) => (
              <button
                key={cs.slug}
                type="button"
                onClick={() => setActiveCaseIdx(idx)}
                className={`rounded-full px-4 py-2 font-label text-[11px] uppercase tracking-[0.06em] font-semibold transition-all duration-300 ${idx === activeCaseIdx
                  ? 'bg-[#0B0B0B] text-white'
                  : 'bg-[#F3F3F3] text-[#666666] hover:bg-[#E7E7E7] hover:text-[#0B0B0B]'
                  }`}
              >
                0{idx + 1}. {cs.title}
              </button>
            ))}
          </EditorialFadeUp>

          {/* Active Case Study Editorial Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_OPTS}
            transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              >
                <BorderGlow
                  backgroundColor="#F5F5F5"
                  borderRadius={16}
                  glowColor="10 100 58"
                  colors={['#FF492D', '#ff7b5f', '#ffb8a8']}
                  glowRadius={28}
                  glowIntensity={0.55}
                  edgeSensitivity={24}
                  fillOpacity={0.18}
                  animated
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 p-5 sm:p-10">
                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                      <div>
                        {activeCase.outcomeMetric && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={VIEWPORT_OPTS}
                            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                            className="inline-block rounded-full bg-[#FF492D]/10 text-[#FF492D] px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.14em] mb-4"
                          >
                            {activeCase.outcomeMetric}
                          </motion.span>
                        )}
                        <h3 className="font-display font-medium text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#0B0B0B]">
                          {activeCase.title}
                        </h3>
                        <div className="relative aspect-[16/10] w-full rounded-[6px] overflow-hidden mt-6 bg-black/5 border border-black/[0.08] group">
                          <Image
                            src={activeCase.image}
                            alt={activeCase.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            unoptimized={activeCase.image.startsWith('http')}
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        {activeCase.liveUrl && (
                          <a
                            href={activeCase.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0B] hover:bg-[#FF492D] text-white px-5 py-2.5 font-label text-[11px] uppercase tracking-[0.08em] font-semibold transition-colors group"
                          >
                            <span>View Project</span>
                            <ArrowUpRight
                              size={13}
                              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </a>
                        )}
                        <Link
                          href="/case-studies"
                          className="inline-flex items-center gap-2 rounded-full border border-black/15 hover:border-black/40 px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0B0B0B] transition-colors"
                        >
                          <span>Read Breakdown</span>
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                      <div className="grid grid-cols-1 gap-6">
                        <div>
                          <div className="font-label font-semibold text-[10.5px] uppercase tracking-[0.16em] text-[#FF492D] mb-2">
                            01 / Problem
                          </div>
                          <p className="font-sans text-[14px] text-[#3A3A3A] leading-[1.6]">
                            {activeCase.problem}
                          </p>
                          <EditorialDivider delay={0.1} className="w-full h-px bg-black/[0.08] mt-5" />
                        </div>

                        <div>
                          <div className="font-label font-semibold text-[10.5px] uppercase tracking-[0.16em] text-[#FF492D] mb-2">
                            02 / Engineering Build
                          </div>
                          <p className="font-sans text-[14px] text-[#3A3A3A] leading-[1.6]">
                            {activeCase.build}
                          </p>
                          <EditorialDivider delay={0.18} className="w-full h-px bg-black/[0.08] mt-5" />
                        </div>

                        <div>
                          <div className="font-label font-semibold text-[10.5px] uppercase tracking-[0.16em] text-[#FF492D] mb-2">
                            03 / Measured Outcome
                          </div>
                          <p className="font-sans text-[14px] font-medium text-[#0B0B0B] leading-[1.6]">
                            {activeCase.outcome}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {activeCase.technologies.map((tech, idx) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_OPTS}
                            transition={{ duration: 0.4, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                            className="rounded-full bg-white border border-black/[0.08] px-3 py-1 font-label font-medium text-[10.5px] uppercase tracking-[0.06em] text-[#444444]"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </BorderGlow>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── EXPERIENCE & TECH STACK PARALLAX DECK ─── */}
      <div className="relative">
        {/* Experience & Honors: scrolls completely into view with generous bottom spacing before Tech Stack rises */}
        <section
          id="experience"
          className="relative z-10 bg-[#FDFDFD] border-t border-black/[0.08] pt-20 sm:pt-28 lg:pt-32 pb-36 sm:pb-44 lg:pb-52"
        >
          <motion.div
            style={{ scale: expScale, opacity: expOpacity, y: expY }}
            className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 will-change-transform origin-bottom"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Intro Column */}
              <div className="lg:col-span-4">
                <EditorialEyebrow primary="EXPERIENCE" secondary="TIMELINE" />
                <MaskedLines
                  lines={['Experience', '& Honors']}
                  className="font-display font-medium text-[clamp(34px,4.2vw,54px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
                />
                <EditorialFadeUp delay={0.15}>
                  <p className="mt-5 font-sans text-[13px] text-[#8C8C8C] leading-[1.55] max-w-[320px]">
                    From mentoring developers at GIAIC to building freelance platforms and shipping autonomous AI pipelines for global clients.
                  </p>
                </EditorialFadeUp>

                {/* Recognition Highlight Cards with GSAP Stagger + Blur Reveal */}
                <AnimatedContent
                  id="achievements"
                  distance={36}
                  blur={6}
                  duration={0.85}
                  stagger={0.09}
                  ease="power3.out"
                  threshold={0.12}
                  className="mt-8 space-y-3"
                >
                  {achievements.map((ach) => (
                    <div
                      key={ach.title}
                      className="rounded-[6px] bg-[#F5F5F5] border border-black/[0.06] p-4 transition-colors hover:border-[#FF492D]/35"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {ach.icon === 'award' ? (
                            <Award size={14} className="text-[#FF492D] shrink-0" />
                          ) : ach.icon === 'certification' ? (
                            <CheckCircle size={14} className="text-[#FF492D] shrink-0" />
                          ) : (
                            <Star size={14} className="text-[#FF492D] shrink-0" />
                          )}
                          <span className="font-display text-[13px] font-semibold text-[#0B0B0B]">
                            {ach.title}
                          </span>
                        </div>
                        <span className="font-label font-semibold text-[10px] tracking-[0.08em] text-[#8C8C8C] shrink-0">
                          {ach.year}
                        </span>
                      </div>
                      <p className="font-sans text-[11px] text-[#8C8C8C] mt-1.5 leading-[1.45]">
                        {ach.issuer} — {ach.description}
                      </p>
                    </div>
                  ))}
                </AnimatedContent>
              </div>

              {/* Right Interactive Experience Rows */}
              <div className="lg:col-span-8">
                <EditorialDivider className="w-full h-px bg-black/[0.08]" />
                {experiences.map((exp, idx) => {
                  const isOpen = expandedExpIdx === idx;
                  return (
                    <motion.div
                      key={`${exp.company}-${exp.role}`}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_OPTS}
                      transition={{ duration: 0.6, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                      className="py-6 sm:py-7"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedExpIdx(isOpen ? null : idx)}
                        className="w-full text-left flex items-start justify-between gap-4 group"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-[18px] sm:text-[22px] font-display font-medium tracking-[-0.02em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                              {exp.role}
                            </span>
                            <span className="font-label font-semibold text-[11px] uppercase tracking-[0.12em] text-[#FF492D]">
                              @{exp.company}
                            </span>
                          </div>
                          <p className="font-sans text-[13px] text-[#666666] leading-[1.55] mt-2 max-w-[640px]">
                            {exp.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0 pt-1">
                          <span className="hidden sm:inline font-label font-medium text-[11px] uppercase tracking-[0.08em] text-[#8C8C8C] tabular-nums">
                            {exp.date}
                          </span>
                          <EditorialIconPop delay={idx * 0.08 + 0.12}>
                            <span
                              className={`w-8 h-8 rounded-full bg-[#F2F2F2] group-hover:bg-[#0B0B0B] text-[#0B0B0B] group-hover:text-white flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-45 bg-[#0B0B0B] text-white' : ''
                                }`}
                            >
                              <Plus size={14} />
                            </span>
                          </EditorialIconPop>
                        </div>
                      </button>

                      <AnimatePresence>
                        {isOpen && exp.achievements && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                              <ul className="space-y-2">
                                {exp.achievements.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-2.5 font-sans text-[12px] sm:text-[13px] text-[#444444]"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D] mt-1.5 shrink-0" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                              <a
                                href={exp.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-label font-semibold text-[11px] uppercase tracking-[0.12em] text-[#FF492D] hover:underline shrink-0"
                              >
                                <span>Verify Link</span>
                                <ArrowUpRight size={13} />
                              </a>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <EditorialDivider delay={idx * 0.06} className="w-full h-px bg-black/[0.08] mt-6 sm:mt-7" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Subtle depth scrim over Experience while Tech Stack stacks over it */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: expScrimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black z-20"
          />
        </section>

        {/* Rising Stacking Card Layer: TECH STACK */}
        <motion.section
          ref={stackToolsRef}
          id="tools"
          data-cursor-bg="dark"
          style={{
            borderTopLeftRadius: toolsRadius,
            borderTopRightRadius: toolsRadius,
          }}
          className="relative z-20 min-h-screen flex flex-col justify-center bg-[#000000] text-white border-t border-white/[0.16] shadow-[0_-32px_100px_rgba(0,0,0,0.65)] py-20 sm:py-28 lg:py-32 will-change-transform"
        >
          <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
            {/* Tools Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <EditorialEyebrow primary="TECH STACK" secondary="CAPABILITIES" />
                <MaskedLines
                  lines={['Crafted With', 'Modern Weapons']}
                  className="font-display font-medium text-[clamp(34px,4.5vw,58px)] leading-[1.03] tracking-[-0.035em] text-white"
                />
              </div>

              <EditorialFadeUp delay={0.14} className="self-start md:self-auto">
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] hover:bg-[#FF492D] border border-white/[0.12] hover:border-[#FF492D] text-white px-5 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] font-semibold transition-all duration-300 group"
                >
                  <span>Explore Full Stack ({tools.length})</span>
                  <EditorialIconPop delay={0.2}>
                    <ArrowRight
                      size={14}
                      className="text-[#FF492D] group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5"
                    />
                  </EditorialIconPop>
                </Link>
              </EditorialFadeUp>
            </div>

            {/* Category Filter Tabs */}
            <EditorialFadeUp delay={0.08} className="flex flex-wrap gap-2 mb-8">
              {toolCategories.map((cat) => {
                const active = activeToolCat === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveToolCat(cat.key)}
                    className={`rounded-full px-3 sm:px-4 py-1.5 font-label text-[10.5px] sm:text-[11px] uppercase tracking-[0.08em] font-semibold transition-all duration-300 ${active
                      ? 'bg-[#FF492D] text-white'
                      : 'bg-white/[0.07] border border-white/[0.08] text-white/65 hover:bg-white/[0.14] hover:text-white'
                      }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </EditorialFadeUp>

            {/* Tools Grid (Rows 1-2 crisp, Row 3 blurred preview) + Load More CTA */}
            <div className="relative">
              <AnimatedContent
                key={activeToolCat}
                distance={32}
                blur={8}
                scale={0.96}
                duration={0.75}
                stagger={0.05}
                ease="power3.out"
                threshold={0.12}
                trigger={activeToolCat === 'frontend' ? 'scroll' : 'mount'}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5"
              >
                {filteredTools.map((tool, idx) => (
                  <ToolBadge
                    key={`${activeToolCat}-${tool.title}`}
                    tool={tool}
                    blurred={idx >= 8}
                  />
                ))}
              </AnimatedContent>

              {filteredTools.length > 8 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#000000]/55 to-[#000000]"
                />
              )}
            </div>

            <EditorialFadeUp delay={0.12} className="mt-8 flex justify-center">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF492D] hover:bg-white text-white hover:text-[#0B0B0B] px-6 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.12em] shadow-[0_12px_32px_-8px_rgba(255,73,45,0.45)] transition-all duration-300 group"
              >
                <span>Load More</span>
                <IoReloadSharp
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </EditorialFadeUp>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
