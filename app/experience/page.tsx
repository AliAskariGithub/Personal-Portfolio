import type { Metadata } from 'next';
import ExperienceClient from './ExperienceClient';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Experience & Career Timeline — Ali Askari',
  description:
    'Career journey and professional track record of Ali Askari: Lead Mentor at GIAIC, MITI-certified Brand Designer, and freelance Full-Stack AI engineer.',
  keywords: [
    'Ali Askari Experience',
    'GIAIC Lead Mentor',
    'MITI Graphic Design Certification',
    'Freelance AI Developer',
    'Full-Stack Developer Resume',
    'aliaskaridev experience',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/experience',
  },
  openGraph: {
    title: 'Experience & Career Timeline — Ali Askari',
    description:
      'Career journey and professional track record of Ali Askari: Lead Mentor at GIAIC, Brand Designer, and freelance Full-Stack AI developer.',
    url: 'https://aliaskari.xyz/experience',
    type: 'profile',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Experience' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Experience & Career Timeline — Ali Askari',
    description:
      'Career journey and professional track record of Ali Askari: Lead Mentor at GIAIC, Brand Designer, and freelance Full-Stack AI developer.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function ExperiencePage() {
  const webPageSchema = buildWebPageSchema({
    name: 'Experience & Career Timeline — Ali Askari',
    description:
      'Professional timeline covering freelance Full-Stack & Agentic AI development, Brand Design, MITI certification, and GIAIC mentorship.',
    url: '/experience',
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Experience', url: '/experience' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ExperienceClient />
    </>
  );
}
