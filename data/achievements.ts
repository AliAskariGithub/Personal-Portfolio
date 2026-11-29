export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  description?: string;
  icon: 'award' | 'certification' | 'hackathon' | 'recognition';
}

export const achievements: Achievement[] = [
  {
    title: "4th Position — National Level Competition World Shanghai 2026",
    issuer: "World Shanghai 2026 · Islamabad National Qualifier",
    year: "2026",
    description: "Secured 4th Position in Pakistan at the official National Level Competition in Islamabad (held to select top 3 candidates to represent Pakistan at WorldSkills Shanghai) for graphic design.",
    icon: "award",
  },
  {
    title: "Agentic AI Developer Certification",
    issuer: "GitHub",
    year: "2026",
    description: "Completed specialized curriculum focused on building and deploying reliable, safe AI agents in production environments.",
    icon: "certification",
  },
  {
    title: "Lead Student & Mentor",
    issuer: "GIAIC — Governor Initiative for AI",
    year: "2024–2025",
    description: "Selected to mentor peers in Python, web development, and AI fundamentals through a government-backed tech initiative.",
    icon: "recognition",
  },
];
