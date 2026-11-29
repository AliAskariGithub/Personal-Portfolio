export interface CaseStudy {
  slug: string;
  title: string;
  problem: string;
  build: string;
  outcome: string;
  outcomeMetric?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "learning-partner",
    title: "Learning Partner",
    problem: "Students and self-taught developers often struggle with fragmented study materials, inconsistent learning roadmaps, and lack of real-time contextual feedback while mastering complex technical concepts.",
    build: "Engineered an adaptive AI-powered Learning OS using Next.js, TypeScript, and modern LLM orchestration. The platform organizes structured curricula, interactive study sessions, and personalized guidance into a cohesive workspace.",
    outcome: "Streamlines self-paced technical education by unifying roadmaps, structured modules, and intelligent AI study assistance into a single zero-friction operating system.",
    outcomeMetric: "Adaptive AI Learning OS",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "AI Orchestration", "Education"],
    liveUrl: "https://learningpartner-os.vercel.app",
    githubUrl: "https://github.com/AliAskariGithub",
    image: "/work_front/learning-partner.png",
  },
  {
    slug: "digital-fte",
    title: "Digital FTE — AI Employee",
    problem: "Small businesses and solo entrepreneurs struggle to keep up with incoming tasks across multiple channels like email, WhatsApp, and LinkedIn. Hiring a full-time employee is expensive, and important leads or requests often slip through the cracks due to delayed responses.",
    build: "Built an autonomous AI-powered employee system using Python and Groq AI (Llama-3.3). The system monitors multiple communication channels simultaneously, automatically generates action plans from incoming messages, and executes approved actions. Key technical decisions included using Llama-3.3 for cost-effective inference, a dual-approval workflow for safety, and modular channel watchers for extensibility.",
    outcome: "Automates cross-channel message triage 24/7 across email, WhatsApp, and LinkedIn, condensing manual inbox sorting from hours of daily overhead down to instant AI-drafted action plans awaiting dual-approval.",
    outcomeMetric: "24/7 Multi-Channel Triage",
    technologies: ["Python", "Groq AI", "Llama-3.3", "WhatsApp API", "LinkedIn API", "Gmail API"],
    liveUrl: "https://github.com/AliAskariGithub/Hackathon-0-AI-Personal-Employee",
    githubUrl: "https://github.com/AliAskariGithub/Hackathon-0-AI-Personal-Employee",
    image: "https://framerusercontent.com/images/4mYEXU91rLBNKIW9k6hZh16l7Q.jpeg",
  },
  {
    slug: "ai-todo-app",
    title: "AI Todo Application",
    problem: "Traditional todo apps require manual entry and organization, which becomes tedious for users managing complex projects. Users often abandon task management tools because the friction of keeping them updated outweighs the benefits.",
    build: "Developed a full-stack application with an AI chatbot assistant that understands natural language. Users can say 'Add a task to call the client tomorrow at 3pm' and the AI parses, categorizes, and schedules it. Built with Next.js on the frontend for a responsive UI, FastAPI for the backend API, PostgreSQL for persistence, and OpenAI for natural language understanding.",
    outcome: "Users can create and manage tasks 3x faster through natural conversation compared to manual form entry. The chat interface also helps users prioritize and reschedule tasks contextually.",
    outcomeMetric: "3x faster task creation",
    technologies: ["Next.js", "FastAPI", "OpenAI", "PostgreSQL", "JWT Auth", "Zustand"],
    liveUrl: "https://ai-y-todo.vercel.app",
    githubUrl: "https://github.com/AliAskariGithub",
    image: "/work_front/ai-todo.png",
  },
  {
    slug: "ai-spec-driven-book",
    title: "AI-Spec Driven Book",
    problem: "Technical documentation and learning materials are often dense and one-size-fits-all. Learners struggle to find answers quickly or get explanations at their level, leading to frustration and drop-off.",
    build: "Created an interactive learning platform with spec-driven modules covering robotics and AI topics. Integrated a RAG-based AI chatbot tutor that can answer questions about the content and provide contextual explanations. The platform supports bilingual content (English + Urdu) for accessibility. Built with Docusaurus for documentation structure and custom React components for interactivity.",
    outcome: "Enables students and engineers to query ROS2 and Physical AI modules through an instant bilingual (English + Urdu) RAG chatbot tutor without leaving the learning environment.",
    outcomeMetric: "Bilingual RAG Tutor (EN/UR)",
    technologies: ["React", "Docusaurus", "RAG", "Qdrant", "OpenAI", "TypeScript"],
    liveUrl: "https://ai-powered-book.vercel.app",
    githubUrl: "https://github.com/AliAskariGithub",
    image: "/work_front/ai-book.png",
  },
  {
    slug: "career-house-schooling-system",
    title: "Career House Schooling System",
    problem: "Local educational institutions often rely on outdated paper brochures and disconnected communication, making it difficult for parents to explore Montessori-to-Matriculation curricula and submit admission inquiries smoothly.",
    build: "Designed and engineered a complete digital web portal and cohesive visual identity system using Next.js, TypeScript, and Tailwind CSS, featuring structured academic programs, campus showcases, and streamlined online admission inquiries.",
    outcome: "Modernized the school's digital presence in Landhi Town, Karachi, giving parents immediate clarity on curriculum tracks and direct online admission access.",
    outcomeMetric: "Full School Portal & Brand",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Brand Identity", "Education"],
    liveUrl: "https://careerhouseschoolingsystem.vercel.app/",
    githubUrl: "https://github.com/AliAskariGithub",
    image: "/work_front/school.png",
  },
];
