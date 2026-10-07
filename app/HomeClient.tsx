'use client';

import { motion } from 'framer-motion';
import {
  Star, Send,
  Users, Award, ArrowUpRight,
  Coffee
} from 'react-feather';
import StickyProfile from '@/components/StickyProfile';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import JobCard from '@/components/JobCard';
import ToolCard from '@/components/ToolCard';
import BlogCard from '@/components/BlogCard';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import HeroDownloadButton from '@/components/HeroDownloadButton';

// Sections
import AboutSection from '@/components/sections/AboutSection';
import CaseStudySection from '@/components/sections/CaseStudySection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import NexuGemSection from '@/components/sections/NexuGemSection';
import FAQSection from '@/components/sections/FAQSection';

import { projects } from '@/data/projects';
import { experiences } from '@/data/experience';
import { tools } from '@/data/tools';
import { blogPosts } from '@/data/blog';

export default function HomeClient() {
  return (
    <main className="pt-[90px] sm:pt-[120px] lg:pt-[160px] pb-20 px-4 sm:px-6 lg:px-0">
      <div className="max-w-[1140px] mx-auto flex gap-8 md:gap-12 lg:gap-[80px] flex-col lg:flex-row">
        {/* Profile - Desktop sticky, mobile full-width */}
        <aside className="w-full lg:w-[344px] flex-shrink-0">
          <div className="lg:sticky lg:top-10">
            <StickyProfile />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Hero Section */}
          <motion.section
            className="mb-16 sm:mb-20 md:mb-28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Animated badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(157,76,204,0.15), rgba(157,76,204,0.1))',
                border: '1px solid rgba(157,76,204,0.3)'
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <Star size={14} className="text-purple" />
              <span className="font-inter text-sm text-purple">Available for work</span>
            </motion.div>

            {/* Main heading */}
            <div className="mb-6">
              <motion.h1
                className="font-poppins font-bold text-white uppercase leading-tight"
                style={{
                  fontSize: 'clamp(36px, 8vw, 96px)',
                  letterSpacing: '-0.04em',
                }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                AGENTIC AI
              </motion.h1>
              <motion.h1
                className="font-poppins font-bold text-purple uppercase leading-tight"
                style={{
                  fontSize: 'clamp(36px, 8vw, 96px)',
                  letterSpacing: '-0.04em',
                }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                DEVELOPER
              </motion.h1>
            </div>

            {/* Description */}
            <motion.p
              className="font-poppins mb-8 sm:mb-10 max-w-lg"
              style={{ color: '#998f8f', fontSize: 'clamp(15px, 2.5vw, 18px)', lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              I&apos;m <span className="text-white font-semibold">Ali Askari</span>, an 18-year-old tech entrepreneur from Karachi building
              <span className="text-purple font-semibold"> intelligent software</span>,
              <span className="text-purple font-semibold"> AI automation</span>, and
              <span className="text-white font-semibold"> creative digital brands</span>.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="flex gap-4 sm:gap-8 mb-10 sm:mb-12 flex-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              {[
                { value: 18, label: 'Years Old', icon: Coffee, suffix: '' },
                { value: 20, label: 'Projects Built', icon: Send, suffix: '+' },
                { value: 5, label: 'Happy Clients', icon: Users, suffix: '+' },
                { value: 3, label: 'National Award', icon: Award, suffix: 'rd' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                >
                  <stat.icon size={16} className="text-purple flex-shrink-0" />
                  <span className="font-poppins font-bold text-white text-lg sm:text-xl">
                    {stat.value}{stat.suffix}
                  </span>
                  <span className="font-poppins text-xs uppercase hidden xs:block" style={{ color: '#6a6b6e' }}>
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <div className="flex gap-3 sm:gap-5 flex-col xs:flex-row sm:flex-row">
              <HeroDownloadButton
                href="/resume.pdf"
                downloadFilename="Ali_Askari_Resume.pdf"
                label="Download Resume"
                completedLabel="Resume Downloaded ✓"
                variant="outline"
                initialX={-50}
                delay={1}
              />

              <HeroDownloadButton
                href="/Portfolio - Graphics.pdf"
                downloadFilename="Ali_Askari_Graphic_Portfolio.pdf"
                label="Graphic Portfolio"
                completedLabel="Portfolio Downloaded ✓"
                variant="filled"
                initialX={50}
                delay={1.1}
              />
            </div>
          </motion.section>

          {/* 1. About Section */}
          <AboutSection />

          {/* Web Development Projects Section */}
          <section id="projects" className="mb-16 sm:mb-20 md:mb-28 pt-12 sm:pt-16 md:pt-[80px]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center justify-between mb-6">
                <SectionHeading className="mb-0">WEB DEVELOPMENT</SectionHeading>
                <motion.a
                  href="/projects"
                  className="flex items-center gap-1 text-purple text-sm font-medium hover:underline flex-shrink-0 ml-4"
                  whileHover={{ x: 3 }}
                >
                  View all <ArrowUpRight size={14} />
                </motion.a>
              </div>
              <p className="font-poppins mb-8 max-w-2xl" style={{ color: '#998f8f', fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.7 }}>
                Full-stack applications, AI-powered tools, and intelligent automation systems built with modern technologies.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {projects.filter(p => p.featured && p.category === 'development').map((project, index) => (
                <ProjectCard key={project.title} {...project} index={index} />
              ))}
            </div>
          </section>

          {/* Graphic Design Projects Section */}
          <section id="graphic-portfolio" className="mb-16 sm:mb-20 md:mb-28 pt-12 sm:pt-16 md:pt-[80px]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center justify-between mb-6">
                <SectionHeading className="mb-0">GRAPHIC DESIGN</SectionHeading>
                <motion.a
                  href="/projects"
                  className="flex items-center gap-1 text-purple text-sm font-medium hover:underline flex-shrink-0 ml-4"
                  whileHover={{ x: 3 }}
                >
                  View all <ArrowUpRight size={14} />
                </motion.a>
              </div>
              <p className="font-poppins mb-8 max-w-2xl" style={{ color: '#998f8f', fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.7 }}>
                Brand identities, logo designs, and social media graphics crafted for diverse clients and industries.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {projects.filter(p => p.featured && p.category === 'design').map((project, index) => (
                <ProjectCard key={project.title} {...project} index={index} />
              ))}
            </div>
          </section>

          {/* 2. Case Study Spotlight */}
          <CaseStudySection />

          {/* Experience Section */}
          <section id="experience" className="mb-16 sm:mb-20 md:mb-28 pt-12 sm:pt-16 md:pt-[80px]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center justify-between mb-6">
                <SectionHeading className="mb-0">MY EXPERIENCE</SectionHeading>
                <motion.a
                  href="/experience"
                  className="flex items-center gap-1 text-purple text-sm font-medium hover:underline flex-shrink-0 ml-4"
                  whileHover={{ x: 3 }}
                >
                  Full timeline <ArrowUpRight size={14} />
                </motion.a>
              </div>
            </motion.div>

            <div className="flex flex-col">
              {experiences.slice(0, 2).map((exp, index) => (
                <JobCard key={exp.company} {...exp} index={index} />
              ))}
            </div>
          </section>

          {/* 3. Achievements Section */}
          <AchievementsSection />

          {/* Tech Stack Section */}
          <section id="tools" className="mb-16 sm:mb-20 md:mb-28 pt-12 sm:pt-16 md:pt-[80px]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center justify-between mb-6">
                <SectionHeading className="mb-0">CORE TOOLS</SectionHeading>
                <motion.a
                  href="/tools"
                  className="flex items-center gap-1 text-purple text-sm font-medium hover:underline flex-shrink-0 ml-4"
                  whileHover={{ x: 3 }}
                >
                  View all <ArrowUpRight size={14} />
                </motion.a>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {tools.slice(0, 6).map((tool, index) => (
                <ToolCard key={tool.title} {...tool} index={index} />
              ))}
            </div>
          </section>

          {/* 4. Testimonials Section */}
          <TestimonialsSection />

          {/* Blog Section */}
          <section id="blog" className="mb-16 sm:mb-20 md:mb-28 pt-12 sm:pt-16 md:pt-[80px]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center justify-between mb-6">
                <SectionHeading className="mb-0">CONTENT &amp; INSIGHTS</SectionHeading>
                <motion.a
                  href="/blog"
                  className="flex items-center gap-1 text-purple text-sm font-medium hover:underline flex-shrink-0 ml-4"
                  whileHover={{ x: 3 }}
                >
                  All posts <ArrowUpRight size={14} />
                </motion.a>
              </div>
            </motion.div>

            <div className="flex flex-col">
              {blogPosts.slice(0, 3).map((post, index) => (
                <BlogCard key={post.slug} {...post} index={index} />
              ))}
            </div>
          </section>

          {/* 5. NexuGem Agency Section */}
          <NexuGemSection />

          {/* 6. FAQ Section */}
          <FAQSection />

          {/* Contact Section */}
          <section id="contact" className="mb-16 pt-12 sm:pt-16 md:pt-[80px]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <SectionHeading className="mb-6 sm:mb-8">LET&apos;S BUILD TOGETHER</SectionHeading>
            </motion.div>

            <motion.p
              className="font-poppins mb-8 max-w-lg"
              style={{ color: '#998f8f', fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Got a project in mind? Let&apos;s create something amazing together. I&apos;m always open to discussing new projects and opportunities.
            </motion.p>

            <ContactForm />
          </section>

          <Footer />
        </div>
      </div>
    </main>
  );
}
