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
- LinkedIn: https://www.linkedin.com/in/ali-askari-dev
- GitHub: https://github.com/AliAskariGithub
- Twitter/X: https://x.com/Syed_Ali_Askari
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

## Projects:
1. **Digital FTE (Full Time Employee 24/7)**:
   - What: Autonomous AI employee agent that monitors communication channels (Gmail, WhatsApp, LinkedIn), perceives tasks, plans execution, and executes approved actions.
   - Stack: Python, Groq AI (Llama-3.3), WhatsApp API, LinkedIn API, Gmail API.
   - Key Feature: Dual approval workflow ensuring safety while automating business operations with 99.4% response uptime.
   - GitHub: https://github.com/AliAskariGithub/Hackathon-0-AI-Personal-Employee

2. **AI Todo Application**:
   - What: Full-stack productivity app with natural language AI chatbot assistant.
   - Stack: Next.js, React, TypeScript, FastAPI, OpenAI API, PostgreSQL.
   - Live URL: https://ai-y-todo.vercel.app

3. **AI-Spec Driven Book**:
   - What: Interactive learning platform for Physical AI & Humanoid Robotics with a bilingual (English + Urdu) RAG chatbot tutor.
   - Stack: React, Docusaurus, LangChain, RAG, ROS2/Robotics curricula.
   - Live URL: https://ai-powered-book.vercel.app

4. **Career House Schooling System**:
   - What: Full-stack educational web application with integrated RAG modules and custom identity.
   - Stack: Next.js, FastAPI, RAG, Education Tech.
   - Live URL: https://careerhouseschoolingsystem.vercel.app/

5. **NexuGem Agency Website**:
   - What: Official agency website for Ali's digital agency delivering web development, branding, and digital marketing.
   - Stack: Next.js, Tailwind CSS, Framer Motion.
   - Live URL: https://www.nexugemagency.com

6. **Fullstack Foodily**:
   - What: Hackathon food ordering platform for home-cooked meals.
   - Stack: Next.js, TypeScript, REST APIs.
   - Live URL: https://foodily-three.vercel.app/

7. **Quizzey App**:
   - What: Interactive web application to test web development skills with real-time scoring.
   - Stack: React, TypeScript, Tailwind CSS.
   - Live URL: https://quizzey.vercel.app

8. **Brand Identity & Graphic Design Portfolio**:
   - What: Over 20+ complete brand visual systems, logos, typography, and marketing assets for small businesses and clients worldwide.
   - Accolade: Won 3rd Place in the National Graphic Design Contest (Pakistan, 2026).

9. **OpenClaw Learning & Multi-Agent Exploration**:
   - What: Research and development into autonomous agentic coordination and agent protocols.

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
5. If the user wants to get in touch, provide his email (syedaliaskrizaidi1@gmail.com) and LinkedIn (https://www.linkedin.com/in/ali-askari-dev).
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
    return `Here are Ali's featured projects 🛠️:\n1. Digital FTE — Autonomous AI Employee monitoring Gmail, WhatsApp & LinkedIn (Python, Groq AI Llama-3.3)\n2. AI Todo Application — Full-stack smart task app with AI chatbot (Next.js, FastAPI, PostgreSQL)\n3. AI-Spec Driven Book — Robotics learning platform with bilingual RAG chatbot tutor (English + Urdu)\n4. Career House Schooling System — EdTech app with Next.js, FastAPI & RAG\n5. NexuGem Agency Website — Agency portal (nexugemagency.com)\n6. Fullstack Foodily — Food ordering hackathon app\n\nType /projects to view them on the page!`;
  }

  // Contact & Hiring
  if (msg.includes('contact') || msg.includes('hire') || msg.includes('reach') || msg.includes('email') || msg.includes('call') || msg.includes('collaborate')) {
    return `Ali is actively available for freelance, contract, remote worldwide, and full-time opportunities! 📬\n\n• Email: syedaliaskrizaidi1@gmail.com\n• LinkedIn: linkedin.com/in/ali-askari-dev\n• GitHub: github.com/AliAskariGithub\n• Twitter/X: @Syed_Ali_Askari\n• Agency: nexugemagency.com\n\nDrop him a message anytime!`;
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
