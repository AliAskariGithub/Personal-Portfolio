import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import { blogPosts } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog & Technical Articles',
  description:
    'Read articles and insights by Ali Askari on generative AI architectures, full-stack Next.js patterns, modern web engineering, and UX design.',
  alternates: {
    canonical: 'https://aliaskari.xyz/blog',
  },
  openGraph: {
    title: 'Blog & Technical Articles | Ali Askari',
    description:
      'Technical writing and design thought pieces on AI engineering, Next.js, and modern application development.',
    url: 'https://aliaskari.xyz/blog',
    siteName: 'Ali Askari Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog & Technical Articles | Ali Askari',
    description:
      'Technical articles on AI, full-stack systems, and web performance by Ali Askari.',
    creator: '@aliaskaridev',
  },
};

export default function BlogPage() {
  const blogListSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Ali Askari Technical Blog',
    description:
      'Insights on building intelligent systems, full-stack development, and modern web architectures.',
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
      datePublished: post.date,
      author: {
        '@type': 'Person',
        name: 'Ali Askari',
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <BlogClient />
    </>
  );
}
