import type { Metadata } from 'next';
import TestimonialsClient from './TestimonialsClient';
import { testimonials } from '@/data/testimonials';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Client Testimonials & Recommendations',
  description:
    'Read 8 verified client reviews and testimonials about collaborating with Ali Askari on full-stack Next.js platforms, AI automations, and brand design.',
  keywords: [
    'Ali Askari Reviews',
    'Ali Askari Client Testimonials',
    'NexuGem Agency Reviews',
    'AI Automation Client Feedback',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/testimonials',
  },
  openGraph: {
    title: 'Client Testimonials & Recommendations | Ali Askari',
    description:
      'What founders, educators, and engineering collaborators say about working with Ali Askari.',
    url: 'https://aliaskari.xyz/testimonials',
    siteName: 'Ali Askari',
    type: 'website',
    images: [
      {
        url: '/hero/hero-front.jpg',
        width: 1280,
        height: 720,
        alt: 'Client Testimonials for Ali Askari',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Testimonials & Recommendations | Ali Askari',
    description:
      'Verified client reviews and feedback for Ali Askari, Full-Stack & Agentic AI Engineer.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/hero/hero-front.jpg'],
  },
};

export default function TestimonialsPage() {
  const reviewsSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Client Testimonials - Ali Askari',
    url: 'https://aliaskari.xyz/testimonials',
    description: 'Verified client reviews and testimonials for Ali Askari.',
    mainEntity: {
      '@type': 'ProfessionalService',
      name: 'Ali Askari — AI Engineering & Design',
      url: 'https://aliaskari.xyz',
      image: 'https://aliaskari.xyz/profile.jpg',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: testimonials.length,
        bestRating: '5',
        worstRating: '1',
      },
      review: testimonials.map((t) => ({
        '@type': 'Review',
        reviewBody: t.quote,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
          worstRating: '1',
        },
        author: {
          '@type': 'Person',
          name: t.name,
          jobTitle: t.role,
        },
      })),
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Testimonials', url: '/testimonials' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TestimonialsClient />
    </>
  );
}
