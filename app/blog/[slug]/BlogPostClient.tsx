'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Clock } from 'react-feather';
import EditorialPageShell from '@/components/layout/PageShell';
import { EDITORIAL_EASE, EditorialDivider, VIEWPORT_OPTS } from '@/components/motion/Primitives';
import { blogPosts, BlogPost } from '@/data/blog';

function parseInline(text: string): ReactNode[] {
  // Matches **bold**, *italic*, `code`, [link](url)
  const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#0B0B0B]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) {
      return (
        <em key={idx} className="italic text-[#111111]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-black/[0.06] border border-black/[0.08] px-1.5 py-0.5 font-mono text-[0.88em] text-[#FF492D] font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FF492D] hover:underline font-medium"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

function MarkdownBody({ content }: { content: string }) {
  const text = content.replace(/\r\n/g, '\n');
  const sections = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-4 font-sans text-[16px] sm:text-[17px] leading-[1.8] text-[#2C2C2C]">
      {sections.map((section, sIdx) => {
        if (section.startsWith('```') && section.endsWith('```')) {
          const inner = section.slice(3, -3).replace(/^[a-z]*\n/, '').trim();
          return (
            <pre
              key={sIdx}
              className="my-6 overflow-x-auto rounded-xl bg-[#0E0E11] text-[#E0E0E0] p-4 sm:p-5 font-mono text-[12.5px] sm:text-[13.5px] leading-[1.6] border border-white/[0.08] shadow-sm"
            >
              <code>{inner}</code>
            </pre>
          );
        }

        const lines = section.split('\n');
        const elements: ReactNode[] = [];
        let currentList: { type: 'ul' | 'ol'; items: string[] } | null = null;
        let currentParagraph: string[] = [];

        const flushList = () => {
          if (currentList) {
            if (currentList.type === 'ul') {
              elements.push(
                <ul key={`ul-${elements.length}`} className="my-4 space-y-2.5 pl-1">
                  {currentList.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-3">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#FF492D] shrink-0" />
                      <span className="flex-1 leading-[1.7]">{parseInline(item)}</span>
                    </li>
                  ))}
                </ul>
              );
            } else {
              elements.push(
                <ol key={`ol-${elements.length}`} className="my-4 space-y-2.5 pl-1">
                  {currentList.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-3">
                      <span className="mt-0.5 font-label font-semibold text-[11px] text-[#FF492D] shrink-0">
                        {String(iIdx + 1).padStart(2, '0')}.
                      </span>
                      <span className="flex-1 leading-[1.7]">{parseInline(item)}</span>
                    </li>
                  ))}
                </ol>
              );
            }
            currentList = null;
          }
        };

        const flushParagraph = () => {
          if (currentParagraph.length > 0) {
            const pText = currentParagraph.join(' ').trim();
            if (pText) {
              elements.push(
                <p key={`p-${elements.length}`} className="my-4 leading-[1.8]">
                  {parseInline(pText)}
                </p>
              );
            }
            currentParagraph = [];
          }
        };

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();

          if (!line) {
            flushParagraph();
            flushList();
            continue;
          }

          if (line.startsWith('## ')) {
            flushParagraph();
            flushList();
            elements.push(
              <h2
                key={`h2-${elements.length}`}
                className="pt-8 pb-2 font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#0B0B0B]"
              >
                {line.slice(3)}
              </h2>
            );
            continue;
          }

          if (line.startsWith('### ')) {
            flushParagraph();
            flushList();
            elements.push(
              <h3
                key={`h3-${elements.length}`}
                className="pt-7 pb-1.5 font-display text-[22px] sm:text-[25px] font-semibold tracking-[-0.02em] text-[#0B0B0B]"
              >
                {line.slice(4)}
              </h3>
            );
            continue;
          }

          if (line.startsWith('#### ')) {
            flushParagraph();
            flushList();
            elements.push(
              <h4
                key={`h4-${elements.length}`}
                className="pt-5 pb-1 font-display text-[18px] sm:text-[20px] font-semibold tracking-[-0.015em] text-[#0B0B0B]"
              >
                {line.slice(5)}
              </h4>
            );
            continue;
          }

          if (/^[-*]\s+/.test(line)) {
            flushParagraph();
            const itemText = line.replace(/^[-*]\s+/, '');
            if (!currentList || currentList.type !== 'ul') {
              flushList();
              currentList = { type: 'ul', items: [itemText] };
            } else {
              currentList.items.push(itemText);
            }
            continue;
          }

          if (/^\d+\.\s+/.test(line)) {
            flushParagraph();
            const itemText = line.replace(/^\d+\.\s+/, '');
            if (!currentList || currentList.type !== 'ol') {
              flushList();
              currentList = { type: 'ol', items: [itemText] };
            } else {
              currentList.items.push(itemText);
            }
            continue;
          }

          if (line.startsWith('> ')) {
            flushParagraph();
            flushList();
            elements.push(
              <blockquote
                key={`quote-${elements.length}`}
                className="my-5 border-l-2 border-[#FF492D] pl-4 sm:pl-5 italic text-[#444444] text-[15.5px] sm:text-[16.5px]"
              >
                {parseInline(line.slice(2))}
              </blockquote>
            );
            continue;
          }

          if (line.startsWith('**') && line.endsWith('**') && !line.slice(2, -2).includes('**')) {
            flushParagraph();
            flushList();
            elements.push(
              <h3
                key={`bhead-${elements.length}`}
                className="pt-6 pb-1 font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#0B0B0B]"
              >
                {line.slice(2, -2)}
              </h3>
            );
            continue;
          }

          if (currentList) {
            flushList();
          }
          currentParagraph.push(line);
        }

        flushParagraph();
        flushList();

        return <div key={sIdx}>{elements}</div>;
      })}
    </div>
  );
}

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <EditorialPageShell
      eyebrowPrimary="JOURNAL ENTRY"
      eyebrowSecondary={`${post.date.toUpperCase()} • ${post.readTime.toUpperCase()} READ`}
      titleLines={[post.title]}
      titleClassName="font-display font-medium text-white text-[clamp(30px,4.5vw,56px)] leading-[1.08] tracking-[-0.03em]"
      headerMaxWidth="w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl"
      description={post.summary}
      backHref="/blog"
      backLabel="All Articles"
      headerExtra={
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
            <Calendar size={13} className="text-[#FF492D]" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-white/75">
            <Clock size={13} className="text-[#FF492D]" />
            {post.readTime} read
          </span>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#FF492D]/15 border border-[#FF492D]/35 px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FF8E6B]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      }
      headerAside={
        <div className="shrink-0 rounded-2xl border border-white/[0.1] bg-white/[0.03] backdrop-blur-md p-6 min-w-[270px] shadow-[0_12px_32px_rgba(0,0,0,0.3)]">
          <div className="flex items-center gap-3.5">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#FF492D]/50 bg-[#141414] shrink-0 shadow-[0_0_16px_rgba(255,73,45,0.25)]">
              <Image src="/hero/my-image.png" alt="Ali Askari" fill className="object-cover" />
            </div>
            <div>
              <div className="font-display font-semibold text-[15px] text-white flex items-center gap-1.5">
                <span>Ali Askari</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
              </div>
              <div className="font-sans text-[11.5px] text-white/60">
                Agentic AI & Brand Designer
              </div>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-label text-white/70">
            <span className="tracking-[0.12em] uppercase">Pace</span>
            <span className="text-[#FF492D] font-semibold uppercase tracking-wider">{post.readTime}</span>
          </div>
        </div>
      }
    >
      <article className="max-w-[820px] mx-auto">
        {/* Hero Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#EAEAEA] border border-black/[0.08] mb-10 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.12)]"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            unoptimized={post.image.startsWith('http')}
            sizes="(max-width: 768px) 100vw, 820px"
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Structured Editorial Body */}
        <MarkdownBody content={post.body || post.summary} />

        {/* Share & Connect */}
        <EditorialDivider className="w-full h-px bg-black/[0.08] my-12" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="font-sans text-[14px] text-[#666666]">
            Enjoyed this engineering note? Connect with Ali across channels:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'X', href: 'https://x.com/aliaskaridev' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aliaskaridev' },
              { label: 'GitHub', href: 'https://github.com/AliAskariGithub' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#F2F2F2] hover:bg-[#0B0B0B] text-[#0B0B0B] hover:text-white px-4 py-2 font-label text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-colors"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>

        {/* Related Reading */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-black/[0.08]">
            <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF492D] mb-6">
              Continue Reading
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                >
                  <Link
                    href={`/blog/${item.slug}`}
                    className="group block rounded-xl bg-[#F5F5F5] border border-black/[0.06] hover:border-[#FF492D]/40 p-5 transition-colors"
                  >
                    <div className="font-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C8C8C]">
                      {item.date} • {item.readTime} read
                    </div>
                    <h4 className="mt-2 font-display text-[18px] font-medium text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                      {item.title}
                    </h4>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </article>
    </EditorialPageShell>
  );
}
