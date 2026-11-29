'use client';

import HeroSection from '@/components/sections/HeroSection';
import ArcParallaxCurtain from '@/components/motion/ArcParallaxCurtain';
import AboutSection from '@/components/sections/AboutSection';
import PhilosophySection from '@/components/sections/PhilosophySection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import JourneySections from '@/components/sections/JourneySections';
import TestimonialsSections from '@/components/sections/TestimonialsSections';
import SiteFooter from '@/components/layout/SiteFooter';

export default function HomeClient() {
  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      {/* ── Scroll-Based Editorial Hero Section ── */}
      <HeroSection />

      {/* ── Trending Arc Parallax Curtain Overlaying Hero Into Editorial Sections ── */}
      <ArcParallaxCurtain>
        <AboutSection />
        <PhilosophySection />
        <ServicesSection />
        <ProjectsSection />
        <JourneySections />
        <TestimonialsSections />
        <SiteFooter variant="light" />
      </ArcParallaxCurtain>
    </main>
  );
}
