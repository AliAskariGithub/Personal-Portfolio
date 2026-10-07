'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Code, Feather } from 'react-feather';
import { BiRocket } from 'react-icons/bi';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { ScrollParagraphReveal, TextToken } from '@/components/ui/ScrollTextReveal';

const p1: TextToken[] = [
  { text: "I started coding at 17, teaching myself Python through late nights and online resources. What began as curiosity quickly became obsession — I was building projects before I fully understood how they worked, learning by breaking things and fixing them. Growing up in Karachi, I didn't have access to the same tech networks as Silicon Valley, but I had something more valuable:" },
  { text: " the internet, unlimited curiosity, and the willingness to figure things out.", highlight: 'white' },
];

const p2: TextToken[] = [
  { text: "I've always straddled two worlds: the logical, systems-thinking world of " },
  { text: "full-stack development and AI", highlight: 'white' },
  { text: ", and the visual, human-centered world of " },
  { text: "brand and graphic design", highlight: 'white' },
  { text: ". This dual track isn't accidental — I believe the best software isn't just technically sound, it's also thoughtfully designed. That philosophy led me to found " },
  { text: "NexuGem Agency", highlight: 'purple' },
  { text: ", where I lead a small team building digital products that look as good as they function." },
];

const p3: TextToken[] = [
  { text: "Right now, I'm deep in " },
  { text: "agentic AI systems", highlight: 'purple' },
  { text: " — building autonomous assistants that don't just respond to commands but reason, plan, and execute. I'm fascinated by the shift from \"AI as a tool\" to \"AI as a teammate.\" When I'm not coding, you'll find me designing fictional brand logos for fun, debugging with a cup of chai, or exploring open-source agent frameworks like OpenClaw." },
];

const p4: TextToken[] = [
  { text: "My journey accelerated in 2024 through the " },
  { text: "Governor Sindh IT Initiative (GIAIC)", highlight: 'white' },
  { text: ", where I immersed myself in AI, web development, and automation. I was selected as a Lead Student to mentor peers in Python, web development, and AI fundamentals — an experience that sharpened my communication skills and deepened my understanding through teaching others." },
];

const p5: TextToken[] = [
  { text: "I'm driven by the belief that " },
  { text: "technology should empower people", highlight: 'white' },
  { text: ", not replace them. Every project I take on — whether it's an AI-powered automation system, a full-stack web application, or a brand identity — starts with understanding the human problem behind it. I approach challenges with a spec-first mindset, ensuring that every line of code serves a clear purpose and delivers real value." },
];

export default function AboutClient() {
  return (
    <>
      <NavBar />
      <main className="pt-[90px] sm:pt-[120px] lg:pt-[160px] pb-20 px-4 sm:px-6 lg:px-0">
        <div className="max-w-[1140px] mx-auto">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-purple mb-8 hover:underline group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to home
            </Link>
          </motion.div>

          <motion.section
            className="mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1
              className="font-poppins font-bold text-white uppercase whitespace-nowrap tracking-tight mb-8 sm:mb-10"
              style={{ fontSize: 'clamp(28px, 5.5vw, 68px)', letterSpacing: '-0.03em' }}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              ABOUT ME
            </motion.h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              {/* Image */}
              <motion.div
                className="lg:col-span-1 flex justify-center lg:justify-start"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="relative w-full aspect-square max-w-[350px] rounded-2xl overflow-hidden border-2 border-purple/30 shadow-2xl">
                  <Image
                    src="/About.jpeg"
                    alt="Ali Askari"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>

              {/* Content with scroll text reveal */}
              <div className="lg:col-span-2 space-y-6">
                <ScrollParagraphReveal tokens={p1} />
                <ScrollParagraphReveal tokens={p2} />
                <ScrollParagraphReveal tokens={p3} />
                <ScrollParagraphReveal tokens={p4} />
                <ScrollParagraphReveal tokens={p5} />

                {/* Quick highlights */}
                <motion.div
                  className="flex flex-wrap gap-6 pt-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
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
            </div>
          </motion.section>
        </div>
      </main>
      <Footer />
    </>
  );
}
