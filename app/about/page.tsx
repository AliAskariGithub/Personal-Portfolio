import type { Metadata } from 'next';
import AboutClient from './AboutClient';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'About Me — Journey, Background & Philosophy',
  description:
    'Learn about Ali Askari: Agentic AI Developer, Forward Deployed Engineer, GIAIC Lead Mentor, MITI-certified designer, and 4th Position World Shanghai 2026 national awardee.',
  keywords: [
    'About Ali Askari',
    'Syed Ali Askari Zaidi',
    'GIAIC Lead Mentor',
    'MITI Graphic Design',
    'World Shanghai 2026 Pakistan',
    'Forward Deployed Engineer Karachi',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/about',
  },
  openGraph: {
    title: 'About Ali Askari — Agentic AI Developer & Full-Stack Engineer',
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
    title: 'About Ali Askari — Agentic AI Developer & Full-Stack Engineer',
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
    dateModified: '2026-11-29',
    mainEntity: {
      '@type': 'Person',
      name: 'Ali Askari',
      alternateName: 'Syed Ali Askari Zaidi',
      url: 'https://aliaskari.xyz/',
      image: 'https://aliaskari.xyz/profile.jpg',
      jobTitle: 'Agentic AI Developer & Full-Stack Engineer',
      description:
        'Agentic AI Developer, Forward Deployed Engineer, and Brand Designer from Karachi, Pakistan, specializing in Next.js, FastAPI, autonomous AI workers, and visual identity.',
      award: '4th Position in Pakistan — National Level Competition World Shanghai 2026',
      alumniOf: [
        { '@type': 'EducationalOrganization', name: 'GIAIC — Governor Initiative for AI' },
        { '@type': 'EducationalOrganization', name: 'MITI — Memon Industrial & Technical Institute' },
      ],
      sameAs: [
        'https://github.com/AliAskariGithub',
        'https://www.linkedin.com/in/aliaskaridev',
        'https://x.com/aliaskaridev',
        'https://www.instagram.com/aliaskaridev',
        'https://www.facebook.com/aliaskaridev',
      ],
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutClient />
    </>
  );
}
