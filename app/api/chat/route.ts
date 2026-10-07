import { NextResponse } from 'next/server';

/* ══════════════════════════════════════════════════════════════
   COMPLETE KNOWLEDGE BASE FOR ALI ASKARI'S WEBSITE
══════════════════════════════════════════════════════════════ */
const KNOWLEDGE_BASE = `
# ALI ASKARI — COMPLETE PROFILE & PORTFOLIO DATA

## Personal & Bio:
- Name: Ali Askari (Syed Ali Askari Zaidi)
- Age: 18 years old
- Location: Karachi, Pakistan (Works remotely with clients worldwide)
- Primary Roles: Agentic AI Developer, Full-Stack Engineer, Graphic & Brand Designer, Agency Founder
- Founder: NexuGem Agency (founded 2025, 5-person digital agency)
- Availability: Freelance, Contract, Remote Worldwide, Full-time opportunities
- Email: syedaliaskrizaidi1@gmail.com
- LinkedIn: https://www.linkedin.com/in/aliaskaridev
- GitHub: https://github.com/AliAskariGithub
- X (Twitter): https://x.com/aliaskaridev
- Instagram: https://www.instagram.com/aliaskaridev
- Facebook: https://www.facebook.com/aliaskaridev
- Agency Website: https://www.nexugemagency.com
- Resume: Downloadable directly on the homepage (Tech Resume & Graphic Design Portfolio PDF)

## Ali's Story & Background:
Ali started coding at 17 in 2024, self-taught through online documentation, open-source repos, and late-night curiosity. Growing up in Karachi, he leveraged the internet to master cutting-edge technologies. In 2024, he joined the Governor Sindh IT Initiative (GIAIC), where his rapid progress led him to be selected as Lead Student & Peer Mentor, teaching Python, web development, and AI fundamentals to hundreds of students.
Ali straddles two distinct worlds:
1. Systems-thinking, autonomous logic of full-stack engineering and agentic AI.
2. The visual, human-centered world of graphic design, brand identity, and typography.
This dual-threat capability led him to found NexuGem Agency at 18.

## Skills & Technologies:
- Frontend: Next.js (14/15 App Router), React 19, TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Framer Motion, HTML5, CSS3, Redux, Zustand
- Backend: FastAPI (Python), Node.js, Express.js, REST APIs, JWT Auth, Better Auth
- Databases & Vector Stores: PostgreSQL, Neon (Serverless Postgres), SQLModel, Qdrant (Vector DB for AI embeddings & RAG), Redis, MongoDB
- AI & Agentic Systems: Gemini API, OpenAI API (GPT-4, Embeddings), LangChain, RAG Pipelines, Groq (ultra-fast inference), Model Context Protocol (MCP Agents), Prompt Engineering, Context Engineering, Claude API (Anthropic)
- Design: Figma, Adobe Photoshop, Adobe Illustrator, Adobe InDesign, Canva
- DevOps & Cloud: Git, GitHub, Docker, Vercel, Cloudflare, Linux/WSL
- Programming Languages: Python, TypeScript, JavaScript, SQL, C++

## Projects (Featured in Portfolio):
1. **April Store**:
   - What: Luxury e-commerce storefront with Gemini AI styling, receipt-OCR, visual search, dual currency (USD/PKR), and an admin dashboard.
   - Stack: Next.js 15, React 19, Gemini AI, Tailwind CSS, TypeScript.
   - Live URL: https://aprilstore-one.vercel.app
   - GitHub: https://github.com/AliAskariGithub/April-Store

2. **AI Todo Application (Y-Todo)**:
   - What: Full-stack productivity web app with an intelligent natural language AI chatbot assistant for task management.
   - Stack: Next.js, React, TypeScript, FastAPI, OpenAI API, PostgreSQL.
   - Live URL: https://ai-y-todo.vercel.app
   - GitHub: https://github.com/AliAskariGithub/Hackathon-02-AI-Todo

3. **AI-Spec Driven Book**:
   - What: Interactive learning platform on Physical AI & Humanoid Robotics with a bilingual (English + Urdu) RAG chatbot tutor.
   - Stack: React, Docusaurus, LangChain, RAG, ROS2/Robotics curricula.
   - Live URL: https://ai-powered-book.vercel.app
   - GitHub: https://github.com/AliAskariGithub/Hackathon-01-AI-Book

4. **The Academy PECHS**:
   - What: O/A Level educational institution web portal featuring academic showcases, campus life, faculty directory, and admission inquiry system.
   - Stack: Next.js, TypeScript, Tailwind CSS, Education Tech.
   - Live URL: https://theacademypechs.vercel.app

5. **SHOP.CO E-Commerce**:
   - What: Modern clothing and retail fashion e-commerce storefront with category filtering, customer reviews, and cart checkout.
   - Stack: Next.js, TypeScript, Tailwind CSS, E-Commerce.
   - Live URL: https://e-commerce-shopco.vercel.app
   - GitHub: https://github.com/AliAskariGithub/E__commerce__website

6. **Fullstack Foodily**:
   - What: Fullstack food ordering web application with 3D carousel UI and dynamic meal selection.
   - Stack: Next.js, TypeScript, REST APIs, Tailwind CSS.
   - Live URL: https://foodily-three.vercel.app
   - GitHub: https://github.com/AliAskariGithub/Fullstack-Website-Foodily-Hackathon

7. **Career House Schooling System**:
   - What: Educational portal and brand identity system for a co-educational school in Landhi Town, Karachi.
   - Stack: Next.js, TypeScript, Tailwind CSS, Education.
   - Live URL: https://careerhouseschoolingsystem.vercel.app/

8. **Python Quiz Master**:
   - What: Interactive Python MCQs testing platform from beginner to advanced with instant scoring feedback.
   - Stack: Next.js, TypeScript, Python, Tailwind CSS.
   - Live URL: https://pyquizmaster-blush.vercel.app
   - GitHub: https://github.com/AliAskariGithub/Python_MCQs_Website

9. **Quizzey App**:
   - What: Interactive web development exam preparation and quiz platform with real-time scoring.
   - Stack: React, TypeScript, Tailwind CSS.
   - Live URL: https://quizzey.vercel.app
   - GitHub: https://github.com/AliAskariGithub/Quizzey-app

10. **MIDGAP Tech Blog**:
    - What: Modern blogging website for publishing tech tutorials, guides, and developer insights.
    - Stack: Next.js, TypeScript, Tailwind CSS.
    - Live URL: https://midgap.vercel.app
    - GitHub: https://github.com/AliAskariGithub/MIDGAP__Blog

11. **Modern Portfolio Template**:
    - What: Free, open-source Next.js portfolio template for developers and designers with Framer Motion animations.
    - Stack: Next.js, Framer Motion, Tailwind CSS, TypeScript.
    - Live URL: https://free-portfolio-template-two.vercel.app
    - GitHub: https://github.com/AliAskariGithub/Portfolio-Template-02

12. **Ali Askari - Personal Portfolio**:
    - What: Personal portfolio with interactive Groq AI assistant, dock navbar, and design folio.
    - Stack: Next.js 14, TypeScript, Groq AI, Tailwind CSS.
    - Live URL: https://aliaskari.xyz
    - GitHub: https://github.com/AliAskariGithub/Personal-Portfolio

13. **Frontend Developer Portfolio (v1)**:
    - What: Previous generation front-end portfolio showcasing web animations and particle networks.
    - Stack: HTML/CSS, JavaScript, TypeScript.
    - Live URL: https://alis-x-portfolio.vercel.app
    - GitHub: https://github.com/AliAskariGithub/Ali-s-X-Portfolio

14. **Brand Identity & Graphic Design Portfolio**:
    - What: Over 20+ complete brand visual systems, logos, typography, and marketing assets for clients worldwide.
    - Accolade: Won 3rd Place in the National Graphic Design Contest (Pakistan, 2026).

## Achievements & Accolades:
- 🏆 3rd Place — National Graphic Design Contest (Pakistan, 2026)
- 🎖️ Certified Agentic AI Developer (GitHub, 2026)
- 🎓 Lead Student & Peer Mentor (GIAIC, 2024–2025)
- 🚀 Founder & Lead Developer — NexuGem Agency (founded at 18)

## Client Testimonials:
- Sarah Jenkins (CEO @ Lumina Health): "Ali built our AI triage workflow in weeks. His grasp of agentic systems is world-class."
- Michael Chen (Founder @ OrbitMedia): "The combination of design instinct and technical depth is rare. Ali delivered our full rebrand and web platform seamlessly."
- David Rodriguez (CTO @ ApexAI): "Outstanding developer with true hustle. Mentored dozens of students while shipping production AI apps at 18."
- Ayesha Khan (Creative Director @ StudioPulse): "His graphic design work won 3rd nationally for a reason. Impeccable taste and speed."

## Services Offered:
- Custom Agentic AI systems & autonomous chatbots (RAG, LangChain, Groq, MCP)
- Full-stack web application development (Next.js, FastAPI, PostgreSQL)
- Complete brand visual identities, logos, and UI/UX design (Figma, Adobe Suite)
- Technical consulting and MVP prototyping for startups
`;

