'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import { EditorialDivider, EditorialEyebrow } from '@/components/motion/Primitives';
import { blogPosts } from '@/data/blog';

export default function BlogClient() {
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const allTags = useMemo(() => {
    const set = new Set<string>(['All']);
    blogPosts.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const filteredPosts = useMemo(() => {
    if (selectedTag === 'All') return blogPosts;
    return blogPosts.filter((p) => p.tags?.includes(selectedTag));
  }, [selectedTag]);

  const leadPost = filteredPosts[0];
  const restPosts = filteredPosts.slice(1);

  return (
    <EditorialPageShell
      eyebrowPrimary="JOURNAL"
      eyebrowSecondary="ENGINEERING NOTES"
      titleLines={['AI, Architecture', '& Design Thinking']}
      description="Notes from shipping autonomous AI systems, full-stack Next.js and FastAPI software, and design craft."
      stat={{ value: blogPosts.length, label: 'Published Articles' }}
    >
      {/* Tag Filter Pills */}
      <div className="mb-10 space-y-5">
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full px-4 py-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
                  active
                    ? 'bg-[#0B0B0B] text-white'
                    : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E5E5E5] hover:text-[#0B0B0B]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
        <EditorialDivider />
      </div>

      {/* Lead Featured Article */}
      {leadPost && (
        <Link href={`/blog/${leadPost.slug}`} className="group block mb-14">
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-[#F5F5F5] border border-black/[0.06] hover:border-[#FF492D]/40 p-6 sm:p-8 transition-colors">
            <div className="lg:col-span-6 relative aspect-[16/10] rounded-xl overflow-hidden bg-black/5">
              <Image
                src={leadPost.image}
                alt={leadPost.title}
                fill
                unoptimized={leadPost.image.startsWith('http')}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                priority
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between gap-5 py-1">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <EditorialEyebrow primary="FEATURED NOTE" className="mb-0" />
                  <span className="font-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8C8C8C]">
                    {leadPost.date} • {leadPost.readTime} read
                  </span>
                </div>

                <h2 className="font-display text-[28px] sm:text-[34px] font-medium leading-[1.12] tracking-[-0.03em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                  {leadPost.title}
                </h2>

                <p className="mt-3 font-sans text-[14.5px] text-[#555555] leading-[1.65]">
                  {leadPost.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/[0.08]">
                <div className="flex flex-wrap gap-1.5">
                  {leadPost.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white border border-black/[0.08] px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.06em] text-[#444444]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                  <span>Read Article</span>
                  <ArrowUpRight
                    size={13}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </span>
              </div>
            </div>
          </article>
        </Link>
      )}

      {/* Remaining Posts Grid */}
      {restPosts.length > 0 && (
        <AnimatedContent
          key={`grid-${selectedTag}`}
          distance={36}
          blur={8}
          wipe="up"
          duration={0.85}
          stagger={0.1}
          ease="power3.out"
          trigger={selectedTag === 'All' ? 'scroll' : 'mount'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {restPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <article className="h-full flex flex-col justify-between pt-5 border-t border-black/[0.1]">
                <div>
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EAEAEA] mb-4">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      unoptimized={post.image.startsWith('http')}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex items-center justify-between font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C]">
                    <span>{post.date}</span>
                    <span>{post.readTime} read</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[21px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                    {post.title}
                  </h3>

                  <p className="mt-2 font-sans text-[13.5px] text-[#666666] leading-[1.58] line-clamp-3">
                    {post.summary}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                  <span>Read Article</span>
                  <ArrowUpRight
                    size={13}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </span>
              </article>
            </Link>
          ))}
        </AnimatedContent>
      )}
    </EditorialPageShell>
  );
}
