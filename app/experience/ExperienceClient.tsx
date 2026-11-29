'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Award, CheckCircle, Plus, Star } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialIconPop,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';
import { experiences } from '@/data/experience';
import { achievements } from '@/data/achievements';

export default function ExperienceClient() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  return (
    <EditorialPageShell
      eyebrowPrimary="TIMELINE"
      eyebrowSecondary="EXPERIENCE & HONORS"
      titleLines={['Roles, Agency', '& Mentorship']}
      description="From mentoring developers at GIAIC to building freelance web platforms and shipping production AI systems globally."
      stat={{ value: experiences.length, label: 'Leadership & Engineering Roles' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Honors Summary */}
        <aside className="lg:col-span-4 space-y-6">
          <div>
            <EditorialEyebrow primary="RECOGNITION" secondary="HONORS" className="mb-2" />
            <p className="font-sans text-[13.5px] text-[#666666] leading-[1.6]">
              National awards, engineering certifications, and leadership milestones alongside core roles.
            </p>
          </div>

          <AnimatedContent
            distance={32}
            blur={6}
            duration={0.8}
            stagger={0.08}
            ease="power3.out"
            threshold={0.1}
            className="space-y-3"
          >
            {achievements.map((ach) => (
              <div
                key={ach.title}
                className="rounded-xl bg-[#F5F5F5] border border-black/[0.06] hover:border-[#FF492D]/35 p-4 transition-colors"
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
                    <span className="font-display text-[14px] font-semibold text-[#0B0B0B]">
                      {ach.title}
                    </span>
                  </div>
                  <span className="font-label text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8C8C8C] shrink-0">
                    {ach.year}
                  </span>
                </div>
                <p className="font-sans text-[12px] text-[#666666] mt-1.5 leading-[1.5]">
                  {ach.issuer} — {ach.description}
                </p>
              </div>
            ))}
          </AnimatedContent>
        </aside>

        {/* Right Interactive Timeline Accordion */}
        <div className="lg:col-span-8">
          <EditorialDivider className="w-full h-px bg-black/[0.08]" />
          {experiences.map((exp, idx) => {
            const isOpen = expandedIdx === idx;
            return (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_OPTS}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="py-7"
              >
                <button
                  type="button"
                  onClick={() => setExpandedIdx(isOpen ? null : idx)}
                  className="w-full text-left flex items-start justify-between gap-4 group"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-display text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                        {exp.role}
                      </span>
                      <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF492D]">
                        @{exp.company}
                      </span>
                    </div>
                    <p className="font-sans text-[13.5px] text-[#666666] leading-[1.6] mt-2 max-w-[660px]">
                      {exp.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 pt-1">
                    <span className="hidden sm:inline font-label text-[11px] font-medium uppercase tracking-[0.08em] text-[#8C8C8C] tabular-nums">
                      {exp.date}
                    </span>
                    <EditorialIconPop delay={idx * 0.08 + 0.1}>
                      <span
                        className={`w-8 h-8 rounded-full bg-[#F2F2F2] group-hover:bg-[#0B0B0B] text-[#0B0B0B] group-hover:text-white flex items-center justify-center transition-all duration-300 ${
                          isOpen ? 'rotate-45 bg-[#0B0B0B] text-white' : ''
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
                        <ul className="space-y-2.5">
                          {exp.achievements.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 font-sans text-[13px] text-[#444444]"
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
                          className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FF492D] hover:underline shrink-0"
                        >
                          <span>Verify Link</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <EditorialDivider delay={idx * 0.05} className="w-full h-px bg-black/[0.08] mt-7" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </EditorialPageShell>
  );
}
