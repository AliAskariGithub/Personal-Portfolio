'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Plus } from 'react-feather';
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import EditorialPageShell from '@/components/layout/PageShell';
import AnimatedContent from '@/components/motion/AnimatedContent';
import BorderGlow from '@/components/motion/BorderGlow';
import ContactForm from '@/components/shared/ContactForm';
import { faqs } from '@/data/faq';
import {
  EDITORIAL_EASE,
  EditorialDivider,
  EditorialEyebrow,
  EditorialFadeUp,
  EditorialIconPop,
  MaskedLines,
  VIEWPORT_OPTS,
} from '@/components/motion/Primitives';

const EMAIL = 'syedaliaskarizaidi1@gmail.com';
const PHONE_DISPLAY = '+92 319 2046516';
const PHONE_HREF = 'tel:+923192046516';

const socialProfiles = [
  {
    name: 'GitHub',
    handle: '@AliAskariGithub',
    href: 'https://github.com/AliAskariGithub',
    icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    handle: '/in/aliaskaridev',
    href: 'https://www.linkedin.com/in/aliaskaridev',
    icon: FaLinkedinIn,
  },
  {
    name: 'X (Twitter)',
    handle: '@aliaskaridev',
    href: 'https://x.com/aliaskaridev',
    icon: FaXTwitter,
  },
  {
    name: 'Instagram',
    handle: '@aliaskaridev',
    href: 'https://www.instagram.com/aliaskaridev',
    icon: FaInstagram,
  },
  {
    name: 'Facebook',
    handle: '/aliaskaridev',
    href: 'https://www.facebook.com/aliaskaridev',
    icon: FaFacebookF,
  },
];

