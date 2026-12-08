'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Plus, Star } from 'react-feather';
import { testimonials } from '@/data/testimonials';
import { blogPosts } from '@/data/blog';
import { faqs } from '@/data/faq';
import ContactForm from '@/components/shared/ContactForm';
import AnimatedContent from '@/components/motion/AnimatedContent';
import BorderGlow from '@/components/motion/BorderGlow';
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
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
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
                className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0B] hover:bg-[#FF492D] text-white px-5 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] font-semibold transition-all duration-300 group shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]"
              >
                <span>All Reviews ({testimonials.length})</span>
                <EditorialIconPop delay={0.2}>
                  <ArrowUpRight
                    size={14}
                    className="text-[#FF492D] group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </EditorialIconPop>
              </Link>
            </EditorialFadeUp>
          </div>

          {/* Kinetic Partner / Client Ticker */}
          <div className="relative overflow-hidden border-y border-black/[0.08] py-3 mb-10 sm:mb-12">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FDFDFD] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#FDFDFD] to-transparent z-10" />
            <motion.div
              className="flex w-max items-center gap-8 whitespace-nowrap"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8">
                  {[
                    "Mom's Kitchen by Naheed",
                    'The Citizen Foundation School',
                    'NexuGem Agency',
                    'TechStart Solutions',
                    'EduLearn Pakistan',
                    'Farooq Electronics',
                    'Digital Skills Academy',
                  ].map((brand) => (
                    <span
                      key={`${dup}-${brand}`}
                      className="inline-flex items-center gap-3 font-label text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#666666]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
                      <span>{brand}</span>
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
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
            {featuredTestimonials.map((item, idx) => (
              <motion.div
                key={item.name}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                className="h-full"
              >
                <BorderGlow
                  backgroundColor="#FFFFFF"
                  borderRadius={20}
                  glowColor="10 100 50"
                  colors={['#ff2d00', '#ff451f', '#ffdcd4']}
                  glowRadius={32}
                  glowIntensity={0.85}
                  edgeSensitivity={20}
                  fillOpacity={0.04}
                  animated={idx === 0}
                  className="h-full group border border-black/[0.08] shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)]"
                >
                  <blockquote className="relative flex flex-col justify-between h-full p-5 sm:p-9 overflow-hidden">
                    {/* Subtle warm orange ambient spotlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#FF492D]/[0.04] group-hover:bg-[#FF492D]/[0.08] blur-[50px] transition-colors duration-500"
                    />

                    <div>
                      {/* Top Header Row: Index + 5 Stars + Stylized Quote Mark */}
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                          <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                            0{idx + 1}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-black/20" />
                          <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                            {[0, 1, 2, 3, 4].map((starIdx) => (
                              <Star
                                key={starIdx}
                                size={11}
                                className="text-[#FF492D] fill-[#FF492D]"
                              />
                            ))}
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="font-display text-[44px] leading-none text-[#FF492D]/20 group-hover:text-[#FF492D]/60 transition-colors duration-300 select-none -my-3"
                        >
                          &ldquo;
                        </span>
                      </div>

                      <p className="relative z-10 font-sans text-[14.5px] sm:text-[15.5px] text-[#222222] group-hover:text-[#0B0B0B] leading-[1.7] transition-colors">
                        {item.quote}
                      </p>
                    </div>

                    <footer className="relative z-10 mt-8 pt-5 border-t border-black/[0.08] flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF492D] to-[#c72c12] text-white font-label text-[11px] font-semibold shrink-0 flex items-center justify-center tracking-[0.06em] shadow-[0_6px_18px_rgba(255,73,45,0.25)]">
                          {item.initials}
                        </span>
                        <div>
                          <div className="font-display text-[15px] font-semibold text-[#0B0B0B]">
                            {item.name}
                          </div>
                          <div className="font-sans text-[12px] text-[#666666]">
                            {item.role}
                            {item.company ? ` • ${item.company}` : ''}
                          </div>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] border border-black/[0.08] px-2.5 py-1 font-label font-semibold text-[9.5px] uppercase tracking-[0.12em] text-[#444444]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
                        Verified
                      </span>
                    </footer>
                  </blockquote>
                </BorderGlow>
              </motion.div>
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
                  <span className="font-medium break-all">syedaliaskarizaidi1@gmail.com</span>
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
