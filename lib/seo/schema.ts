import { SITE_CONFIG } from '@/lib/constants/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Builds a valid Schema.org BreadcrumbList JSON-LD object.
 */
export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

/**
 * Builds a WebPage JSON-LD object with SpeakableSpecification for GEO & voice search.
 */
export function buildWebPageSchema({
  name,
  description,
  url,
  datePublished = '2024-01-01',
  dateModified = '2026-11-29',
}: {
  name: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const fullUrl = url.startsWith('http') ? url : `${SITE_CONFIG.url}${url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: fullUrl,
    datePublished,
    dateModified,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      name: `${SITE_CONFIG.name} Portfolio`,
      url: SITE_CONFIG.url,
    },
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'p'],
    },
  };
}

/**
 * Converts human-readable date strings like "Nov 24, 2026" to ISO-8601 "2026-11-24".
 */
export function toIsoDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return '2026-11-29';
  }
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
