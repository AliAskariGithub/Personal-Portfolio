import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';
import { projects } from '@/data/projects';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Projects & Portfolio — AI Agents, Full-Stack Apps & Brand Design',
  description:
    'Explore 20 shipped works by Ali Askari: Learning Partner OS, FURNI.TURE®, April Store, AI Todo App, AI-Spec Driven Book, Digital FTE, and brand identity systems.',
  keywords: [
    'Ali Askari Projects',
    'Learning Partner OS',
    'FURNI.TURE Next.js',
    'April Store Next.js',
    'AI Todo Application',
    'Physical AI Book RAG',
    'Digital FTE AI Employee',
    'Career House Schooling System',
    'The Academy PECHS',
    'aliaskaridev portfolio',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/projects',
  },
  openGraph: {
    title: 'Projects & Portfolio — Ali Askari',
    description:
      'Explore 20 production web apps, autonomous AI agents, e-commerce platforms, and brand identity designs by Ali Askari.',
    url: 'https://aliaskari.xyz/projects',
    type: 'website',
    images: [
      {
        url: '/work_front/learning-partner.png',
        width: 1200,
        height: 630,
        alt: 'Learning Partner & Featured Projects by Ali Askari',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects & Portfolio — Ali Askari',
    description:
      'Explore 20 production web apps, autonomous AI agents, and brand identity designs by Ali Askari.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/work_front/learning-partner.png'],
  },
};

export default function ProjectsPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects Portfolio by Ali Askari',
    description:
      '20 shipped full-stack applications, autonomous AI agents, and creative branding systems by Ali Askari.',
    url: 'https://aliaskari.xyz/projects',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          url: project.href.startsWith('http') ? project.href : `https://aliaskari.xyz/projects${project.href}`,
          image: project.image.startsWith('http') ? project.image : `https://aliaskari.xyz${project.image}`,
          keywords: project.tags?.join(', '),
          author: {
            '@type': 'Person',
            name: 'Ali Askari',
          },
        },
      })),
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProjectsClient />
    </>
  );
}
