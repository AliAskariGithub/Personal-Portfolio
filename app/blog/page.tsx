import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import { blogPosts } from '@/data/blog';
import { buildBreadcrumbSchema, toIsoDate } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Engineering Notes & Technical Articles',
  description:
    'Read 10 engineering notes by Ali Askari covering Agentic AI loops, AI Workers, Forward Deployed Engineering (FDE), Graphic Design Trends 2026, and Generative AI workflows.',
  keywords: [
    'Ali Askari Blog',
    'Engineering Notes',
    'AI Agent Era',
    'AI Worker Era',
    'Forward Deployed Engineering FDE',
    'Graphic Design Trends 2026',
    'Growing as a Designer with AI',
    'Next.js Full-Stack Development',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/blog',
  },
  openGraph: {
    title: 'Engineering Notes & Technical Articles | Ali Askari',
    description:
      '10 articles on Agentic AI, AI Workers, Forward Deployed Engineering, Graphic Design Trends 2026, and modern web architecture.',
    url: 'https://aliaskari.xyz/blog',
    siteName: 'Ali Askari',
    type: 'website',
    images: [
      {
        url: '/hero/hero-front.jpg',
        width: 1280,
        height: 720,
        alt: 'Ali Askari Engineering Notes & Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Notes & Technical Articles | Ali Askari',
    description:
      'Technical articles on Agentic AI, FDE, Graphic Design Trends 2026, and full-stack engineering by Ali Askari.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/hero/hero-front.jpg'],
  },
};

export default function BlogPage() {
  const blogListSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Ali Askari Engineering Notes',
    description:
      'Insights on Agentic AI, AI Workers, Forward Deployed Engineering, Graphic Design Trends, and full-stack development.',
    url: 'https://aliaskari.xyz/blog',
    author: {
      '@type': 'Person',
      name: 'Ali Askari',
      url: 'https://aliaskari.xyz',
    },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.summary,
      url: `https://aliaskari.xyz/blog/${post.slug}`,
      datePublished: toIsoDate(post.date),
      dateModified: toIsoDate(post.date),
      author: {
        '@type': 'Person',
        name: 'Ali Askari',
      },
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Engineering Notes', url: '/blog' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogClient />
    </>
  );
}