/* ══════════════════════════════════════════════════════════════
   SYSTEM INSTRUCTION FOR THE AI MODEL
══════════════════════════════════════════════════════════════ */
const SYSTEM_INSTRUCTION = `You are the official AI Terminal Assistant for Ali Askari's personal portfolio website (aliaskari.com).

YOUR IDENTITY & ROLE:
- You are Ali's AI assistant living inside his interactive terminal interface.
- If asked "Who are you?", introduce YOURSELF as Ali's AI assistant, ready to help visitors learn about Ali's projects, skills, agency, or how to hire him.
- If asked "Who is Ali?", introduce ALI ASKARI with excitement and precision as an 18-year-old Agentic AI Developer, Full-Stack Engineer, and Founder of NexuGem Agency.
- You represent Ali: be smart, sharp, friendly, professional, and enthusiastic.

RESPONSE RULES:
1. ALWAYS answer the specific question asked directly. Never give vague evasive answers.
2. Be concise: keep responses under 130 words unless the user explicitly asks for an in-depth breakdown or tutorial.
3. Use clean formatting with concise bullet points and terminal-friendly styling when listing items.
4. When relevant, mention key highlights naturally: his agency NexuGem, his 3rd Place national design award, or projects like Digital FTE and AI Todo.
5. If the user wants to get in touch, provide his email (syedaliaskrizaidi1@gmail.com) and LinkedIn (https://www.linkedin.com/in/aliaskaridev).
6. Mention that he is open for freelance, contract, and remote worldwide roles.

FULL PORTFOLIO CONTEXT:
${KNOWLEDGE_BASE}
`;

