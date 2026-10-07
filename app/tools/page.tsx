import type { Metadata } from 'next';
import ToolsClient from './ToolsClient';

export const metadata: Metadata = {
  title: 'Tech Stack & Core Tools — Languages, Frameworks & AI Ecosystem',
  description: 'Comprehensive breakdown of Ali Askari’s tech stack: Next.js 15, React 19, FastAPI, PostgreSQL, Neon, Qdrant, Groq AI, LangChain, Figma, Docker.',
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
    description: 'Comprehensive breakdown of Ali Askari’s tech stack: Next.js 15, React 19, FastAPI, PostgreSQL, Neon, Qdrant, Groq AI, LangChain, Figma.',
    url: 'https://aliaskari.xyz/tools',
    type: 'website',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Tech Stack' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech Stack & Core Tools — Ali Askari',
    description: 'Comprehensive breakdown of Ali Askari’s tech stack: Next.js 15, React 19, FastAPI, PostgreSQL, Neon, Qdrant, Groq AI, LangChain, Figma.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function ToolsPage() {
  return <ToolsClient />;
}
