import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About Me — Journey, Background & Philosophy',
  description: 'Learn about Ali Askari: 18-year-old Agentic AI Developer from Karachi, Lead Mentor at GIAIC, founder of NexuGem Agency, and award-winning brand designer.',
  alternates: {
    canonical: 'https://aliaskari.xyz/about',
  },
  openGraph: {
    title: 'About Ali Askari — Agentic AI Developer & Agency Founder',
    description: '18-year-old Agentic AI Developer from Karachi building intelligent software, AI automation pipelines, and creative digital brands.',
    url: 'https://aliaskari.xyz/about',
    type: 'profile',
    images: [
      {
        url: '/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Ali Askari — Agentic AI Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Ali Askari — Agentic AI Developer & Agency Founder',
    description: '18-year-old Agentic AI Developer from Karachi building intelligent software, AI automation pipelines, and creative digital brands.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function AboutPage() {
  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateCreated: '2024-01-01',
    dateModified: '2026-10-08',
    mainEntity: {
      '@type': 'Person',
      name: 'Ali Askari',
      alternateName: 'Syed Ali Askari Zaidi',
      url: 'https://aliaskari.xyz/',
      image: 'https://aliaskari.xyz/profile.jpg',
      jobTitle: 'Agentic AI Developer & Full-Stack Engineer',
      description: '18-year-old tech entrepreneur and developer from Karachi, Pakistan, specializing in Next.js, FastAPI, autonomous AI systems, and brand design.',
      sameAs: [
        'https://github.com/AliAskariGithub',
        'https://www.linkedin.com/in/aliaskaridev',
        'https://x.com/aliaskaridev',
        'https://www.instagram.com/aliaskaridev',
        'https://www.facebook.com/aliaskaridev',
        'https://www.nexugemagency.com',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'NexuGem Agency',
        url: 'https://www.nexugemagency.com',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <AboutClient />
    </>
  );
}