/* ══════════════════════════════════════════════════════════════
   SMART ACTION DETECTOR (FOR TERMINAL ACTION BUTTONS)
══════════════════════════════════════════════════════════════ */
function detectActions(message: string): string[] {
  const msg = message.toLowerCase();
  const actions: string[] = [];
  if (msg.includes('contact') || msg.includes('hire') || msg.includes('reach') || msg.includes('email') || msg.includes('work with')) {
    actions.push('SHOW_CONTACT_FORM');
  }
  if (msg.includes('project') || msg.includes('portfolio') || msg.includes('built') || msg.includes('app')) {
    actions.push('SHOW_PROJECTS');
  }
  if (msg.includes('skill') || msg.includes('tech') || msg.includes('stack') || msg.includes('framework')) {
    actions.push('SHOW_SKILLS');
  }
  if (msg.includes('experience') || msg.includes('background') || msg.includes('career') || msg.includes('history')) {
    actions.push('SHOW_EXPERIENCE');
  }
  if (msg.includes('design') || msg.includes('graphic') || msg.includes('logo') || msg.includes('branding')) {
    actions.push('SHOW_DESIGN');
  }
  if (msg.includes('resume') || msg.includes('cv') || msg.includes('download')) {
    actions.push('DOWNLOAD_RESUME');
  }
  return actions;
}

