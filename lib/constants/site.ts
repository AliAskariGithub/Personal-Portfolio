/** Global site configuration constants for Ali Askari's portfolio. */

export const SITE_CONFIG = {
  name: 'Ali Askari',
  fullName: 'Syed Ali Askari Zaidi',
  domain: 'aliaskari.xyz',
  url: 'https://aliaskari.xyz',
  email: 'syedaliaskarizaidi1@gmail.com',
  location: 'Karachi, Pakistan',
  ogImage: '/hero/hero-front.jpg',
  tagline: 'Agentic AI Developer & Full-Stack Engineer',
} as const;

export const NAV_LINKS = [
  { label: 'Home', ariaLabel: 'Go to homepage', link: '/' },
  { label: 'About', ariaLabel: 'About Ali Askari', link: '/about' },
  { label: 'Services', ariaLabel: 'Services and capabilities', link: '/#services' },
  { label: 'Projects', ariaLabel: 'All projects and portfolio', link: '/projects' },
  { label: 'Blog', ariaLabel: 'Read engineering articles', link: '/blog' },
  { label: 'Contact', ariaLabel: 'Get in touch with Ali Askari', link: '/#contact' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'GitHub', link: 'https://github.com/AliAskariGithub' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/aliaskaridev' },
  { label: 'X', link: 'https://x.com/aliaskaridev' },
  { label: 'Instagram', link: 'https://www.instagram.com/aliaskaridev' },
  { label: 'Facebook', link: 'https://www.facebook.com/aliaskaridev' },
] as const;

export const FOOTER_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Experience', href: '/experience' },
  { label: 'Tools', href: '/tools' },
  { label: 'Blog', href: '/blog' },
] as const;

export const FOOTER_SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/AliAskariGithub' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aliaskaridev' },
  { label: 'X', href: 'https://x.com/aliaskaridev' },
  { label: 'Instagram', href: 'https://www.instagram.com/aliaskaridev' },
  { label: 'Facebook', href: 'https://www.facebook.com/aliaskaridev' },
] as const;
