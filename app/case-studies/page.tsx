import type { Metadata } from 'next';
import CaseStudiesClient from './CaseStudiesClient';

export const metadata: Metadata = {
  title: 'Case Studies — Deep Dives into AI & Full-Stack Engineering',
  description: 'In-depth case studies on Digital FTE (Autonomous AI Employee Agent), AI Todo Application, and Physical AI Learning Platform built by Ali Askari.',
  keywords: [
    'Ali Askari Case Studies',
    'Digital FTE AI Employee',
    'AI Todo Case Study',
    'Agentic AI Case Studies',
    'Full-Stack Architecture Case Studies',
    'aliaskaridev case studies',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/case-studies',
  },
  openGraph: {
    title: 'Case Studies — Deep Dives into AI & Full-Stack Engineering',
    description: 'In-depth case studies on Digital FTE, AI Todo App, and Physical AI Learning Platform built by Ali Askari.',
    url: 'https://aliaskari.xyz/case-studies',
    type: 'website',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Case Studies' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies — Deep Dives into AI & Full-Stack Engineering',
    description: 'In-depth case studies on Digital FTE, AI Todo App, and Physical AI Learning Platform built by Ali Askari.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
