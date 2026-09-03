'use client';

import { motion } from 'framer-motion';
import { Code, Feather, ArrowUpRight } from 'react-feather';
import { BiRocket } from 'react-icons/bi';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { ScrollParagraphReveal, TextToken } from '@/components/ui/ScrollTextReveal';

const para1Tokens: TextToken[] = [
  {
    text: "I started coding at 17, teaching myself Python through late nights and online resources. What began as curiosity quickly became obsession — I was building projects before I fully understood how they worked, learning by breaking things and fixing them. Growing up in Karachi, I didn't have access to the same tech networks as Silicon Valley, but I had something more valuable:"
  },
  {
    text: " the internet, unlimited curiosity, and the willingness to figure things out.",
    highlight: 'white'
  }
];

const para2Tokens: TextToken[] = [
  { text: "I've always straddled two worlds: the logical, systems-thinking world of " },
  { text: "full-stack development and AI", highlight: 'white' },
  { text: ", and the visual, human-centered world of " },
  { text: "brand and graphic design", highlight: 'white' },
  { text: ". This dual track isn't accidental — I believe the best software isn't just technically sound, it's also thoughtfully designed. That philosophy led me to found " },
  { text: "NexuGem Agency", highlight: 'purple' },
  { text: ", where I lead a small team building digital products that look as good as they function." }
];

export default function AboutSection() {
  return (
    <motion.section
      id="about"
      className="mb-16 sm:mb-20 md:mb-28 pt-12 sm:pt-16 md:pt-[80px]"
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <SectionHeading className="mb-6 sm:mb-8">ABOUT ME</SectionHeading>

      <div className="space-y-6 max-w-2xl">
        {/* Paragraph 1 with scroll-text-reveal */}
        <ScrollParagraphReveal tokens={para1Tokens} />

        {/* Paragraph 2 with scroll-text-reveal */}
        <ScrollParagraphReveal tokens={para2Tokens} />

        {/* Know More Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="pt-2"
        >
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-purple text-sm font-medium hover:underline group"
          >
            <span>Know more about my journey</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Quick highlights */}
        <motion.div
          className="flex flex-wrap gap-4 pt-4"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex items-center gap-2 text-sm" style={{ color: '#8a8898' }}>
            <Code size={16} className="text-purple flex-shrink-0" />
            <span>Self-taught developer</span>
          </div>
          <div className="flex items-center gap-2 text-sm" style={{ color: '#8a8898' }}>
            <Feather size={16} className="text-purple flex-shrink-0" />
            <span>Nationally awarded designer</span>
          </div>
          <div className="flex items-center gap-2 text-sm" style={{ color: '#8a8898' }}>
            <BiRocket size={16} className="text-purple flex-shrink-0" />
            <span>Agency founder at 18</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
