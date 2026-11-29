import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Services & Capabilities',
  description:
    'Agentic AI & RAG systems, full-stack Next.js and FastAPI web platforms, brand identity & UI systems, and AI workflow automation by Ali Askari.',
  alternates: {
    canonical: 'https://aliaskari.xyz/services',
  },
  openGraph: {
    title: 'Services & Capabilities | Ali Askari',
    description:
      'Custom Agentic AI systems, full-stack web engineering, and brand identity design built end-to-end for founders and global teams.',
    url: 'https://aliaskari.xyz/services',
    siteName: 'Ali Askari Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services & Capabilities | Ali Askari',
    description:
      'Agentic AI workflows, Next.js full-stack engineering, and brand design by Ali Askari.',
    creator: '@aliaskaridev',
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
