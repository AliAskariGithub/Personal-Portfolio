import type { Metadata } from 'next';
import AchievementsClient from './AchievementsClient';
import { achievements } from '@/data/achievements';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Achievements & Certifications — National Awards & Mentorship',
  description:
    'Honors of Ali Askari: 4th Position in National Level Competition World Shanghai 2026, GitHub Certified Agentic AI Developer, and GIAIC Lead Mentor.',
  keywords: [
    'Ali Askari Achievements',
    'National Level Competition World Shanghai 2026',
    'Certified Agentic AI Developer',
    'GIAIC Lead Student Mentor',
    'aliaskaridev awards',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/achievements',
  },
  openGraph: {
    title: 'Achievements & Certifications — Ali Askari',
    description:
      'Honors of Ali Askari: 4th Position in National Level Competition World Shanghai 2026, GitHub Certified Agentic AI Developer.',
    url: 'https://aliaskari.xyz/achievements',
    type: 'website',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Achievements' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Achievements & Certifications — Ali Askari',
    description:
      'Honors of Ali Askari: 4th Position in National Level Competition World Shanghai 2026, GitHub Certified Agentic AI Developer.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function AchievementsPage() {
  const webPageSchema = buildWebPageSchema({
    name: 'Achievements & Certifications — Ali Askari',
    description:
      'National competition recognitions, GitHub Agentic AI certification, and GIAIC leadership honors.',
    url: '/achievements',
  });

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Awards & Certifications — Ali Askari',
    numberOfItems: achievements.length,
    itemListElement: achievements.map((ach, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'CreativeWork',
        name: ach.title,
        description: ach.description || ach.issuer,
        dateCreated: ach.year,
      },
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Achievements', url: '/achievements' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AchievementsClient />
    </>
  );
}
