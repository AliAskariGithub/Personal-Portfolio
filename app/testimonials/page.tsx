import type { Metadata } from 'next';
import TestimonialsClient from './TestimonialsClient';
import { testimonials } from '@/data/testimonials';

export const metadata: Metadata = {
  title: 'Client Testimonials & Recommendations',
  description:
    'Read client feedback, reviews, and testimonials about collaborating with Ali Askari on full-stack web engineering, Next.js applications, and AI integrations.',
  alternates: {
    canonical: 'https://aliaskari.xyz/testimonials',
  },
  openGraph: {
    title: 'Client Testimonials & Recommendations | Ali Askari',
    description:
      'What clients and engineering collaborators say about working with Ali Askari.',
    url: 'https://aliaskari.xyz/testimonials',
    siteName: 'Ali Askari Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Testimonials & Recommendations | Ali Askari',
    description:
      'Client reviews and feedback for Ali Askari, Full-Stack & AI Engineer.',
    creator: '@aliaskaridev',
  },
};

export default function TestimonialsPage() {
  const reviewsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Client Testimonials - Ali Askari',
    url: 'https://aliaskari.xyz/testimonials',
    description: 'Client reviews and testimonials for Ali Askari.',
    mainEntity: {
      '@type': 'Person',
      name: 'Ali Askari',
      url: 'https://aliaskari.xyz',
      review: testimonials.map((t) => ({
        '@type': 'Review',
        reviewBody: t.quote,
        author: {
          '@type': 'Person',
          name: t.name,
          jobTitle: t.role,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
      />
      <TestimonialsClient />
    </>
  );
}
