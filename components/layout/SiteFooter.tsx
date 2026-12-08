'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowUp } from 'react-feather';

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Experience', href: '/experience' },
  { label: 'Tools', href: '/tools' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/AliAskariGithub' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aliaskaridev' },
  { label: 'X', href: 'https://x.com/aliaskaridev' },
  { label: 'Instagram', href: 'https://www.instagram.com/aliaskaridev' },
  { label: 'Facebook', href: 'https://www.facebook.com/aliaskaridev' },
];

const WORDMARK_CHARS = ['A', 'L', 'I', '\u00A0', 'A', 'S', 'K', 'A', 'R', 'I'];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Footer({ variant: _variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const footerRef = useRef<HTMLElement>(null);
  const topInView = useInView(footerRef, { once: true, amount: 0.08 });

  const wordmarkRef = useRef<HTMLDivElement>(null);
  const wordmarkInView = useInView(wordmarkRef, { once: true, amount: 0.05 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="site-footer"
      ref={footerRef}
      data-cursor-bg="dark"
      className="relative w-full min-h-fit lg:min-h-screen flex flex-col justify-between bg-[#000000] text-white border-t border-white/[0.08] overflow-hidden"
    >
      <div className="w-full flex-1 max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 lg:px-16 pt-16 sm:pt-24 lg:pt-32 pb-20 sm:pb-8 flex flex-col justify-between">
        {/* ─── Top Two-Column Editorial Split (Matches Footer Section.mp4) ─── */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-14 md:gap-12">
          {/* Left: 2-Line Headline + Dual Outlined Pill CTAs */}
          <div className="max-w-lg">
            <h2 className="font-display font-medium text-[clamp(32px,4.4vw,56px)] leading-[1.08] tracking-[-0.03em] text-white">
              <span className="block overflow-hidden pt-[0.04em] pb-[0.14em] -mt-[0.04em] -mb-[0.14em]">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: '114%', opacity: 0.01 }}
                  animate={topInView ? { y: '0%', opacity: 1 } : { y: '114%', opacity: 0.01 }}
                  transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
                >
                  Let&apos;s start
                </motion.span>
              </span>
              <span className="block overflow-hidden pt-[0.04em] pb-[0.14em] -mt-[0.04em] -mb-[0.14em]">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: '114%', opacity: 0.01 }}
                  animate={topInView ? { y: '0%', opacity: 1 } : { y: '114%', opacity: 0.01 }}
                  transition={{ duration: 0.78, delay: 0.09, ease: EDITORIAL_EASE }}
                >
                  building great AI.
                </motion.span>
              </span>
            </h2>

            {/* Outlined Pill Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={topInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 hover:border-[#FF492D] hover:bg-[#FF492D] px-5 py-2.5 font-label font-medium text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-white transition-all duration-300"
              >
                <span>Book a Call</span>
                <ArrowRight
                  size={12}
                  className="text-white/75 group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href="mailto:syedaliaskarizaidi1@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-white hover:bg-white hover:text-[#0B0B0B] px-5 py-2.5 font-label font-medium text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-white/90 transition-all duration-300"
              >
                <span>Drop an Email</span>
                <span className="text-[#FF492D] group-hover:text-[#FF492D] font-semibold">@</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Vertical Stacked Social Links + Route Navigation */}
          <div className="flex flex-wrap sm:flex-nowrap gap-12 sm:gap-20 md:pr-8 lg:pr-14">
            <ul className="space-y-1.5" aria-label="Social channels">
              {socialLinks.map((item, idx) => (
                <li key={item.label} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%', opacity: 0 }}
                    animate={topInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.16 + idx * 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-sans text-[15px] sm:text-[17px] font-normal text-white/85 hover:text-[#FF492D] transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </motion.div>
                </li>
              ))}
            </ul>

            <nav aria-label="Footer navigation">
              <ul className="space-y-1.5">
                {navLinks.map((item, idx) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: '100%', opacity: 0 }}
                      animate={topInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.2 + idx * 0.05,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        className="inline-block font-sans text-[14px] sm:text-[15px] text-white/50 hover:text-white transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* ─── Giant Staggered Rising Wordmark ("ALI ASKARI") ─── */}
        <div
          ref={wordmarkRef}
          aria-label="Ali Askari"
          className="mt-16 sm:mt-24 lg:mt-28 w-full select-none pt-2 pb-1 overflow-x-clip"
        >
          <div className="flex items-baseline justify-between w-full whitespace-nowrap font-display font-extrabold uppercase text-white tracking-[-0.02em] leading-[1.04] text-[clamp(1.7rem,11.2vw,10.8rem)]">
            {WORDMARK_CHARS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="inline-block overflow-hidden px-[0.06em] -mx-[0.06em] pt-[0.06em] pb-[0.12em] -mt-[0.06em] -mb-[0.12em]"
              >
                <motion.span
                  className={`inline-block will-change-transform transition-colors duration-200 ${
                    char === '\u00A0' ? 'w-[0.22em]' : 'hover:text-[#FF492D]'
                  }`}
                  initial={{ y: '115%' }}
                  animate={wordmarkInView ? { y: '0%' } : { y: '115%' }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1 + idx * 0.045,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </div>
        </div>

        {/* ─── Bottom Legal & Back-to-Top Meta Bar ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={wordmarkInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-6 sm:mt-8 pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-4 text-[11px] font-sans text-white/55"
        >
          <span>© 2026 — Ali Askari</span>

          <span className="hidden sm:inline text-white/45">
            Agentic AI Developer &amp; Full-Stack Engineer • Karachi, PK
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 rounded bg-white text-[#0B0B0B] hover:bg-[#FF492D] hover:text-white px-2.5 py-1 font-label text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors"
          >
            <span>TOP</span>
            <ArrowUp size={10} />
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
