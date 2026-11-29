'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import BorderGlow from '@/components/motion/BorderGlow';
import TechIcon from '@/components/shared/TechIcon';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  MaskedLines,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';
import { tools, toolCategories, Tool } from '@/data/tools';

function EditorialToolCard({ tool, index }: { tool: Tool; index: number }) {
  return (
    <a
      href={tool.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-[14px] h-full focus:outline-none"
    >
      <BorderGlow
        backgroundColor="#F5F5F5"
        borderRadius={14}
        glowColor="10 100 58"
        colors={['#FF492D', '#ff7b5f', '#ffb8a8']}
        glowRadius={22}
        glowIntensity={0.55}
        edgeSensitivity={20}
        fillOpacity={0.18}
        className="h-full"
      >
        <div className="p-5 flex flex-col justify-between gap-4 h-full">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-white border border-black/[0.08] flex items-center justify-center shrink-0 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <TechIcon title={tool.title} size={22} className="w-5.5 h-5.5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-[16px] font-semibold text-[#0B0B0B] group-hover:text-[#FF492D] tracking-[-0.015em] transition-colors truncate">
                  {tool.title}
                </h3>
                <p className="font-sans text-[12px] text-[#777777] transition-colors truncate">
                  {tool.description}
                </p>
              </div>
            </div>
            <ArrowUpRight
              size={14}
              className="text-[#8C8C8C] group-hover:text-[#FF492D] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>

          {/* Animated Proficiency Bar */}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex-1 h-1.5 rounded-full bg-black/[0.08] overflow-hidden transition-colors">
              <motion.div
                className="h-full rounded-full bg-[#FF492D]"
                initial={{ width: 0 }}
                whileInView={{ width: `${tool.proficiency * 10}%` }}
                viewport={VIEWPORT_OPTS}
                transition={{ duration: 0.65, delay: Math.min(index * 0.04, 0.3), ease: EDITORIAL_EASE }}
              />
            </div>
            <span className="font-label text-[10px] font-semibold uppercase tracking-[0.08em] text-[#777777] tabular-nums transition-colors">
              {tool.proficiency}/10
            </span>
          </div>
        </div>
      </BorderGlow>
    </a>
  );
}

const dailyWorkflowTools = [
  'VS Code',
  'Cursor',
  'GitHub',
  'ChatGPT',
  'Claude Code',
  'Notion',
  'Figma',
  'PowerShell',
];

export default function ToolsClient() {
  const [activeCat, setActiveCat] = useState<string>('all');

  const visibleCategories =
    activeCat === 'all'
      ? toolCategories
      : toolCategories.filter((c) => c.key === activeCat);

  return (
    <EditorialPageShell
      eyebrowPrimary="CAPABILITIES"
      eyebrowSecondary="TECH STACK"
      titleLines={['Crafted With', 'Modern Weapons']}
      description="Frameworks, AI orchestration SDKs, databases, and design suites I rely on daily to build scalable systems."
      stat={{ value: tools.length, label: 'Production Technologies' }}
    >
      {/* Category Filter Bar */}
      <div className="mb-12 space-y-5">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCat('all')}
            className={`rounded-full px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
              activeCat === 'all'
                ? 'bg-[#0B0B0B] text-white'
                : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E5E5E5] hover:text-[#0B0B0B]'
            }`}
          >
            All Categories
          </button>
          {toolCategories.map((cat) => {
            const active = activeCat === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCat(cat.key)}
                className={`rounded-full px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
                  active
                    ? 'bg-[#FF492D] text-white'
                    : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E5E5E5] hover:text-[#0B0B0B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
        <EditorialDivider />
      </div>

      {/* Grouped Categories */}
      <div className="space-y-16">
        {visibleCategories.map((category) => {
          const categoryTools = tools.filter((t) => t.category === category.key);
          if (categoryTools.length === 0) return null;

          return (
            <section key={category.key}>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <EditorialEyebrow primary={category.key.toUpperCase()} className="mb-2" />
                  <h2 className="font-display text-[26px] sm:text-[32px] font-medium text-[#0B0B0B] tracking-[-0.025em]">
                    {category.label}
                  </h2>
                </div>
                <span className="rounded-full bg-[#FF492D]/12 text-[#FF492D] px-3 py-1 font-label text-[10.5px] font-semibold uppercase tracking-[0.1em]">
                  {categoryTools.length} Tools
                </span>
              </div>

              <AnimatedContent
                key={`${activeCat}-${category.key}`}
                distance={28}
                blur={6}
                scale={0.97}
                duration={0.7}
                stagger={0.04}
                ease="power3.out"
                trigger={activeCat === 'all' ? 'scroll' : 'mount'}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {categoryTools.map((tool, idx) => (
                  <EditorialToolCard key={`${category.key}-${tool.title}`} tool={tool} index={idx} />
                ))}
              </AnimatedContent>
            </section>
          );
        })}
      </div>

      {/* Daily Workflow Card */}
      <section className="mt-20 pt-14 border-t border-black/[0.08]">
        <div className="rounded-2xl bg-[#0B0B0B] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-lg">
            <EditorialEyebrow primary="WORKFLOW" secondary="EVERYDAY SETUP" className="mb-3" />
            <MaskedLines
              lines={['Daily Command', 'Environment']}
              className="font-display text-[28px] sm:text-[36px] font-medium leading-[1.05] tracking-[-0.03em] text-white"
            />
            <p className="mt-3 font-sans text-[13.5px] text-white/60 leading-[1.6]">
              The core editors, AI pair programmers, and design tools powering my everyday build workflow.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:max-w-md">
            {dailyWorkflowTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-white/[0.07] border border-white/[0.12] hover:border-[#FF492D] px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
