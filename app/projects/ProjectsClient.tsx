'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Search,
  X as CloseIcon,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import { EditorialDivider, EditorialEyebrow } from '@/components/motion/Primitives';
import { projects, Project } from '@/data/projects';

const categories = ['All', 'Development', 'Design', 'AI & Automation', 'Full-Stack', 'Education'] as const;

const categoryMap: Record<string, string[]> = {
  'AI & Automation': ['AI', 'Automation', 'Groq AI', 'Llama-3.3', 'OpenAI', 'RAG', 'AI Agents', 'Gemini AI', 'AI Chatbot'],
  'Full-Stack': ['Next.js', 'Next.js 15', 'Next.js 14', 'FastAPI', 'TypeScript', 'REST API', 'PostgreSQL', 'React', 'React 19'],
  Education: ['Education', 'Docusaurus', 'Learning', 'Python'],
};

export default function ProjectsClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!galleryProject) return;
    const total = galleryProject.gallery?.length ?? 1;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGalleryProject(null);
      if (e.key === 'ArrowRight') setSlideIdx((p) => (p + 1) % total);
      if (e.key === 'ArrowLeft') setSlideIdx((p) => (p - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryProject]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags?.some((tag) => tag.toLowerCase().includes(q));

      if (selectedCategory === 'All') return matchesSearch;
      if (selectedCategory === 'Development') return matchesSearch && project.category === 'development';
      if (selectedCategory === 'Design') return matchesSearch && project.category === 'design';

      const targetTags = categoryMap[selectedCategory] || [];
      return matchesSearch && Boolean(project.tags?.some((tag) => targetTags.includes(tag)));
    });
  }, [searchQuery, selectedCategory]);

  const openProject = (project: Project) => {
    if (project.gallery && project.gallery.length > 0) {
      setGalleryProject(project);
      setSlideIdx(0);
    } else if (project.href) {
      window.open(project.href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <EditorialPageShell
      eyebrowPrimary="PORTFOLIO ARCHIVE"
      eyebrowSecondary="ALL WORKS"
      titleLines={['Selected Builds', '& Design Systems']}
      description="Full-stack web applications, autonomous AI agents, RAG tutors, and national-award-winning brand identities."
      stat={{ value: projects.length, label: 'Shipped Projects' }}
    >
      {/* Floating Burnt-Orange Hover Badge matching homepage Selected Works */}
      <motion.div
        aria-hidden="true"
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: hoverLabel ? 1 : 0, opacity: hoverLabel ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="fixed z-50 pointer-events-none hidden md:flex items-center justify-center w-[72px] h-[72px] rounded-full bg-[#FF492D] text-white font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-center leading-[1.25] whitespace-pre-line shadow-[0_10px_28px_rgba(255,73,45,0.4)]"
      >
        <span>{hoverLabel}</span>
      </motion.div>

      {/* Search & Category Controls */}
      <div className="space-y-5 mb-10">
        <div className="relative">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by title, technology, or domain (e.g. FastAPI, RAG, Branding)..."
            className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-[#F5F5F5] border border-black/[0.08] focus:border-[#FF492D] focus:bg-white focus:outline-none font-sans text-[14px] text-[#0B0B0B] placeholder:text-[#8C8C8C] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] hover:text-[#0B0B0B]"
            >
              <CloseIcon size={16} />
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
                    active
                      ? 'bg-[#0B0B0B] text-white'
                      : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E5E5E5] hover:text-[#0B0B0B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C8C8C]">
            Showing {filteredProjects.length} of {projects.length}
          </span>
        </div>

        <EditorialDivider />
      </div>

      {/* Results Grid */}
      {filteredProjects.length > 0 ? (
        <AnimatedContent
          key={`${selectedCategory}-${searchQuery}`}
          distance={34}
          blur={8}
          scale={0.97}
          duration={0.75}
          stagger={0.05}
          ease="power3.out"
          trigger="mount"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {filteredProjects.map((project) => {
            const isGallery = Boolean(project.gallery && project.gallery.length > 0);
            return (
              <article
                key={project.title}
                onClick={() => openProject(project)}
                onMouseEnter={() => setHoverLabel(isGallery ? 'VIEW\nSLIDES' : 'VIEW\nWORK')}
                onMouseLeave={() => setHoverLabel(null)}
                className="group cursor-pointer md:cursor-none rounded-xl bg-[#F5F5F5] border border-black/[0.06] hover:border-[#FF492D]/45 overflow-hidden transition-colors flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEAEA]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized={project.image.startsWith('http')}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-1.5 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 font-label text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0B]">
                    {project.category === 'design'
                      ? `${project.gallery?.length ?? 1} Slides`
                      : 'Web & AI'}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-[19px] font-semibold text-[#0B0B0B] tracking-[-0.02em] group-hover:text-[#FF492D] transition-colors">
                        {project.title}
                      </h2>
                      <ArrowUpRight
                        size={16}
                        className="text-[#8C8C8C] group-hover:text-[#FF492D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                      />
                    </div>
                    <p className="mt-2 font-sans text-[13px] text-[#666666] leading-[1.55] line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/[0.06]">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white border border-black/[0.08] px-2.5 py-0.5 font-label text-[10px] font-medium uppercase tracking-[0.06em] text-[#555555]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </AnimatedContent>
      ) : (
        <div className="py-20 text-center">
          <EditorialEyebrow primary="NO MATCHES" className="justify-center mb-3" />
          <p className="font-display text-[24px] text-[#0B0B0B]">No projects matched that filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-5 inline-flex items-center rounded-full bg-[#0B0B0B] hover:bg-[#FF492D] text-white px-5 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox for Graphic Design Collections */}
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
                <p className="font-sans text-xs text-white/60 mt-0.5">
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
                  setSlideIdx((p) => (p - 1 + galleryProject.gallery!.length) % galleryProject.gallery!.length)
                }
                className="absolute left-2 sm:left-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF492D] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="relative w-full h-[65vh]">
                <Image
                  src={galleryProject.gallery[slideIdx]}
                  alt={`${galleryProject.title} slide ${slideIdx + 1}`}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                aria-label="Next slide"
                onClick={() =>
                  setSlideIdx((p) => (p + 1) % galleryProject.gallery!.length)
                }
                className="absolute right-2 sm:right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF492D] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-2 overflow-x-auto pb-1 max-w-4xl mx-auto"
            >
              {galleryProject.gallery.map((thumb, idx) => (
                <button
                  key={thumb + idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`relative w-14 h-10 rounded overflow-hidden shrink-0 border-2 transition-all ${
                    idx === slideIdx ? 'border-[#FF492D] opacity-100 scale-105' : 'border-transparent opacity-45 hover:opacity-80'
                  }`}
                >
                  <Image src={thumb} alt={`Thumb ${idx + 1}`} fill unoptimized className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </EditorialPageShell>
  );
}
