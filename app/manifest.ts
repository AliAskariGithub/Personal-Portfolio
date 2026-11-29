import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ali Askari — Agentic AI Developer & Full-Stack Engineer',
    short_name: 'Ali Askari',
    description:
      'Portfolio of Ali Askari: Agentic AI Developer, Full-Stack Engineer (Next.js & FastAPI), and National-Level Brand Designer from Karachi, Pakistan.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0A',
    theme_color: '#FF492D',
    icons: [
      {
        src: '/profile.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
