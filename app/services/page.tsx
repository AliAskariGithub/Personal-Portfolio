import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Services & Capabilities',
  description:
    'Agentic AI & RAG systems, full-stack Next.js and FastAPI web platforms, brand identity & UI systems, and AI workflow automation by Ali Askari.',
  keywords: [
    'Agentic AI Consulting',
    'RAG Pipeline Development',
    'MCP Server Development',
    'Next.js Full-Stack Development',
    'FastAPI Backend Engineering',
    'Brand Identity Design',
    'Technical SEO & GEO',
    'Ali Askari Services',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/services',
  },
  openGraph: {
    title: 'Services & Capabilities | Ali Askari',
    description:
      'Custom Agentic AI systems, full-stack web engineering, and brand identity design built end-to-end for founders and global teams.',
    url: 'https://aliaskari.xyz/services',
    siteName: 'Ali Askari',
    type: 'website',
    images: [
      {
        url: '/hero/hero-front.jpg',
        width: 1280,
        height: 720,
        alt: 'Ali Askari — Agentic AI & Full-Stack Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services & Capabilities | Ali Askari',
    description:
      'Agentic AI workflows, Next.js full-stack engineering, and brand design by Ali Askari.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/hero/hero-front.jpg'],
  },
};

export default function ServicesPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Ali Askari — AI Engineering & Design Studio',
    url: 'https://aliaskari.xyz/services',
    image: 'https://aliaskari.xyz/hero/hero-front.jpg',
    email: 'mailto:syedaliaskarizaidi1@gmail.com',
    telephone: '+92-319-2046516',
    areaServed: 'Worldwide',
    provider: {
      '@type': 'Person',
      name: 'Ali Askari',
      url: 'https://aliaskari.xyz',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Engineering & Design Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Agentic AI & RAG Systems',
            description:
              'Autonomous AI employees, MCP tool servers, and hybrid vector RAG pipelines with dual-approval safeguards.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full-Stack Web Platforms',
            description:
              'Next.js, TypeScript, FastAPI, and PostgreSQL web platforms engineered for speed and scale.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Brand Identity & UI Systems',
            description:
              'Brand visual identities, logo systems, Figma UI prototypes, and Framer Motion / GSAP interfaces.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Automation & Technical SEO',
            description:
              'Cross-app operational workflows and structured SEO/GEO optimization for Google and AI search.',
          },
        },
      ],
    },
  };

  const webPageSchema = buildWebPageSchema({
    name: 'Services & Capabilities | Ali Askari',
    description:
      'Agentic AI & RAG systems, full-stack Next.js and FastAPI web platforms, and brand identity systems.',
    url: '/services',
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicesClient />
    </>
  );
}
