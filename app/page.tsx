import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { faqs } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Ali Askari — Agentic AI Developer & Full-Stack Engineer',
  description: '18-year-old Agentic AI Developer and Full-Stack Engineer from Karachi building intelligent software, autonomous AI systems, and creative digital brands. Founder of NexuGem Agency.',
  keywords: [
    'Ali Askari',
    'aliaskaridev',
    'Agentic AI Developer',
    'Full-Stack Engineer',
    'Next.js 15 Developer',
    'FastAPI Python Developer',
    'Karachi AI Developer',
    'NexuGem Agency',
    'AI Employee Automation',
    'RAG Pipelines',
    'LangChain',
    'Brand Designer Karachi',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/',
  },
  openGraph: {
    title: 'Ali Askari — Agentic AI Developer & Full-Stack Engineer',
    description: '18-year-old Agentic AI Developer and Full-Stack Engineer from Karachi building intelligent software, autonomous AI systems, and creative digital brands.',
    url: 'https://aliaskari.xyz/',
    siteName: 'Ali Askari',
    type: 'website',
    images: [
      {
        url: '/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'Ali Askari — Agentic AI Developer & Full-Stack Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ali Askari — Agentic AI Developer & Full-Stack Engineer',
    description: '18-year-old Agentic AI Developer and Full-Stack Engineer from Karachi building intelligent software, autonomous AI systems, and creative digital brands.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function HomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Ali Askari Portfolio',
    url: 'https://aliaskari.xyz/',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://aliaskari.xyz/projects?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HomeClient />
    </>
  );
}
