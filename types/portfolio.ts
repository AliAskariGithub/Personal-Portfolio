/** Centralized TypeScript interfaces for the Ali Askari portfolio. */

export interface Project {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  category?: 'design' | 'dev';
  featured?: boolean;
  image?: string;
  gallery?: string[];
  live?: string;
  github?: string;
  href?: string;
}

export interface Tool {
  title: string;
  description: string;
  category: string;
  logo?: string;
  href: string;
}

export interface ToolCategory {
  id: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  tags?: string[];
  image?: string;
  metrics?: { label: string; value: string }[];
  link?: string;
}

export interface Experience {
  role: string;
  org: string;
  orgLabel?: string;
  period: string;
  description: string;
  highlights?: string[];
  starred?: boolean;
}

export interface Achievement {
  year: string | number;
  title: string;
  description?: string;
  icon?: string;
  highlighted?: boolean;
}

export interface Testimonial {
  name: string;
  role: string;
  company?: string;
  quote: string;
  avatar?: string;
  rating?: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime?: string;
  tags?: string[];
  content?: string;
  coverImage?: string;
}
