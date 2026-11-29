'use client';

import { useState, useMemo } from 'react';
import { Award, CheckCircle, Star, Users } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import PixelCard from '@/components/motion/PixelCard';
import { EditorialDivider, EditorialIconPop } from '@/components/motion/Primitives';
import { achievements } from '@/data/achievements';

const iconMap = {
  award: Award,
  certification: CheckCircle,
  hackathon: Star,
  recognition: Users,
};

const filterTabs = [
  { id: 'all', label: 'All Honors' },
  { id: 'award', label: 'Awards' },
  { id: 'certification', label: 'Certifications' },
  { id: 'recognition', label: 'Recognition' },
] as const;

export default function AchievementsClient() {
  const [filter, setFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return achievements;
    return achievements.filter((item) => item.icon === filter);
  }, [filter]);

  return (
    <EditorialPageShell
      eyebrowPrimary="MILESTONES"
      eyebrowSecondary="RECOGNITION"
      titleLines={['Awards, Certifications', '& Honors']}
      description="National design accolades, software engineering certifications, and community leadership milestones earned along the journey."
      stat={{ value: achievements.length, label: 'Verified Milestones' }}
    >
      {/* Filter Pills */}
      <div className="mb-10 space-y-5">
        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
                  active
                    ? 'bg-[#0B0B0B] text-white'
                    : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E5E5E5] hover:text-[#0B0B0B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <EditorialDivider />
      </div>

      {/* Achievements Editorial Grid */}
      <AnimatedContent
        key={filter}
        distance={38}
        blur={8}
        tilt={5}
        duration={0.85}
        stagger={0.08}
        ease="power3.out"
        trigger="mount"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {filtered.map((achievement, idx) => {
          const Icon = iconMap[achievement.icon] || Star;
          return (
            <PixelCard
              key={achievement.title}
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
              introDelay={idx * 80}
              className="w-full h-full border border-black/[0.06] hover:border-[#FF492D]/45 transition-colors"
            >
              <article className="p-7 w-full h-full flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <EditorialIconPop delay={idx * 0.05}>
                      <span className="w-11 h-11 rounded-full bg-white border border-black/[0.08] group-hover:bg-[#FF492D] group-hover:border-[#FF492D] flex items-center justify-center transition-colors">
                        <Icon
                          size={18}
                          className="text-[#FF492D] group-hover:text-white transition-colors"
                        />
                      </span>
                    </EditorialIconPop>

                    <span className="rounded-full bg-white border border-black/[0.08] px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555555]">
                      {achievement.year}
                    </span>
                  </div>

                  <h2 className="font-display text-[22px] sm:text-[24px] font-semibold text-[#0B0B0B] tracking-[-0.02em] group-hover:text-[#FF492D] transition-colors">
                    {achievement.title}
                  </h2>

                  {achievement.description && (
                    <p className="mt-2.5 font-sans text-[14px] text-[#555555] leading-[1.6]">
                      {achievement.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between font-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8C8C8C]">
                  <span>{achievement.issuer}</span>
                  <span className="text-[#FF492D]">{achievement.icon}</span>
                </div>
              </article>
            </PixelCard>
          );
        })}
      </AnimatedContent>
    </EditorialPageShell>
  );
}
