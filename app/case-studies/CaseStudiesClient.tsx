'use client';

import Image from 'next/image';
import { ArrowUpRight, GitHub } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import { EditorialDivider, EditorialEyebrow } from '@/components/motion/Primitives';
import { caseStudies } from '@/data/caseStudies';

export default function CaseStudiesClient() {
  return (
    <EditorialPageShell
      eyebrowPrimary="ENGINEERING DEEP DIVES"
      eyebrowSecondary="ARCHITECTURE"
      titleLines={['Production Case', 'Studies & Outcomes']}
      description="Architectural breakdowns across agentic AI systems, real-time RAG pipelines, and full-stack software shipped to production."
      stat={{ value: caseStudies.length, label: 'Detailed Breakdowns' }}
    >
      {/* Quick Jump Index Pills */}
      <div className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-black/[0.08]">
        {caseStudies.map((cs, idx) => (
          <a
            key={cs.slug}
            href={`#study-${cs.slug}`}
            className="rounded-full bg-[#F5F5F5] hover:bg-[#0B0B0B] text-[#444444] hover:text-white border border-black/[0.06] px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors"
          >
            0{idx + 1}. {cs.title}
          </a>
        ))}
      </div>

      {/* Editorial Breakdown Stack */}
      <AnimatedContent
        distance={42}
        blur={8}
        duration={0.85}
        stagger={0.12}
        ease="power3.out"
        threshold={0.1}
        className="space-y-12"
      >
        {caseStudies.map((cs, idx) => (
          <article
            key={cs.slug}
            id={`study-${cs.slug}`}
            className="scroll-mt-24 rounded-2xl bg-[#F5F5F5] border border-black/[0.07] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Left Column: Title, Metric, Frame, Actions */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <EditorialEyebrow primary={`CASE 0${idx + 1}`} className="mb-0" />
                    {cs.outcomeMetric && (
                      <span className="rounded-full bg-[#FF492D]/12 text-[#FF492D] px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.12em]">
                        {cs.outcomeMetric}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display font-medium text-[28px] sm:text-[36px] leading-[1.06] tracking-[-0.03em] text-[#0B0B0B]">
                    {cs.title}
                  </h2>

                  <div className="relative aspect-[16/10] w-full rounded-[8px] overflow-hidden mt-6 bg-black/5 border border-black/[0.08] group">
                    <Image
                      src={cs.image}
                      alt={cs.title}
                      fill
                      unoptimized={cs.image.startsWith('http')}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {cs.liveUrl && (
                    <a
                      href={cs.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0B] hover:bg-[#FF492D] text-white px-5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors group"
                    >
                      <span>View Project</span>
                      <ArrowUpRight
                        size={13}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  )}
                  {cs.githubUrl && (
                    <a
                      href={cs.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-black/15 hover:border-black/40 px-4 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0B0B0B] transition-colors"
                    >
                      <GitHub size={13} className="text-[#FF492D]" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Problem / Build / Outcome */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  <div>
                    <div className="font-label text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FF492D] mb-2">
                      01 / Problem Statement
                    </div>
                    <p className="font-sans text-[14.5px] text-[#3A3A3A] leading-[1.65]">
                      {cs.problem}
                    </p>
                  </div>

                  <EditorialDivider />

                  <div>
                    <div className="font-label text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FF492D] mb-2">
                      02 / Engineering Build
                    </div>
                    <p className="font-sans text-[14.5px] text-[#3A3A3A] leading-[1.65]">
                      {cs.build}
                    </p>
                  </div>

                  <EditorialDivider />

                  <div>
                    <div className="font-label text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#FF492D] mb-2">
                      03 / Measured Outcome
                    </div>
                    <p className="font-sans text-[14.5px] font-medium text-[#0B0B0B] leading-[1.65]">
                      {cs.outcome}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-3">
                  {cs.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white border border-black/[0.08] px-3 py-1 font-label text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#444444]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </AnimatedContent>
    </EditorialPageShell>
  );
}
