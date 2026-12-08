'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Plus } from 'react-feather';
import { testimonials } from '@/data/testimonials';
import { blogPosts } from '@/data/blog';
import { faqs } from '@/data/faq';
import ContactForm from '@/components/shared/ContactForm';
import AnimatedContent from '@/components/motion/AnimatedContent';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialFadeUp,
  EditorialIconPop,
  MaskedLines,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';

export default function EditorialTestimonialsFaqContact() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const featuredTestimonials = testimonials.slice(0, 4);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div className="bg-[#FDFDFD] text-[#0B0B0B]">
      {/* ─── CLIENT TESTIMONIALS ─── */}
      <section
        id="testimonials"
        className="min-h-screen flex flex-col justify-center bg-[#FDFDFD] text-[#0B0B0B] border-t border-black/[0.08] py-20 sm:py-28 lg:py-32"
      >
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <EditorialEyebrow primary="TESTIMONIALS" secondary="CLIENT FEEDBACK" />
              <MaskedLines
                lines={['Trusted by Founders', '& Teams']}
                className="font-display font-medium text-[clamp(34px,4.6vw,60px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
              />
            </div>

            <EditorialFadeUp delay={0.14} className="self-start md:self-auto">
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] hover:bg-[#0B0B0B] text-[#0B0B0B] hover:text-white px-5 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] font-semibold transition-all duration-300 group"
              >
                <span>All Reviews ({testimonials.length})</span>
                <EditorialIconPop delay={0.2}>
                  <ArrowUpRight
                    size={14}
                    className="text-[#FF492D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </EditorialIconPop>
              </Link>
            </EditorialFadeUp>
          </div>

          <AnimatedContent
            distance={48}
            blur={10}
            tilt={6}
            duration={0.9}
            stagger={0.1}
            ease="power3.out"
            threshold={0.12}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
          >
            {featuredTestimonials.map((item) => (
              <blockquote
                key={item.name}
                className="flex flex-col justify-between rounded-[8px] bg-[#F5F5F5] border border-black/[0.06] hover:border-black/[0.15] transition-colors p-7 sm:p-9"
              >
                <p className="font-sans text-[14px] sm:text-[15px] text-[#222222] leading-[1.65]">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <footer className="mt-7 pt-5 border-t border-black/[0.08] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-[#0B0B0B] text-white font-label text-[11px] font-semibold shrink-0 flex items-center justify-center tracking-[0.06em]">
                      {item.initials}
                    </span>
                    <div>
                      <div className="font-display text-[14px] font-semibold text-[#0B0B0B]">
                        {item.name}
                      </div>
                      <div className="font-sans text-[11.5px] text-[#8C8C8C]">
                        {item.role}
                        {item.company ? ` • ${item.company}` : ''}
                      </div>
                    </div>
                  </div>
                  <span className="font-label font-semibold text-[10px] uppercase tracking-[0.14em] text-[#FF492D]">
                    Verified
                  </span>
                </footer>
              </blockquote>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* ─── JOURNAL / BLOG INSIGHTS ─── */}
      <section
        id="blog"
        className="min-h-screen flex flex-col justify-center border-t border-black/[0.08] py-20 sm:py-28 lg:py-32"
      >
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div>
              <EditorialEyebrow primary="JOURNAL" secondary="WRITING" />
              <MaskedLines
                lines={['Engineering Notes']}
                className="font-display font-medium text-[clamp(34px,4.5vw,58px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
              />
            </div>

            <EditorialFadeUp delay={0.14} className="self-start md:self-auto">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2F2F2] hover:bg-[#0B0B0B] text-[#0B0B0B] hover:text-white px-5 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] font-semibold transition-all duration-300 group"
              >
                <span>All Articles ({blogPosts.length})</span>
                <EditorialIconPop delay={0.2}>
                  <ArrowUpRight
                    size={14}
                    className="text-[#FF492D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </EditorialIconPop>
              </Link>
            </EditorialFadeUp>
          </div>

          <AnimatedContent
            distance={42}
            blur={8}
            wipe="up"
            duration={0.9}
            stagger={0.12}
            ease="power3.out"
            threshold={0.12}
            className="grid grid-cols-1 md:grid-cols-3 gap-7"
          >
            {recentPosts.map((post) => (
              <div key={post.slug}>
                <div className="w-full h-px bg-black/[0.1] mb-6" />
                <Link href={`/blog/${post.slug}`} className="group block">
                  <div className="flex items-center justify-between font-label font-medium text-[10px] uppercase tracking-[0.14em] text-[#8C8C8C]">
                    <span>{post.date}</span>
                    <span>{post.readTime} read</span>
                  </div>
                  <h3 className="mt-3 font-display font-medium text-[20px] sm:text-[22px] leading-[1.2] tracking-[-0.02em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[13px] text-[#666666] leading-[1.55] line-clamp-3">
                    {post.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-label font-semibold text-[11px] uppercase tracking-[0.12em] text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors">
                    <span>Read Article</span>
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* ─── FAQ ACCORDION ─── */}
      <section
        id="faq"
        className="min-h-screen flex flex-col justify-center border-t border-black/[0.08] py-20 sm:py-28 lg:py-32"
      >
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <EditorialEyebrow primary="FAQ" secondary="COMMON QUESTIONS" />
              <MaskedLines
                lines={['Answers &', 'Process']}
                className="font-display font-medium text-[clamp(34px,4.2vw,54px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
              />
              <EditorialFadeUp delay={0.15}>
                <p className="mt-4 font-sans text-[13px] text-[#8C8C8C] leading-[1.55] max-w-[300px]">
                  Everything you need to know about timelines, pricing, specs, and working together.
                </p>
              </EditorialFadeUp>
            </div>

            <div className="lg:col-span-8">
              <EditorialDivider className="w-full h-px bg-black/[0.08]" />
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_OPTS}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(idx)}
                      aria-expanded={isOpen}
                      className="w-full py-6 flex items-center justify-between gap-4 text-left group"
                    >
                      <span
                        className={`font-display font-medium text-[17px] sm:text-[19px] tracking-[-0.015em] transition-colors ${
                          isOpen ? 'text-[#FF492D]' : 'text-[#0B0B0B] group-hover:text-[#FF492D]'
                        }`}
                      >
                        {faq.question}
                      </span>
                      <EditorialIconPop delay={idx * 0.06 + 0.08}>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 bg-[#0B0B0B] text-white'
                              : 'bg-[#F2F2F2] text-[#0B0B0B] group-hover:bg-[#FF492D]/12 group-hover:text-[#FF492D]'
                          }`}
                        >
                          <Plus size={14} />
                        </span>
                      </EditorialIconPop>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 font-sans text-[14px] text-[#555555] leading-[1.65] max-w-[680px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <EditorialDivider delay={idx * 0.05} className="w-full h-px bg-black/[0.08]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT CTA & FORM ─── */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center border-t border-black/[0.08] py-20 sm:py-28 lg:py-36"
      >
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Editorial Contact Headline */}
            <div className="lg:col-span-5">
              <EditorialEyebrow primary="GET IN TOUCH" secondary="BOOK A CALL" />

              <MaskedLines
                lines={["Let's Build", 'Something', 'Impactful.']}
                className="font-display font-medium text-[clamp(38px,4.8vw,64px)] leading-[1.02] tracking-[-0.035em] text-[#0B0B0B]"
              />

              <EditorialFadeUp delay={0.18}>
                <p className="mt-6 font-sans text-[14px] text-[#666666] leading-[1.6] max-w-[380px]">
                  Available for freelance AI engineering, full-stack Next.js platforms, and bespoke brand design engagements.
                </p>
              </EditorialFadeUp>

              <div className="mt-8 space-y-3 text-[13px] text-[#0B0B0B]">
                <motion.a
                  href="mailto:syedaliaskarizaidi1@gmail.com"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
                  className="flex items-center gap-3 hover:text-[#FF492D] transition-colors group"
                >
                  <EditorialIconPop
                    delay={0.28}
                    className="w-8 h-8 rounded-full bg-[#F2F2F2] group-hover:bg-[#FF492D]/15 shrink-0 transition-colors"
                  >
                    <Mail size={14} className="text-[#FF492D]" />
                  </EditorialIconPop>
                  <span className="font-medium">syedaliaskarizaidi1@gmail.com</span>
                </motion.a>

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_OPTS}
                  transition={{ duration: 0.55, delay: 0.32, ease: EDITORIAL_EASE }}
                  className="flex items-center gap-3 text-[#666666]"
                >
                  <EditorialIconPop
                    delay={0.36}
                    className="w-8 h-8 rounded-full bg-[#F2F2F2] shrink-0"
                  >
                    <MapPin size={14} className="text-[#FF492D]" />
                  </EditorialIconPop>
                  <span>Karachi, Pakistan • Worldwide Remote</span>
                </motion.div>
              </div>
            </div>

            {/* Right Web3Forms Light Editorial Contact Card */}
            <AnimatedContent
              distance={50}
              blur={8}
              scale={0.98}
              duration={0.9}
              ease="power3.out"
              threshold={0.12}
              className="lg:col-span-7 rounded-[10px] bg-white border border-black/[0.08] p-6 sm:p-10 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.08)]"
            >
              <ContactForm variant="light" />
            </AnimatedContent>
          </div>
        </div>
      </section>
    </div>
  );
}
