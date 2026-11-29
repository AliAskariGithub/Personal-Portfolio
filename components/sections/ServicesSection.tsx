'use client';

import Link from 'next/link';
import { ArrowUpRight, Cpu, Layers, Code, Zap } from 'react-feather';
import AnimatedContent from '@/components/motion/AnimatedContent';
import PixelCard from '@/components/motion/PixelCard';
import SectionScrollArc from '@/components/motion/SectionScrollArc';
import {
  EditorialDivider,
  EditorialEyebrow,
  EditorialFadeUp,
  EditorialIconPop,
  MaskedLines,
} from '@/components/motion/Primitives';

interface ServiceItem {
  num: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: typeof Cpu;
}

const services: ServiceItem[] = [
  {
    num: '01',
    tag: 'AI Engineering',
    title: 'Agentic AI & RAG Systems',
    description:
      'Autonomous AI employees, MCP tool-calling agents, and production RAG pipelines built with OpenAI Agents SDK, Gemini, Claude, and Groq.',
    deliverables: ['Multi-Agent Flows', 'Custom RAG', 'MCP Servers'],
    icon: Cpu,
  },
  {
    num: '02',
    tag: 'Software Architecture',
    title: 'Full-Stack Web Platforms',
    description:
      'Spec-driven Next.js, TypeScript, FastAPI, and PostgreSQL applications engineered for low latency, clean APIs, and effortless scale.',
    deliverables: ['Next.js & FastAPI', 'PostgreSQL / Neon', 'Auth & Payments'],
    icon: Code,
  },
  {
    num: '03',
    tag: 'Visual Craft',
    title: 'Brand Identity & UI Systems',
    description:
      'Editorial interfaces, scalable component libraries, GSAP/Motion choreography, and memorable brand identities designed to stand apart.',
    deliverables: ['Brand Systems', 'Figma & Framer', 'Motion & 3D'],
    icon: Layers,
  },
  {
    num: '04',
    tag: 'Scale & Conversion',
    title: 'AI Automation & Technical SEO',
    description:
      'Custom workflow automation, structured SEO architecture, and embedded AI assistants that turn site traffic into booked conversations.',
    deliverables: ['Workflow Automation', 'Technical SEO', 'AI Assistants'],
    icon: Zap,
  },
];

export default function EditorialServicesSection() {
  return (
    <section
      id="services"
      className="relative min-h-screen flex flex-col justify-center bg-[#FDFDFD] text-[#0B0B0B] pt-14 sm:pt-20 pb-20 sm:pb-28 lg:pb-32"
    >
      <SectionScrollArc />
      <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <EditorialEyebrow primary="SERVICES" secondary="WHAT I BUILD" />
            <MaskedLines
              lines={['Systems Built', 'For Real Impact']}
              className="font-display font-medium text-[clamp(36px,5vw,68px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
            />
          </div>

          <EditorialFadeUp delay={0.14} className="max-w-[320px] space-y-4">
            <p className="font-sans text-[13px] sm:text-[14px] text-[#666666] leading-[1.6]">
              From autonomous AI agents to full-stack platforms and visual identities — built end-to-end with engineering precision.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0B] hover:bg-[#FF492D] text-white px-5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 group"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight
                size={13}
                className="text-[#FF492D] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </Link>
          </EditorialFadeUp>
        </div>

        <EditorialDivider className="w-full h-px bg-black/[0.08] mb-10 sm:mb-12" />

        {/* 2x2 Interactive Editorial Service Cards */}
        <AnimatedContent
          distance={40}
          blur={8}
          scale={0.97}
          duration={0.85}
          stagger={0.09}
          ease="power3.out"
          threshold={0.1}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.num}
                href="/services"
                className="block h-full group"
              >
                <PixelCard
                  theme="light"
                  hoverDarkSurface
                  colors={['#ffbeaf', '#ff451f', '#ff2d00']}
                  glowColor="#f97316"
                  shape="square"
                  origin="pointer"
                  gap={8}
                  pixelSize={3.4}
                  speed={50}
                  revealDuration={800}
                  spotlight={0.5}
                  glow={0.55}
                  opacity={0.32}
                  fade={0.7}
                  trigger="hover"
                  radius={18}
                  clickPulse
                  intro
                  introDelay={idx * 90}
                  className="w-full h-full border border-black/[0.06] hover:border-[#0B0B0B] transition-colors duration-300"
                >
                  <div className="p-5 sm:p-9 w-full h-full flex flex-col justify-between gap-6 sm:gap-7">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                            {service.num}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-black/20 group-hover:bg-white/25 transition-colors" />
                          <span className="font-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#777777] group-hover:text-white/60 transition-colors">
                            {service.tag}
                          </span>
                        </div>

                        <EditorialIconPop delay={idx * 0.06}>
                          <span className="w-10 h-10 rounded-full bg-white group-hover:bg-[#FF492D] border border-black/[0.08] group-hover:border-[#FF492D] flex items-center justify-center transition-colors duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                            <Icon
                              size={16}
                              className="text-[#0B0B0B] group-hover:text-white transition-colors"
                            />
                          </span>
                        </EditorialIconPop>
                      </div>

                      <h3 className="font-display text-[24px] sm:text-[28px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0B0B0B] group-hover:text-white transition-colors">
                        {service.title}
                      </h3>

                      <p className="mt-3 font-sans text-[14px] text-[#555555] group-hover:text-white/70 leading-[1.62] transition-colors">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-black/[0.08] group-hover:border-white/[0.12] flex flex-wrap items-center justify-between gap-3 transition-colors">
                      <div className="flex flex-wrap gap-1.5">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-white/90 group-hover:bg-white/[0.08] border border-black/[0.08] group-hover:border-white/[0.12] px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.06em] text-[#444444] group-hover:text-white/85 transition-colors"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="text-[#8C8C8C] group-hover:text-[#FF492D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      />
                    </div>
                  </div>
                </PixelCard>
              </Link>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
