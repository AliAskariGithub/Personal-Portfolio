import type { Metadata } from 'next';
import ProjectsClient from './ProjectsClient';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects & Portfolio — AI Agents, Full-Stack Apps & Brand Design',
  description: 'Explore 13+ production web apps, autonomous AI agents, luxury e-commerce platforms (April Store), task apps (AI Todo), educational portals (The Academy PECHS), and brand identity designs by Ali Askari.',
  keywords: [
    'Ali Askari Projects',
    'April Store Next.js',
    'AI Todo Application',
    'Physical AI Book RAG',
    'The Academy PECHS',
    'SHOP.CO Ecommerce',
    'Fullstack Foodily',
    'Agentic AI Projects',
    'aliaskaridev portfolio',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/projects',
  },
  openGraph: {
    title: 'Projects & Portfolio — Ali Askari',
    description: 'Explore 13+ production web apps, autonomous AI agents, luxury e-commerce platforms, and brand identity designs by Ali Askari.',
    url: 'https://aliaskari.xyz/projects',
    type: 'website',
    images: [
      {
        url: '/work_front/april-store.png',
        width: 1200,
        height: 630,
        alt: 'April Store — Featured Project by Ali Askari',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects & Portfolio — Ali Askari',
    description: 'Explore 13+ production web apps, autonomous AI agents, and brand identity designs by Ali Askari.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/work_front/april-store.png'],
  },
};

export default function ProjectsPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects Portfolio by Ali Askari',
    description: 'Full-stack applications, autonomous AI agents, and creative branding work by Ali Askari.',
    url: 'https://aliaskari.xyz/projects',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          url: project.href.startsWith('http') ? project.href : `https://aliaskari.xyz${project.href}`,
          image: `https://aliaskari.xyz${project.image}`,
          keywords: project.tags?.join(', '),
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <ProjectsClient />
    </>
  );
}