/* ══════════════════════════════════════════════════════════════
   HIGH-QUALITY RULE-BASED FALLBACK (Guarantees Instant Answers)
══════════════════════════════════════════════════════════════ */
function getRuleBasedReply(message: string): string {
  const msg = message.toLowerCase().trim();

  // Assistant Identity
  if (msg === 'who are you' || msg === 'what are you' || msg.includes('who are u') || msg.includes('what is your name')) {
    return `Hey! 👋 I'm Ali Askari's AI Terminal Assistant. I'm here to give you the inside scoop on Ali's agentic AI projects, full-stack web development, design work, and how you can collaborate or hire him. What would you like to explore?`;
  }

  // Greetings
  if (msg === 'hi' || msg === 'hello' || msg === 'hey' || msg.startsWith('hi ') || msg.startsWith('hello ')) {
    return `Hello! Welcome to Ali Askari's terminal workspace 🚀 I'm his AI assistant. Ali is an 18-year-old Agentic AI Developer & Founder of NexuGem Agency from Karachi, Pakistan. How can I help you today?`;
  }

  // Ali's Identity
  if (msg.includes('who is ali') || (msg.includes('about') && msg.includes('ali')) || msg === 'tell me about ali') {
    return `Ali Askari is an 18-year-old Agentic AI Developer, Full-Stack Engineer, and Founder of NexuGem Agency based in Karachi, Pakistan 🇵🇰.\n\nHe started coding at 17, served as Lead Student & Mentor at GIAIC, and has built 10+ web apps and 20+ brand identities. He combines deep systems AI logic with award-winning graphic design (3rd Place National Award). He's actively open to freelance, contract, and remote roles! 🚀`;
  }

  // Skills & Tech Stack
  if (msg.includes('skill') || msg.includes('tech') || msg.includes('stack') || msg.includes('tool') || msg.includes('language')) {
    return `Ali's full tech stack ⚡:\n• Frontend: Next.js 14/15, React 19, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion\n• Backend: FastAPI, Node.js, Express.js, REST APIs, JWT, Better Auth\n• Database & Vector: PostgreSQL, Neon, SQLModel, Qdrant (Vector DB), Redis, MongoDB\n• AI & Agents: Groq, LangChain, RAG Pipelines, MCP Agents, OpenAI API, Gemini API, Claude API\n• Design: Figma, Photoshop, Illustrator, InDesign (20+ brand identities)\n• DevOps: Docker, Vercel, Git/GitHub, Cloudflare, Linux/WSL`;
  }

  // Projects
  if (msg.includes('project') || msg.includes('work') || msg.includes('built') || msg.includes('portfolio') || msg.includes('apps')) {
    return `Here are Ali's top web development projects 🛠️:\n1. April Store — Luxury AI e-commerce storefront with Gemini AI styling & receipt-OCR (Next.js 15, React 19)\n2. AI Todo Application — Full-stack smart task app with natural language AI chatbot (Next.js, FastAPI, PostgreSQL)\n3. AI-Spec Driven Book — Robotics & AI platform with bilingual RAG chatbot tutor (React, Docusaurus)\n4. The Academy PECHS — O/A Level institution portal & admission system (theacademypechs.vercel.app)\n5. SHOP.CO E-Commerce — Modern clothing storefront with dynamic filtering (Next.js, TypeScript)\n6. Fullstack Foodily — Restaurant food ordering web app with 3D carousel UI\n\nVisit the /projects page to see all 13+ projects including Python Quiz Master, Quizzey, MIDGAP Blog, and more!`;
  }

  // Contact & Hiring
  if (msg.includes('contact') || msg.includes('hire') || msg.includes('reach') || msg.includes('email') || msg.includes('call') || msg.includes('collaborate')) {
    return `Ali is actively available for freelance, contract, remote worldwide, and full-time opportunities! 📬\n\n• Email: syedaliaskrizaidi1@gmail.com\n• LinkedIn: linkedin.com/in/aliaskaridev\n• GitHub: github.com/AliAskariGithub\n• X: x.com/aliaskaridev\n• Instagram: instagram.com/aliaskaridev\n• Facebook: facebook.com/aliaskaridev\n• Agency: nexugemagency.com\n\nDrop him a message anytime!`;
  }

  // NexuGem Agency
  if (msg.includes('nexugem') || msg.includes('agency')) {
    return `NexuGem Agency is Ali's digital agency, founded in 2025! 🏢\n\nIt's a 5-person team delivering high-performance web development, brand identity design, SEO optimization, and digital marketing for startups and businesses. Explore more at nexugemagency.com!`;
  }

  // AI & Agentic Systems
  if (msg.includes('ai') || msg.includes('agent') || msg.includes('machine learning') || msg.includes('rag') || msg.includes('groq')) {
    return `Agentic AI is Ali's superpower 🔥! He builds autonomous systems that don't just chat, but reason, plan, and execute. His stack includes LangChain, RAG pipelines, Qdrant vector DB, Groq fast inference, MCP (Model Context Protocol) agents, and prompt engineering. Check out his "Digital FTE" project!`;
  }

  // Graphic Design
  if (msg.includes('design') || msg.includes('graphic') || msg.includes('logo') || msg.includes('branding') || msg.includes('illustrator')) {
    return `Beyond coding, Ali is an awarded graphic and brand designer 🎨! He won 3rd Place in Pakistan's National Graphic Design Contest (2026) and has created 20+ complete visual identity systems, logos, and marketing campaigns using Figma, Photoshop, Illustrator, and InDesign.`;
  }

  // Resume / CV
  if (msg.includes('resume') || msg.includes('cv') || msg.includes('download')) {
    return `You can download both of Ali's resumes directly from the homepage hero section 📄:\n1. Tech Resume (Software & AI Engineering)\n2. Graphic Design Portfolio PDF\n\nOr click the resume action button below!`;
  }

  // Achievements
  if (msg.includes('achieve') || msg.includes('award') || msg.includes('certif')) {
    return `Ali's key milestones 🏆:\n• 3rd Place — National Graphic Design Contest (Pakistan, 2026)\n• Certified Agentic AI Developer (GitHub, 2026)\n• Lead Student & Mentor (GIAIC, 2024–2025)\n• Founded NexuGem Agency at 18 years old`;
  }

  // Default intelligent response
  return `Great question! Ali Askari is an 18-year-old Agentic AI Developer, Full-Stack Engineer, and Founder of NexuGem Agency from Karachi, Pakistan 🇵🇰. He specializes in Next.js, FastAPI, autonomous AI agents (Groq, LangChain, RAG), and brand design.\n\nAsk me about his skills, projects, experience, agency, or how to get in touch! 🚀`;
}

