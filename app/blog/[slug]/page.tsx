import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blog';
import BlogPostClient from './BlogPostClient';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  const canonicalUrl = `https://aliaskari.xyz/blog/${post.slug}`;
  const imageUrl = post.image.startsWith('http')
    ? post.image
    : `https://aliaskari.xyz${post.image}`;

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    keywords: [
      ...(post.tags || []),
      'Ali Askari',
      'Software Engineering',
      'Web Development',
      'Generative AI',
    ],
    openGraph: {
      title: `${post.title} | Ali Askari`,
      description: post.summary,
      url: canonicalUrl,
      type: 'article',
      publishedTime: post.date,
      authors: ['Ali Askari'],
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | Ali Askari`,
      description: post.summary,
      creator: '@aliaskaridev',
      images: [imageUrl],
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.summary,
    url: `https://aliaskari.xyz/blog/${post.slug}`,
    image: post.image.startsWith('http')
      ? post.image
      : `https://aliaskari.xyz${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Person',
      name: 'Ali Askari',
      url: 'https://aliaskari.xyz',
      sameAs: [
        'https://x.com/aliaskaridev',
        'https://www.linkedin.com/in/aliaskaridev',
        'https://www.instagram.com/aliaskaridev',
        'https://www.facebook.com/aliaskaridev',
        'https://github.com/AliAskariGithub',
      ],
    },
    publisher: {
      '@type': 'Person',
      name: 'Ali Askari',
      url: 'https://aliaskari.xyz',
    },
    keywords: (post.tags || []).join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://aliaskari.xyz/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}
