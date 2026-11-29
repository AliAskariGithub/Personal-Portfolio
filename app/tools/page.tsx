import type { Metadata } from 'next';
import ToolsClient from './ToolsClient';
import { tools } from '@/data/tools';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Tech Stack & Core Tools — Languages, Frameworks & AI Ecosystem',
  description: `Comprehensive breakdown of Ali Askari's ${tools.length} production technologies: Next.js 15, React 19, FastAPI, PostgreSQL, Neon, Qdrant, Groq AI, LangChain, Figma, and Docker.`,
  keywords: [
    'Ali Askari Tech Stack',
    'Next.js 15 Developer Skills',
    'FastAPI Python Stack',
    'Qdrant Vector DB',
    'Groq AI Llama-3.3',
    'LangChain RAG',
    'Figma Brand Design',
    'aliaskaridev tools',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/tools',
  },
  openGraph: {
    title: 'Tech Stack & Core Tools — Ali Askari',
    description: `Comprehensive breakdown of Ali Askari's ${tools.length} production technologies across AI, Full-Stack, Cloud, and Design.`,
    url: 'https://aliaskari.xyz/tools',
    type: 'website',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Tech Stack' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech Stack & Core Tools — Ali Askari',
    description: `Comprehensive breakdown of Ali Askari's ${tools.length} production technologies across AI, Full-Stack, Cloud, and Design.`,
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function ToolsPage() {
  const webPageSchema = buildWebPageSchema({
    name: 'Tech Stack & Core Tools — Ali Askari',
    description: `${tools.length} production technologies across Frontend, Backend, Database, AI & ML, Design, DevOps, and Languages.`,
    url: '/tools',
  });

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Ali Askari Production Tech Stack',
    numberOfItems: tools.length,
    itemListElement: tools.slice(0, 25).map((tool, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: tool.title,
        description: tool.description,
        url: tool.href,
        applicationCategory: tool.category,
      },
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Tech Stack', url: '/tools' },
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
      <ToolsClient />
    </>
  );
}