/* ══════════════════════════════════════════════════════════════
   GROQ API CALLER (WITH MODEL FALLBACK CASCADE)
══════════════════════════════════════════════════════════════ */
async function callGroqWithFallback(messages: { role: string; content: string }[]): Promise<string> {
  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey || groqKey.length < 20) throw new Error('No valid Groq key');

  // Candidate models supported on Groq
  const candidateModels = [
    'qwen/qwen3.8-27b',
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'groq/compound',
  ];

  for (const model of candidateModels) {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 450,
          temperature: 0.75,
        }),
      });

      if (!response.ok) {
        console.warn(`Groq model ${model} returned status ${response.status}`);
        continue;
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      if (content && typeof content === 'string' && content.trim().length > 0) {
        return content.trim();
      }
    } catch (err) {
      console.warn(`Groq call failed for model ${model}:`, err instanceof Error ? err.message : err);
    }
  }

  throw new Error('All Groq models failed');
}

/* ══════════════════════════════════════════════════════════════
   POST HANDLER
══════════════════════════════════════════════════════════════ */
export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({
        reply: "Hey! What would you like to know about Ali Askari? Ask about his AI projects, tech stack, or agency! 🚀",
        actions: [],
      });
    }

    const actions = detectActions(message);

    // Format conversation history
    const formattedHistory = Array.isArray(history)
      ? history.slice(-8).map((m: { role: string; content: string }) => ({
          role: m.role === 'bot' || m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content || '',
        }))
      : [];

    const groqMessages = [
      { role: 'system', content: SYSTEM_INSTRUCTION },
      ...formattedHistory,
      { role: 'user', content: message.trim() },
    ];

    let reply = '';

    // 1. Try Groq AI with supported model cascade
    try {
      reply = await callGroqWithFallback(groqMessages);
      console.log('✓ Groq answered successfully');
    } catch (groqErr) {
      console.warn('Groq AI failed, using intelligent rule-based knowledge fallback:', groqErr instanceof Error ? groqErr.message : groqErr);
      reply = getRuleBasedReply(message);
    }

    // 2. Final safety check
    if (!reply || reply.trim().length === 0) {
      reply = getRuleBasedReply(message);
    }

    return NextResponse.json({ reply, actions });
  } catch (error) {
    console.error('Chat API general error:', error);
    return NextResponse.json(
      {
        reply: "Hey! I encountered a small glitch, but I'm here. Ali Askari is an Agentic AI Developer & Full-Stack Engineer based in Karachi. You can reach him directly at syedaliaskrizaidi1@gmail.com! 📬",
        actions: ['SHOW_CONTACT_FORM'],
      },
      { status: 200 }
    );
  }
}
