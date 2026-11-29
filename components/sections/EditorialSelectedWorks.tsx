'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, X as CloseIcon } from 'react-feather';
import { projects, Project } from '@/data/projects';
import AnimatedContent from '@/components/motion/AnimatedContent';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialIconPop,
  MaskedLines,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';

type FilterTab = 'selected' | 'all' | 'design';

function getAspectClass(index: number): string {
  const mod = index % 3;
  if (mod === 0) return 'aspect-square';
  if (mod === 1) return 'aspect-[4/3]';
  return 'aspect-[4/5]';
}

function getCategoryLabel(project: Project): string {
  if (project.category === 'design') return 'Brand Identity + Slides';
  if (project.tags && project.tags.length >= 2) {
    return `${project.tags[0]} • ${project.tags[1]}`;
  }
  return 'Web Design + Development';
}

function getDateLabel(project: Project): string {
  if (project.category === 'design') return 'Collection';
  if (project.featured) return '2025 – 2026';
  return '2025';
}

export default function EditorialSelectedWorks() {
  const [activeTab, setActiveTab] = useState<FilterTab>('selected');
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.45 });

  const handlePointerMove = (e: React.PointerEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  const displayedProjects = useMemo(() => {
    const designItems = projects.filter((p) => p.category === 'design');
    const devItems = projects.filter((p) => p.category !== 'design');

    if (activeTab === 'design') return designItems;
    if (activeTab === 'all') return projects;
    return [...devItems.slice(0, 6), ...designItems.slice(0, 3)];
  }, [activeTab]);

  useEffect(() => {
    if (!galleryProject || !galleryProject.gallery) return;
    const total = galleryProject.gallery.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGalleryProject(null);
      if (e.key === 'ArrowRight') setSlideIdx((prev) => (prev + 1) % total);
      if (e.key === 'ArrowLeft') setSlideIdx((prev) => (prev - 1 + total) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryProject]);

  const handleCardClick = (project: Project) => {
    if (project.gallery && project.gallery.length > 0) {
      setSlideIdx(0);
      setGalleryProject(project);
      return;
    }
    if (project.href && !project.href.startsWith('#')) {
      window.open(project.href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      id="projects"
      onPointerMove={handlePointerMove}
      className="relative min-h-screen flex flex-col justify-center bg-[#FDFDFD] text-[#0B0B0B] pt-16 sm:pt-24 pb-24 sm:pb-36"
    >
      {/* Floating Orange Circular Hover Cursor Badge */}
      <motion.div
        aria-hidden="true"
        style={{
          left: smoothX,
          top: smoothY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          scale: hoverLabel ? 1 : 0,
          opacity: hoverLabel ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        className="fixed z-50 pointer-events-none hidden md:flex items-center justify-center w-[72px] h-[72px] rounded-full bg-[#FF492D] text-white font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-center leading-[1.25] whitespace-pre-line shadow-[0_10px_28px_rgba(255,73,45,0.4)]"
      >
        <span>{hoverLabel}</span>
      </motion.div>

      <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <EditorialEyebrow primary="WORKS" secondary="SELECTED" />

            <MaskedLines
              lines={['Work that', 'Speaks Louder']}
              className="font-display font-medium text-[clamp(42px,5.6vw,78px)] leading-[1.02] tracking-[-0.035em] text-[#0B0B0B]"
            />
          </div>

          <AnimatedContent
            distance={36}
            direction="horizontal"
            blur={6}
            duration={0.85}
            ease="power3.out"
            threshold={0.15}
            className="max-w-[270px]"
          >
            <p className="text-[12px] sm:text-[13px] text-[#8C8C8C] leading-[1.5]">
              Discover a portfolio where creativity meets engineering impact—shipping bold digital platforms, AI systems &amp; brands.
            </p>
          </AnimatedContent>
        </div>

        {/* Filter Pills + Drawn Hairline */}
        <div className="pb-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_OPTS}
            transition={{ duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-between gap-4 pb-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'selected', label: 'Selected (9)' },
                  { id: 'all', label: `All Works (${projects.length})` },
                  { id: 'design', label: 'Brand & Graphics (3)' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-4 py-1.5 font-label text-[11px] uppercase tracking-[0.08em] font-semibold transition-all duration-300 ${
                      active
                        ? 'bg-[#0B0B0B] text-white'
                        : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E6E6E6] hover:text-[#0B0B0B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-label font-semibold text-[11px] uppercase tracking-[0.12em] text-[#0B0B0B] hover:text-[#FF492D] transition-colors group"
            >
              <span>Full Archive</span>
              <EditorialIconPop delay={0.2}>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </EditorialIconPop>
            </Link>
          </motion.div>

          <EditorialDivider />
        </div>

        {/* Asymmetric 3-Column Staggered Work Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-7 gap-y-12 sm:gap-y-16 items-start">
          {displayedProjects.map((project, idx) => {
            const isGallery = Boolean(project.gallery && project.gallery.length > 0);
            const aspectCls = getAspectClass(idx);
            const rowDelay = (idx % 3) * 0.1;

            return (
              <motion.article
                key={`${activeTab}-${project.title}`}
                data-work-card="true"
                initial={{ opacity: 0, y: 46, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_OPTS}
                transition={{
                  duration: 0.78,
                  delay: rowDelay,
                  ease: EDITORIAL_EASE,
                }}
                onMouseEnter={() =>
                  setHoverLabel(isGallery ? 'VIEW\nSLIDES' : 'VIEW\nWORK')
                }
                onMouseLeave={() => setHoverLabel(null)}
                onClick={() => handleCardClick(project)}
                className="group cursor-pointer md:cursor-none"
              >
                <div
                  className={`relative w-full ${aspectCls} rounded-[6px] overflow-hidden bg-[#F2F2F2] border border-black/[0.06]`}
                >
                  <motion.div
                    initial={{ scale: 1.09 }}
                    whileInView={{ scale: 1 }}
                    viewport={VIEWPORT_OPTS}
                    transition={{ duration: 0.9, delay: rowDelay, ease: EDITORIAL_EASE }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    />
                  </motion.div>

                  <span className="md:hidden absolute bottom-3 right-3 rounded-full bg-[#FF492D] px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    {isGallery ? 'Slides' : 'View'}
                  </span>
                </div>

                {/* Below Thumbnail Meta Row staggered gently after card lands */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.5, delay: rowDelay + 0.12, ease: EDITORIAL_EASE }}
                  className="mt-3.5 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] sm:text-[16px] font-semibold text-[#0B0B0B] tracking-[-0.015em] group-hover:text-[#FF492D] transition-colors truncate">
                      {project.title}
                    </h3>
                    <p className="font-sans text-[11.5px] sm:text-[12px] text-[#8C8C8C] mt-0.5 truncate">
                      {getCategoryLabel(project)}
                    </p>
                  </div>
                  <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-[#8C8C8C] tabular-nums shrink-0 pt-0.5">
                    {getDateLabel(project)}
                  </span>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox for Graphic Portfolio Slide Collections */}
      <AnimatePresence>
        {galleryProject && galleryProject.gallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGalleryProject(null)}
            className="fixed inset-0 z-[120] bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
            >
              <div>
                <p className="font-label font-semibold text-[11px] uppercase tracking-[0.16em] text-[#FF492D]">
                  {galleryProject.title}
                </p>
                <p className="text-xs text-white/60 mt-0.5">
                  Slide {slideIdx + 1} of {galleryProject.gallery.length}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setGalleryProject(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF492D] text-white flex items-center justify-center transition-colors"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 w-full max-w-5xl mx-auto my-4 flex items-center justify-center"
            >
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlideIdx(
                    (prev) =>
                      (prev - 1 + galleryProject.gallery!.length) %
                      galleryProject.gallery!.length
                  )
                }
                className="absolute left-0 sm:-left-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF492D] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="relative w-full h-full max-h-[68vh] rounded-lg overflow-hidden">
                <Image
                  src={galleryProject.gallery[slideIdx]}
                  alt={`${galleryProject.title} — ${slideIdx + 1}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                aria-label="Next slide"
                onClick={() =>
                  setSlideIdx((prev) => (prev + 1) % galleryProject.gallery!.length)
                }
                className="absolute right-0 sm:-right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF492D] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full mx-auto flex gap-2 overflow-x-auto pb-1 scrollbar-thin"
            >
              {galleryProject.gallery.map((thumb, idx) => (
                <button
                  key={thumb}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`relative w-16 h-12 rounded overflow-hidden shrink-0 border-2 transition-all ${
                    idx === slideIdx
                      ? 'border-[#FF492D] opacity-100'
                      : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <Image src={thumb} alt="" fill sizes="64px" className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
