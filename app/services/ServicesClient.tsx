'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle, Code, Cpu, Layers, Zap } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import BorderGlow from '@/components/motion/BorderGlow';
import PixelCard from '@/components/motion/PixelCard';
import {
  EditorialDivider,
  EditorialEyebrow,
  EditorialFadeUp,
  EditorialIconPop,
  MaskedLines,
} from '@/components/motion/Primitives';

interface DetailedService {
  num: string;
  tag: string;
  title: string;
  description: string;
  idealFor: string;
  timeline: string;
  scope: string[];
  stack: string[];
  icon: typeof Cpu;
}

const detailedServices: DetailedService[] = [
  {
    num: '01',
    tag: 'AI Engineering',
    title: 'Agentic AI & RAG Systems',
    description:
      'Autonomous AI employees, tool-calling agents, and production RAG pipelines designed to reason, plan, and execute complex multi-channel business workflows reliably.',
    idealFor: 'Startups, SaaS Teams & Operations Leaders',
    timeline: '2–5 Weeks',
    scope: [
      'Custom multi-agent orchestration & Model Context Protocol (MCP) tool servers',
      'Hybrid vector + semantic retrieval pipelines with Qdrant & Neon pgvector',
      'Dual-approval human-in-the-loop safeguards & guardrailed evaluation',
      'Bilingual & domain-specific AI assistants across web, email & WhatsApp',
    ],
    stack: ['OpenAI Agents SDK', 'Gemini API', 'Claude', 'Groq', 'LangChain', 'Qdrant', 'Python'],
    icon: Cpu,
  },
  {
    num: '02',
    tag: 'Software Architecture',
    title: 'Full-Stack Web Platforms',
    description:
      'Spec-driven Next.js, TypeScript, FastAPI, and PostgreSQL applications engineered for sub-second speed, clean REST/RPC APIs, secure authentication, and effortless scale.',
    idealFor: 'Founders, Digital Businesses & Enterprise Portals',
    timeline: '2–6 Weeks',
    scope: [
      'App Router Next.js 14/15 frontends with responsive editorial UI & state management',
      'FastAPI / Node.js backends with JWT, Better Auth, and role-based access control',
      'Serverless PostgreSQL schemas with Neon, SQLModel, and optimized queries',
      'E-commerce checkouts, dashboards, admin portals & automated CI/CD deploys',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Neon', 'Tailwind CSS'],
    icon: Code,
  },
  {
    num: '03',
    tag: 'Visual Craft',
    title: 'Brand Identity & UI Systems',
    description:
      'Memorable brand visual identities, custom logo marks, typography systems, and high-craft interactive interfaces combining MITI graphic training with modern frontend motion.',
    idealFor: 'New Ventures, Rebrands & Creative Digital Products',
    timeline: '1–3 Weeks',
    scope: [
      'Primary & secondary logo systems, color architecture & typography pairing',
      'Comprehensive brand guidelines & print/social media visual kits',
      'Interactive Figma UI prototypes, design tokens & reusable component systems',
      'Framer Motion, GSAP & WebGL/Three.js choreography for standout web experiences',
    ],
    stack: ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'Framer Motion', 'GSAP', 'Three.js'],
    icon: Layers,
  },
  {
    num: '04',
    tag: 'Scale & Conversion',
    title: 'AI Automation & Technical SEO',
    description:
      'End-to-end operational automations, structured SEO/GEO architecture, and embedded portfolio or sales assistants that turn site visitors into qualified conversations.',
    idealFor: 'Growing Brands, Agencies & Solopreneurs',
    timeline: '1–3 Weeks',
    scope: [
      'Cross-app workflow automation connecting CRM, Gmail, Slack, LinkedIn & WhatsApp',
      'JSON-LD Schema.org, OpenGraph, sitemap & Core Web Vitals optimization',
      'AI-powered search visibility (GEO) and technical performance auditing',
      'Custom embedded conversational agents trained on your product knowledge base',
    ],
    stack: ['Python', 'Next.js SEO', 'Structured Data', 'Webhooks', 'Cloudflare', 'Vercel'],
    icon: Zap,
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Spec',
    copy: 'We define exact scope, user journeys, data contracts, and technical constraints upfront so nothing gets lost in ambiguity.',
  },
  {
    step: '02',
    title: 'Architecture & Design',
    copy: 'I blueprint the database schema, AI tool graph, and visual Figma system before writing production code.',
  },
  {
    step: '03',
    title: 'Iterative Sprint Build',
    copy: 'Fast weekly milestones with deployed preview builds, regular async check-ins, and early working software validation.',
  },
  {
    step: '04',
    title: 'Launch & Handoff',
    copy: 'Clean documentation, type-safe repositories, production monitoring, and smooth post-launch optimization.',
  },
];

