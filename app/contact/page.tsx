import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { faqs } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Contact & FAQ',
  description:
    'Start a project with Ali Askari — Agentic AI Engineer, Full-Stack Developer & Brand Designer. Reach out by email, phone, social channels, or the inquiry form.',
  alternates: {
    canonical: 'https://aliaskari.xyz/contact',
  },
  openGraph: {
    title: 'Contact & FAQ | Ali Askari',
    description:
      'Get in touch with Ali Askari for Agentic AI systems, full-stack Next.js platforms, and brand identity engagements.',
    url: 'https://aliaskari.xyz/contact',
    siteName: 'Ali Askari Portfolio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & FAQ | Ali Askari',
    description:
      'Book a consultation or send a message to Ali Askari. Phone, email, social links & answers to common project questions.',
    creator: '@aliaskaridev',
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContactClient />
    </>
  );
}
