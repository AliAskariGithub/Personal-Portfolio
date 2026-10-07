import type { Metadata } from 'next';
import ExperienceClient from './ExperienceClient';

export const metadata: Metadata = {
  title: 'Experience & Career Timeline — Ali Askari',
  description: 'Career journey and professional track record of Ali Askari: Founder at NexuGem Agency, Lead Mentor at GIAIC, and freelance Full-Stack AI developer.',
  keywords: [
    'Ali Askari Experience',
    'NexuGem Agency Founder',
    'GIAIC Lead Mentor',
    'Freelance AI Developer',
    'Full-Stack Developer Resume',
    'aliaskaridev experience',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/experience',
  },
  openGraph: {
    title: 'Experience & Career Timeline — Ali Askari',
    description: 'Career journey and professional track record of Ali Askari: Founder at NexuGem Agency, Lead Mentor at GIAIC, and freelance Full-Stack AI developer.',
    url: 'https://aliaskari.xyz/experience',
    type: 'profile',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Experience' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Experience & Career Timeline — Ali Askari',
    description: 'Career journey and professional track record of Ali Askari: Founder at NexuGem Agency, Lead Mentor at GIAIC, and freelance Full-Stack AI developer.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
