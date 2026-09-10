export interface Project {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  href: string;
  tags?: string[];
  featured?: boolean;
  category?: 'development' | 'design';
  gallery?: string[];
}

export const projects: Project[] = [
  // ─── Featured Web Development Projects (from public/work_front) ───
  {
    title: "April Store",
    description: "Luxury e-commerce storefront with Gemini AI styling, receipt-OCR & dual currency",
    longDescription: "Luxury e-commerce storefront built with Next.js 15 & React 19, featuring Gemini AI styling, smart search, receipt-OCR scanning, dual-currency (USD/PKR) checkout, and a full admin dashboard.",
    image: "/work_front/april-store.png",
    href: "https://aprilstore-one.vercel.app",
    tags: ["Next.js 15", "React 19", "Gemini AI", "Tailwind CSS", "TypeScript"],
    featured: true,
    category: 'development',
  },
  {
    title: "AI Todo Application",
    description: "Full-stack AI task app with natural language chat assistant",
    longDescription: "A full-stack task management web application with an integrated AI chatbot assistant. Built with Next.js, React, and FastAPI, featuring secure authentication, CRUD operations, and natural language task planning.",
    image: "/work_front/ai-todo.png",
    href: "https://ai-y-todo.vercel.app",
    tags: ["Next.js", "FastAPI", "OpenAI", "PostgreSQL", "TypeScript"],
    featured: true,
    category: 'development',
  },
  {
    title: "AI-Spec Driven Book",
    description: "Physical AI & Humanoid Robotics platform with RAG chatbot tutor",
    longDescription: "An interactive learning platform covering Physical AI and Humanoid Robotics with spec-driven modules, an integrated RAG-based AI chatbot tutor, and bilingual support (English + Urdu).",
    image: "/work_front/ai-book.png",
    href: "https://ai-powered-book.vercel.app",
    tags: ["React", "Docusaurus", "RAG", "AI Chatbot", "TypeScript"],
    featured: true,
    category: 'development',
  },
    {
    title: "Modern Portfolio Template",
    description: "Free, reusable Next.js portfolio template for developers & designers",
    longDescription: "A free, reusable Next.js portfolio template for developers and designers featuring clean Framer Motion animations, project showcases, and testimonials section.",
    image: "/work_front/portfolio-template.png",
    href: "https://free-portfolio-template-two.vercel.app",
    tags: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    featured: true,
    category: 'development',
  },
  {
    title: "The Academy PECHS",
    description: "O/A Level academic institution web portal and admission system",
    longDescription: "Modern web portal for The Academy PECHS educational institution in Karachi, featuring academic curriculum showcases, campus life galleries, faculty directory, and an online admission inquiry system.",
    image: "/work_front/pechs.png",
    href: "https://theacademypechs.vercel.app",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Education"],
    featured: false,
    category: 'development',
  },


  // ─── More Web Development Projects (from public/work_front) ───
  {
    title: "Career House Schooling System",
    description: "School web portal and brand system for Career House Schooling System",
    longDescription: "Web application and brand identity system for a co-educational community school in Landhi Town, Karachi, covering Montessori through Matriculation with admission and curriculum modules.",
    image: "/work_front/school.png",
    href: "https://careerhouseschoolingsystem.vercel.app/",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Education"],
    featured: false,
    category: 'development',
  },
  {
    title: "Python Quiz Master",
    description: "Interactive Python MCQs testing platform from beginner to advanced",
    longDescription: "A dedicated Python test preparation and MCQ platform offering categorized difficulty questions, instant scoring feedback, and topic-wise programming challenges.",
    image: "/work_front/python-quiz.png",
    href: "https://pyquizmaster-blush.vercel.app",
    tags: ["Next.js", "TypeScript", "Python", "Tailwind CSS"],
    featured: false,
    category: 'development',
  },
  {
    title: "Quizzey App",
    description: "Web development exam preparation and interactive quiz platform",
    longDescription: "A sleek quiz web application designed to test web development knowledge with timed questions, instant score calculation, and performance analytics.",
    image: "/work_front/quizzey.png",
    href: "https://quizzey.vercel.app",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    featured: false,
    category: 'development',
  },
  {
    title: "MIDGAP Tech Blog",
    description: "Clean blogging platform for sharing technical insights and guides",
    longDescription: "A modern blogging website built with Next.js and TypeScript, allowing creators to publish articles, tutorials, and developer insights easily.",
    image: "/work_front/blog.png",
    href: "https://midgap.vercel.app",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Blog"],
    featured: false,
    category: 'development',
  },
  {
    title: "Frontend Developer Portfolio (v1)",
    description: "Interactive dark-mode personal developer portfolio showcase",
    longDescription: "Previous generation front-end portfolio showcasing web animations, audio toggle, particle network effects, and project collections.",
    image: "/work_front/old-portfolio.png",
    href: "https://alis-x-portfolio.vercel.app",
    tags: ["HTML/CSS", "JavaScript", "TypeScript", "Responsive Design"],
    featured: false,
    category: 'development',
  },
    {
    title: "SHOP.CO E-Commerce",
    description: "Modern retail fashion e-commerce platform with dynamic filtering",
    longDescription: "A comprehensive online clothing and fashion retail store built with Next.js, featuring product category filtering, customer reviews, cart management, and responsive checkout UI.",
    image: "/work_front/shop.png",
    href: "https://e-commerce-shopco.vercel.app",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "E-Commerce"],
    featured: false,
    category: 'development',
  },
  {
    title: "Fullstack Foodily",
    description: "Fullstack food ordering web application with 3D carousel UI",
    longDescription: "A restaurant and food ordering web application for healthy meals with dynamic cart management, interactive 3D UI showcases, and backend REST API integration.",
    image: "/work_front/foodliy.png",
    href: "https://foodily-three.vercel.app",
    tags: ["Next.js", "TypeScript", "REST API", "Tailwind CSS"],
    featured: false,
    category: 'development',
  },

  // ─── Graphic Design Projects ───
  {
    title: "Branding & Identity Design",
    description: "Complete brand identity systems for businesses",
    longDescription: "Professional branding projects including logo design, brand guidelines, color palettes, typography systems, and complete visual identity packages for various clients.",
    image: "/Graphic_Portfolio/Branding/Branding-01.png",
    href: "#graphic-portfolio",
    tags: ["Branding", "Identity", "Visual Design"],
    featured: true,
    category: 'design',
    gallery: Array.from({ length: 15 }, (_, i) => `/Graphic_Portfolio/Branding/Branding-${String(i + 1).padStart(2, '0')}.png`),
  },
  {
    title: "Logo Design Portfolio",
    description: "Collection of professional logo designs",
    longDescription: "Diverse collection of logo designs showcasing versatility across different industries and styles, from minimalist to complex emblems.",
    image: "/Graphic_Portfolio/Logofolio/LOGOs-01.jpg",
    href: "#graphic-portfolio",
    tags: ["Logo Design", "Branding", "Icon Design"],
    featured: true,
    category: 'design',
    gallery: Array.from({ length: 10 }, (_, i) => `/Graphic_Portfolio/Logofolio/LOGOs-${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    title: "Social Media Design",
    description: "Engaging social media graphics and campaigns",
    longDescription: "Creative social media posts, banners, and marketing materials designed to boost engagement and brand awareness across various platforms.",
    image: "/Graphic_Portfolio/Social_Media/SOCIAL_MEDIAs-01.png",
    href: "#graphic-portfolio",
    tags: ["Social Media", "Marketing", "Graphics"],
    featured: false,
    category: 'design',
    gallery: Array.from({ length: 16 }, (_, i) => `/Graphic_Portfolio/Social_Media/SOCIAL_MEDIAs-${String(i + 1).padStart(2, '0')}.png`),
  },
];