export default function ServicesClient() {
  return (
    <EditorialPageShell
      eyebrowPrimary="CAPABILITIES"
      eyebrowSecondary="SERVICES & SOLUTIONS"
      titleLines={['Systems Built', 'For Real Impact']}
      description="End-to-end software architecture, autonomous AI workflows, and brand identity systems crafted for founders, startups, and teams worldwide."
      stat={{ value: 4, label: 'Core Practice Areas' }}
      headerExtra={
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FF492D] hover:bg-[#ff5d43] text-white px-5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] transition-all"
          >
            <span>Book a Consultation</span>
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-4 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-white/90 hover:bg-white hover:text-[#0B0B0B] transition-all"
          >
            <span>View Case Studies</span>
          </Link>
        </div>
      }
    >
      {/* ─── Detailed 2x2 Services Grid (Hover to Black + PixelCard Effect) ─── */}
      <AnimatedContent
        distance={40}
        blur={8}
        scale={0.98}
        duration={0.85}
        stagger={0.09}
        ease="power3.out"
        threshold={0.08}
        className="grid grid-cols-1 lg:grid-cols-2 gap-7"
      >
        {detailedServices.map((service, idx) => {
          const Icon = service.icon;
          return (
            <PixelCard
              key={service.num}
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
              radius={20}
              clickPulse
              intro
              introDelay={idx * 90}
              className="w-full h-full border border-black/[0.06] hover:border-[#0B0B0B] transition-colors duration-300"
            >
              <article className="p-7 sm:p-9 w-full h-full flex flex-col justify-between gap-7">
                <div>
                  {/* Top Meta Row */}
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
                      <span className="w-11 h-11 rounded-full bg-white group-hover:bg-[#FF492D] border border-black/[0.08] group-hover:border-[#FF492D] flex items-center justify-center transition-colors duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
                        <Icon
                          size={17}
                          className="text-[#0B0B0B] group-hover:text-white transition-colors"
                        />
                      </span>
                    </EditorialIconPop>
                  </div>

                  {/* Title & Overview */}
                  <h2 className="font-display text-[26px] sm:text-[30px] font-medium leading-[1.12] tracking-[-0.025em] text-[#0B0B0B] group-hover:text-white transition-colors">
                    {service.title}
                  </h2>

                  <p className="mt-3 font-sans text-[14.5px] text-[#555555] group-hover:text-white/75 leading-[1.65] transition-colors">
                    {service.description}
                  </p>

                  {/* Ideal For & Timeline Strip */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-black/[0.03] group-hover:bg-white/[0.05] border border-black/[0.05] group-hover:border-white/[0.08] p-3.5 transition-colors">
                    <div>
                      <div className="font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C] group-hover:text-white/50 transition-colors">
                        Best Suited For
                      </div>
                      <div className="mt-0.5 font-sans text-[12.5px] font-medium text-[#1F1F1F] group-hover:text-white/90 transition-colors">
                        {service.idealFor}
                      </div>
                    </div>
                    <div>
                      <div className="font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C] group-hover:text-white/50 transition-colors">
                        Typical Delivery
                      </div>
                      <div className="mt-0.5 font-sans text-[12.5px] font-semibold text-[#FF492D]">
                        {service.timeline}
                      </div>
                    </div>
                  </div>

                  {/* Scope Checklist */}
                  <ul className="mt-6 space-y-2.5">
                    {service.scope.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={14}
                          className="text-[#FF492D] shrink-0 mt-1"
                        />
                        <span className="font-sans text-[13px] text-[#333333] group-hover:text-white/80 leading-[1.55] transition-colors">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Action Footer */}
                <div className="pt-5 border-t border-black/[0.08] group-hover:border-white/[0.12] space-y-4 transition-colors">
                  <div className="flex flex-wrap gap-1.5">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white/90 group-hover:bg-white/[0.08] border border-black/[0.08] group-hover:border-white/[0.12] px-2.5 py-1 font-label text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#444444] group-hover:text-white/85 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors"
                    >
                      <span>Start This Engagement</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </PixelCard>
          );
        })}
      </AnimatedContent>

      {/* ─── Spec-Driven Delivery Workflow ─── */}
      <section className="mt-20 sm:mt-28 pt-14 border-t border-black/[0.08]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <EditorialEyebrow primary="WORKFLOW" secondary="HOW WE BUILD" />
            <MaskedLines
              lines={['Spec-Driven From', 'Concept to Launch']}
              className="font-display font-medium text-[clamp(30px,4vw,52px)] leading-[1.04] tracking-[-0.03em] text-[#0B0B0B]"
            />
          </div>
          <EditorialFadeUp delay={0.12} className="max-w-sm">
            <p className="font-sans text-[13.5px] text-[#666666] leading-[1.6]">
              Clear milestones, transparent communication, and production-ready code from day one.
            </p>
          </EditorialFadeUp>
        </div>

        <EditorialDivider className="mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((item) => (
            <BorderGlow
              key={item.step}
              backgroundColor="#F5F5F5"
              borderRadius={16}
              glowColor="10 100 58"
              colors={['#FF492D', '#ff7b5f', '#ffb8a8']}
              glowRadius={24}
              glowIntensity={0.55}
              edgeSensitivity={22}
              fillOpacity={0.18}
              className="h-full"
            >
              <div className="p-6 flex flex-col justify-between gap-5 h-full">
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                  Step {item.step}
                </span>
                <div>
                  <h3 className="font-display text-[19px] font-semibold text-[#0B0B0B] tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-[13px] text-[#555555] leading-[1.6]">
                    {item.copy}
                  </p>
                </div>
              </div>
            </BorderGlow>
          ))}
        </div>
      </section>

      {/* ─── Bottom Project Invite Banner ─── */}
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
              lines={['Have a scope in mind?', "Let's ship it together."]}
              className="font-display text-[26px] sm:text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-white"
            />
            <p className="mt-2 font-sans text-[13.5px] text-white/60">
              Share your requirements and receive a technical roadmap and estimate within 24 hours.
            </p>
          </div>

          <Link
            href="/contact"
            className="group shrink-0 inline-flex items-center gap-2.5 rounded-full bg-[#FF492D] hover:bg-[#ff5d43] text-white px-6 py-3 font-label text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-all"
          >
            <span>Get In Touch</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </BorderGlow>
    </EditorialPageShell>
  );
}
