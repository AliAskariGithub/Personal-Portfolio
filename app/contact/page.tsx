import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { faqs } from '@/data/faq';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Contact & FAQ',
  description:
    'Start a project with Ali Askari — Agentic AI Engineer, Full-Stack Developer & Brand Designer. Reach out by email, phone, social channels, or the inquiry form.',
  keywords: [
    'Contact Ali Askari',
    'Hire Agentic AI Developer',
    'Hire Next.js Developer Karachi',
    'AI Consulting Inquiry',
    'aliaskaridev contact',
  ],
  alternates: {
    canonical: 'https://aliaskari.xyz/contact',
  },
  openGraph: {
    title: 'Contact & FAQ | Ali Askari',
    description:
      'Get in touch with Ali Askari for Agentic AI systems, full-stack Next.js platforms, and brand identity engagements.',
    url: 'https://aliaskari.xyz/contact',
    siteName: 'Ali Askari',
    type: 'website',
    images: [
      {
        url: '/hero/hero-front.jpg',
        width: 1280,
        height: 720,
        alt: 'Contact Ali Askari — Agentic AI & Full-Stack Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & FAQ | Ali Askari',
    description:
      'Book a consultation or send a message to Ali Askari. Phone, email, social links & answers to common project questions.',
    creator: '@aliaskaridev',
    site: '@aliaskaridev',
    images: ['/hero/hero-front.jpg'],
  },
};

export default function ContactPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Ali Askari',
    url: 'https://aliaskari.xyz/contact',
    description: 'Contact form, phone, email, social links, and project engagement FAQs.',
    mainEntity: {
      '@type': 'Person',
      name: 'Ali Askari',
      email: 'mailto:syedaliaskarizaidi1@gmail.com',
      telephone: '+92-319-2046516',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Project Inquiries',
        email: 'syedaliaskarizaidi1@gmail.com',
        telephone: '+92-319-2046516',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Urdu'],
      },
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactClient />
    </>
  );
}
