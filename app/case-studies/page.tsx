import type { Metadata } from 'next';
import CaseStudiesClient from './CaseStudiesClient';
import { caseStudies } from '@/data/caseStudies';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Case Studies — Deep Dives into AI & Full-Stack Engineering',
  description:
    '5 architectural case studies by Ali Askari: Learning Partner OS, Digital FTE (AI Employee), AI Todo Application, AI-Spec Driven Book, and Career House Schooling System.',
  keywords: [
    'Ali Askari Case Studies',
    'Learning Partner OS Case Study',
    'Digital FTE AI Employee',
    'AI Todo Case Study',
    'AI-Spec Driven Book RAG',
    'Career House Schooling System',
    'Agentic AI Architecture',
    'aliaskaridev case studies',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/case-studies',
  },
  openGraph: {
    title: 'Case Studies — Deep Dives into AI & Full-Stack Engineering',
    description:
      '5 in-depth engineering case studies covering Learning Partner, Digital FTE, AI Todo App, Physical AI Book, and Career House Schooling System.',
    url: 'https://aliaskari.xyz/case-studies',
    type: 'website',
    images: [{ url: '/work_front/learning-partner.png', width: 1200, height: 630, alt: 'Ali Askari Case Studies' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies — Deep Dives into AI & Full-Stack Engineering',
    description:
      '5 in-depth engineering case studies on autonomous AI and full-stack software built by Ali Askari.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/work_front/learning-partner.png'],
  },
};

export default function CaseStudiesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Engineering Case Studies — Ali Askari',
    description: 'Deep technical breakdowns of architecture, trade-offs, and production outcomes.',
    url: 'https://aliaskari.xyz/case-studies',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: caseStudies.length,
      itemListElement: caseStudies.map((cs, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'TechArticle',
          headline: cs.title,
          description: cs.outcome,
          url: cs.liveUrl || 'https://aliaskari.xyz/case-studies',
          image: cs.image.startsWith('http') ? cs.image : `https://aliaskari.xyz${cs.image}`,
          keywords: cs.technologies.join(', '),
          author: {
            '@type': 'Person',
            name: 'Ali Askari',
          },
        },
      })),
    },
  };

  const webPageSchema = buildWebPageSchema({
    name: 'Case Studies — Ali Askari',
    description: '5 architectural case studies on Agentic AI and full-stack software engineering.',
    url: '/case-studies',
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Case Studies', url: '/case-studies' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CaseStudiesClient />
    </>
  );
}
