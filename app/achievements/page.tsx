import type { Metadata } from 'next';
import AchievementsClient from './AchievementsClient';

export const metadata: Metadata = {
  title: 'Achievements & Certifications — National Awards & Mentorship',
  description: 'National awards and honors of Ali Askari: 3rd Place National Graphic Design Contest Pakistan (2026), GitHub Certified Agentic AI Developer, GIAIC Lead Mentor.',
  keywords: [
    'Ali Askari Achievements',
    'National Graphic Design Contest Pakistan',
    'Certified Agentic AI Developer',
    'GIAIC Lead Student Mentor',
    'aliaskaridev awards',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/achievements',
  },
  openGraph: {
    title: 'Achievements & Certifications — Ali Askari',
    description: 'National awards and honors of Ali Askari: 3rd Place National Graphic Design Contest Pakistan, GitHub Certified Agentic AI Developer.',
    url: 'https://aliaskari.xyz/achievements',
    type: 'website',
    images: [{ url: '/profile.jpg', width: 1200, height: 630, alt: 'Ali Askari Achievements' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Achievements & Certifications — Ali Askari',
    description: 'National awards and honors of Ali Askari: 3rd Place National Graphic Design Contest Pakistan, GitHub Certified Agentic AI Developer.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/profile.jpg'],
  },
};

export default function AchievementsPage() {
  return <AchievementsClient />;
}
