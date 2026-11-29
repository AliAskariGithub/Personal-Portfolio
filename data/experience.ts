export interface Experience {
  company: string;
  role: string;
  date: string;
  description: string;
  href: string;
  achievements?: string[];
}

export const experiences: Experience[] = [
  {
    company: "Freelance",
    role: "Full-Stack Developer & AI Engineer",
    date: "2024 – Present",
    description: "Built websites, AI tools, web apps, and autonomous workflows for clients worldwide. Delivered production full-stack Next.js & FastAPI applications.",
    href: "https://www.linkedin.com/in/aliaskaridev",
    achievements: [
      "Building production web platforms and AI agents since 2023/2024",
      "Built April Store luxury commerce, AI Todo app, and RAG-powered learning tutor",
      "Created cohesive digital systems for startups, businesses, and founders"
    ],
  },
  {
    company: "Freelance",
    role: "Brand Designer & Visual Creator",
    date: "2024 – Present",
    description: "Secured 4th Position in Pakistan at the National Level Competition World Shanghai 2026. Creating brand systems, logo folios, and visual guidelines in Figma, Photoshop, and Illustrator.",
    href: "https://github.com/AliAskariGithub",
    achievements: [
      "4th Position in Pakistan — National Level Competition World Shanghai 2026",
      "Created 20+ complete brand identities, logo systems, and visual guidelines",
      "Designed marketing and brand suites across multiple commercial sectors"
    ],
  },
  {
    company: "MITI (Memon Industrial & Technical Institute)",
    role: "Graphic Design Certification",
    date: "2025",
    description: "Completed formal training in graphic design and visual communications, mastering typography hierarchy, brand guideline architecture, and vector precision.",
    href: "https://www.linkedin.com/in/aliaskaridev",
    achievements: [
      "Formally certified in Graphic Design and Visual Communications",
      "Advanced mastery of Adobe Illustrator, Photoshop, InDesign & Figma",
      "Prepared for national competition representing Karachi in Islamabad"
    ],
  },
  {
    company: "GIAIC (Governor Initiative for AI)",
    role: "Lead Student & Mentor",
    date: "2024 – 2025",
    description: "Led programming classes for new learners. Taught Python, web development, and AI fundamentals through the Governor Initiative for AI, Web 3.0 & Metaverse.",
    href: "https://github.com/AliAskariGithub",
    achievements: [
      "Mentored hundreds of students in Python and AI fundamentals",
      "Led technical training sessions and problem-solving workshops",
      "Helped students build practical software projects"
    ],
  },
];