export default function ContactClient() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <EditorialPageShell
      eyebrowPrimary="GET IN TOUCH"
      eyebrowSecondary="CONTACT & FAQ"
      titleLines={["Let's Build", 'Something Impactful.']}
      description="Available for freelance AI engineering, full-stack Next.js platforms, and bespoke brand design engagements worldwide."
      stat={{ value: 24, suffix: 'h', label: 'Typical Response Time' }}
    >
      {/* ─── Contact Channels + Social Links + Inquiry Form ─── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Column: Direct Details & Socials */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FF492D]/10 border border-[#FF492D]/20 px-3.5 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF492D] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D] animate-pulse" />
              <span>Available for Projects</span>
            </div>

            <h2 className="font-display font-medium text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#0B0B0B]">
              Direct Channels
            </h2>
            <p className="mt-2.5 font-sans text-[14px] text-[#666666] leading-[1.6]">
              Reach out directly via email or phone, or connect on your preferred platform.
            </p>
          </div>

          {/* Direct Contact Cards */}
          <div className="space-y-3.5">
            {/* Phone Card */}
            <BorderGlow
              backgroundColor="#F5F5F5"
              borderRadius={14}
              glowColor="10 100 58"
              colors={['#FF492D', '#ff7b5f', '#ffb8a8']}
              glowRadius={22}
              glowIntensity={0.55}
              edgeSensitivity={22}
              fillOpacity={0.18}
            >
              <div className="p-4 flex items-center justify-between gap-3">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-3.5 min-w-0 group flex-1"
                >
                  <span className="w-10 h-10 rounded-full bg-white border border-black/[0.08] group-hover:bg-[#FF492D] group-hover:border-[#FF492D] flex items-center justify-center shrink-0 transition-colors">
                    <Phone
                      size={15}
                      className="text-[#FF492D] group-hover:text-white transition-colors"
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C]">
                      Phone / WhatsApp
                    </div>
                    <div className="font-display text-[15px] font-semibold text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors truncate">
                      {PHONE_DISPLAY}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(PHONE_DISPLAY, 'phone')}
                  aria-label="Copy phone number"
                  className="w-8 h-8 rounded-full bg-white border border-black/[0.08] hover:border-[#FF492D]/50 flex items-center justify-center text-[#666666] hover:text-[#FF492D] shrink-0 transition-colors"
                >
                  {copiedField === 'phone' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                </button>
              </div>
            </BorderGlow>

            {/* Email Card */}
            <BorderGlow
              backgroundColor="#F5F5F5"
              borderRadius={14}
              glowColor="10 100 58"
              colors={['#FF492D', '#ff7b5f', '#ffb8a8']}
              glowRadius={22}
              glowIntensity={0.55}
              edgeSensitivity={22}
              fillOpacity={0.18}
            >
              <div className="p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3.5 min-w-0 group flex-1"
                >
                  <span className="w-10 h-10 rounded-full bg-white border border-black/[0.08] group-hover:bg-[#FF492D] group-hover:border-[#FF492D] flex items-center justify-center shrink-0 transition-colors">
                    <Mail
                      size={15}
                      className="text-[#FF492D] group-hover:text-white transition-colors"
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C]">
                      Email Address
                    </div>
                    <div className="font-display text-[14px] sm:text-[15px] font-semibold text-[#0B0B0B] group-hover:text-[#FF492D] transition-colors truncate">
                      {EMAIL}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(EMAIL, 'email')}
                  aria-label="Copy email address"
                  className="w-8 h-8 rounded-full bg-white border border-black/[0.08] hover:border-[#FF492D]/50 flex items-center justify-center text-[#666666] hover:text-[#FF492D] shrink-0 transition-colors"
                >
                  {copiedField === 'email' ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                </button>
              </div>
            </BorderGlow>

            {/* Location Card */}
            <div className="rounded-[14px] bg-[#F5F5F5] border border-black/[0.06] p-4 flex items-center gap-3.5">
              <span className="w-10 h-10 rounded-full bg-white border border-black/[0.08] flex items-center justify-center shrink-0">
                <MapPin size={15} className="text-[#FF492D]" />
              </span>
              <div>
                <div className="font-label text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C]">
                  Base &amp; Availability
                </div>
                <div className="font-sans text-[13.5px] font-medium text-[#0B0B0B]">
                  Karachi, Pakistan • Worldwide Remote
                </div>
              </div>
            </div>
          </div>

          {/* Social Profile Links */}
          <div className="pt-2">
            <div className="font-label text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8C8C8C] mb-3.5">
              Social Profiles
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {socialProfiles.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2.5 rounded-xl bg-[#F5F5F5] hover:bg-[#0B0B0B] border border-black/[0.06] hover:border-[#0B0B0B] px-3.5 py-3 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-white group-hover:bg-[#FF492D] border border-black/[0.08] group-hover:border-[#FF492D] flex items-center justify-center shrink-0 transition-colors">
                        <Icon
                          size={14}
                          className="text-[#0B0B0B] group-hover:text-white transition-colors"
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-[13px] font-semibold text-[#0B0B0B] group-hover:text-white transition-colors truncate">
                          {social.name}
                        </div>
                        <div className="font-sans text-[11px] text-[#777777] group-hover:text-white/60 transition-colors truncate">
                          {social.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={13}
                      className="text-[#8C8C8C] group-hover:text-[#FF492D] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <AnimatedContent
          distance={40}
          blur={8}
          scale={0.98}
          duration={0.85}
          ease="power3.out"
          threshold={0.1}
          className="lg:col-span-7"
        >
          <BorderGlow
            backgroundColor="#FFFFFF"
            borderRadius={18}
            glowColor="10 100 58"
            colors={['#FF492D', '#ff7b5f', '#ffb8a8']}
            glowRadius={28}
            glowIntensity={0.55}
            edgeSensitivity={24}
            fillOpacity={0.14}
            animated
          >
            <div className="p-6 sm:p-10">
              <div className="mb-6">
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF492D]">
                  Project Inquiry
                </span>
                <h2 className="mt-1 font-display text-[22px] sm:text-[26px] font-medium text-[#0B0B0B] tracking-[-0.02em]">
                  Send a Message
                </h2>
              </div>

              <ContactForm variant="light" />
            </div>
          </BorderGlow>
        </AnimatedContent>
      </section>

      {/* ─── FAQ SECTION ─── */}
      <section
        id="faq"
        className="mt-20 sm:mt-28 pt-16 border-t border-black/[0.08]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <EditorialEyebrow primary="FAQ" secondary="COMMON QUESTIONS" />
            <MaskedLines
              lines={['Answers &', 'Process']}
              className="font-display font-medium text-[clamp(32px,4.2vw,52px)] leading-[1.03] tracking-[-0.035em] text-[#0B0B0B]"
            />
            <EditorialFadeUp delay={0.15}>
              <p className="mt-4 font-sans text-[13.5px] text-[#777777] leading-[1.6] max-w-[300px]">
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
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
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
      </section>
    </EditorialPageShell>
  );
}
