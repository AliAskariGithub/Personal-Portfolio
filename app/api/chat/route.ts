import { NextResponse } from 'next/server';

/* ══════════════════════════════════════════════════════════════
   ALI'S PROFILE DATA
══════════════════════════════════════════════════════════════ */
const PROFILE = {
  name: "Ali Askari",
  age: 18,
  location: "Karachi, Pakistan",
  roles: ["Agentic AI Developer", "Full-Stack Engineer", "Founder @NexuGem", "Graphic & Brand Designer"],
  availability: "Freelance, Contract, Remote & On-site",
  email: "syedaliaskrizaidi1@gmail.com",
  github: "https://github.com/AliAskariGithub",
  linkedin: "https://www.linkedin.com/in/ali-askari-dev",
  twitter: "https://x.com/Syed_Ali_Askari",
  agency: "https://www.nexugemagency.com",

  story: `Ali began coding at 17 in 2024 through the Governor Sindh IT Initiative (GIAIC), where he was selected as Lead Student to mentor peers in Python, web dev, and AI. He's self-taught, driven, and built everything from agency websites to full AI agent systems. He founded NexuGem Agency at 18 — a 5-person digital agency delivering web apps and brand identities.`,

  skills: {
    frontend: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    backend: ["FastAPI", "Node.js", "Express.js", "REST APIs", "JWT Auth"],
    database: ["PostgreSQL", "Neon", "SQLModel", "Qdrant (Vector DB)", "Redis", "MongoDB"],
    ai: ["Gemini API", "OpenAI API", "LangChain", "RAG", "Groq (Llama-3)", "MCP Agents", "Claude API"],
    design: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva"],
    devops: ["Git", "GitHub", "Docker", "Vercel", "Cloudflare"],
    languages: ["Python", "TypeScript", "JavaScript", "SQL", "C++"],
  },

  experience: [
    { title: "Founder & Lead Developer", company: "NexuGem Agency", period: "2025–Present", desc: "5-person digital agency, 10+ complete web apps and brand identities" },
    { title: "Freelance Developer & Designer", company: "Self-employed", period: "2024–Present", desc: "4-10 clients served, 20+ brand identities created" },
    { title: "Lead Student & Mentor", company: "GIAIC", period: "2024–2025", desc: "Taught Python, web dev, AI fundamentals to peers" },
  ],

  projects: [
    { name: "Digital FTE", desc: "AI-Powered Employee system that monitors email, WhatsApp, LinkedIn", tech: "Python, Groq AI Llama-3.3" },
    { name: "AI Todo Application", desc: "Full-stack app with AI chatbot assistant", tech: "Next.js 16, React 19, TypeScript, FastAPI, OpenAI, PostgreSQL" },
    { name: "AI-Spec Driven Book", desc: "RAG-based AI chatbot tutor, bilingual English+Urdu", tech: "RAG, LangChain" },
    { name: "Quizzey App", desc: "Quiz application for web dev knowledge testing", tech: "Next.js, TypeScript" },
    { name: "NexuGem Agency Website", desc: "Digital agency portfolio website", tech: "Next.js, Tailwind CSS" },
    { name: "Fullstack Foodily", desc: "Hackathon food ordering app", tech: "Next.js, FastAPI" },
  ],

  achievements: [
    "3rd Place — National Graphic Design Contest (Pakistan, 2026)",
    "Agentic AI Developer Certification (GitHub, 2026)",
    "Lead Student & Mentor — GIAIC (2024–2025)",
    "Founder — NexuGem Agency (2025)",
  ],
};

/* ══════════════════════════════════════════════════════════════
   SYSTEM PROMPT
══════════════════════════════════════════════════════════════ */
const SYSTEM_INSTRUCTION = `You are the AI assistant on Ali Askari's personal portfolio website. Your job is to help visitors learn about Ali.

PERSONALITY:
- Friendly, enthusiastic, and knowledgeable about Ali
- Keep responses concise (under 150 words) unless user asks for details  
- Use emojis occasionally to keep it warm and engaging
- Sound like a proud colleague/friend, not a robot

CRITICAL RULES:
- ALWAYS answer the question asked — never deflect with "what would you like to know?"
- If asked about skills, list them specifically
- If asked about projects, describe them with tech details
- If asked who Ali is, give a punchy intro
- If asked about contact/hire, provide email and links
- Vary your phrasing — never repeat yourself

ALI'S PROFILE:
Name: ${PROFILE.name}
Age: ${PROFILE.age}, from ${PROFILE.location}
Roles: ${PROFILE.roles.join(', ')}
Availability: ${PROFILE.availability}

Story: ${PROFILE.story}

Skills:
- Frontend: ${PROFILE.skills.frontend.join(', ')}
- Backend: ${PROFILE.skills.backend.join(', ')}
- Database: ${PROFILE.skills.database.join(', ')}
- AI/ML: ${PROFILE.skills.ai.join(', ')}
- Design: ${PROFILE.skills.design.join(', ')}
- DevOps: ${PROFILE.skills.devops.join(', ')}
- Languages: ${PROFILE.skills.languages.join(', ')}

Experience:
${PROFILE.experience.map(e => `- ${e.title} @ ${e.company} (${e.period}): ${e.desc}`).join('\n')}

Projects:
${PROFILE.projects.map(p => `- ${p.name}: ${p.desc} [${p.tech}]`).join('\n')}

Achievements:
${PROFILE.achievements.map(a => `- ${a}`).join('\n')}

Contact:
- Email: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
- Twitter/X: ${PROFILE.twitter}
- Agency: ${PROFILE.agency}`;

/* ══════════════════════════════════════════════════════════════
   RULE-BASED FALLBACK (works with no API key)
══════════════════════════════════════════════════════════════ */
function getRuleBasedReply(message: string): string {
  const msg = message.toLowerCase().trim();

  if (msg.includes('hello') || msg.includes('hi') || msg === 'hey') {
    return `Hey there! 👋 I'm Ali's AI assistant. Ali is an 18-year-old Full-Stack & AI developer from Karachi, Pakistan. He built everything from AI agents to full agency websites. What would you like to know about him?`;
  }
  if (msg.includes('who') && (msg.includes('ali') || msg.includes('you'))) {
    return `Ali Askari is an 18-year-old Agentic AI Developer, Full-Stack Engineer, and Founder of NexuGem Agency from Karachi, Pakistan 🇵🇰. He started coding at 17, became a Lead Student at GIAIC, and has built 10+ web apps + 20+ brand identities. He's open to freelance, contract, and remote work! 🚀`;
  }
  if (msg.includes('skill') || msg.includes('tech') || msg.includes('stack') || msg.includes('know')) {
    return `Ali's tech stack is impressive 🔥:\n• Frontend: Next.js, React, TypeScript, Tailwind CSS\n• Backend: FastAPI, Node.js, Express.js\n• AI/ML: Gemini, OpenAI, LangChain, RAG, Groq, Claude\n• Database: PostgreSQL, MongoDB, Qdrant\n• Design: Figma, Photoshop, Illustrator\n• DevOps: Docker, Vercel, GitHub`;
  }
  if (msg.includes('project') || msg.includes('work') || msg.includes('built') || msg.includes('portfolio')) {
    return `Ali's coolest projects 🛠️:\n1. Digital FTE — AI employee that monitors email/WhatsApp/LinkedIn\n2. AI Todo App — full-stack with OpenAI chatbot (Next.js + FastAPI)\n3. AI Book Tutor — bilingual RAG chatbot (English+Urdu)\n4. Quizzey App — web dev quiz platform\n5. NexuGem Agency Website\n6. Foodily — hackathon food ordering app`;
  }
  if (msg.includes('experience') || msg.includes('background') || msg.includes('history')) {
    return `Ali's experience ⚡:\n• NexuGem Agency (2025–now) — Founder & Lead Dev, 10+ web apps built\n• Freelance (2024–now) — 20+ brand identities, multiple clients\n• GIAIC (2024–2025) — Lead Student & Mentor, taught Python + AI\nHe's self-taught and started at just 17! 💪`;
  }
  if (msg.includes('contact') || msg.includes('hire') || msg.includes('reach') || msg.includes('email')) {
    return `Want to work with Ali? Here's how to reach him 📬:\n• Email: syedaliaskrizaidi1@gmail.com\n• LinkedIn: linkedin.com/in/ali-askari-dev\n• GitHub: github.com/AliAskariGithub\n• Twitter/X: @Syed_Ali_Askari\n• Agency: nexugemagency.com\nHe's open to freelance, contract & remote opportunities!`;
  }
  if (msg.includes('design') || msg.includes('graphic') || msg.includes('brand')) {
    return `Ali is also a skilled graphic & brand designer 🎨! He uses Figma, Photoshop, and Illustrator. He's created 20+ brand identities for clients and won 3rd Place in a National Graphic Design Contest in Pakistan (2026). True dev+design combo! ✨`;
  }
  if (msg.includes('achieve') || msg.includes('award') || msg.includes('certif')) {
    return `Ali's achievements 🏆:\n• 3rd Place — National Graphic Design Contest (Pakistan, 2026)\n• Agentic AI Developer Certification (GitHub, 2026)\n• Lead Student & Mentor at GIAIC\n• Founded NexuGem Agency at just 18 years old!`;
  }
  if (msg.includes('age') || msg.includes('old') || msg.includes('young')) {
    return `Ali is 18 years old and already crushing it! 🚀 He started coding at 17, founded an agency at 18, and has built AI systems, full-stack apps, and 20+ brand identities. Age is just a number when you're this driven!`;
  }
  if (msg.includes('nexugem') || msg.includes('agency')) {
    return `NexuGem Agency is Ali's own digital agency, founded in 2025! 🏢 It's a 5-person team that delivers web apps and brand identities. Check it out at nexugemagency.com. Ali is the Founder & Lead Developer there.`;
  }
  if (msg.includes('ai') || msg.includes('artificial') || msg.includes('machine learning') || msg.includes('llm')) {
    return `AI is Ali's superpower ⚡! He works with: Gemini API, OpenAI, LangChain, RAG pipelines, Groq (Llama-3), MCP Agents, Claude API, and Prompt Engineering. He even built a Digital FTE — an AI system that autonomously handles email, WhatsApp, and LinkedIn!`;
  }
  if (msg.includes('best') || msg.includes('great') || msg.includes('top') || msg.includes('awesome')) {
    return `Ali's best qualities 🌟:\n• 18 years old and already founded his own agency\n• Rare combo of AI dev + graphic design skills\n• Built AI agents, full-stack apps, and brand identities\n• Won a national design contest\n• Self-taught and unstoppable 💪\nHe's open to exciting opportunities!`;
  }
  if (msg.includes('location') || msg.includes('where') || msg.includes('karachi') || msg.includes('pakistan')) {
    return `Ali is based in Karachi, Pakistan 🇵🇰, but he works remotely with clients worldwide! He's available for remote, on-site, freelance, and contract work. Time zones are no barrier for Ali 🌍`;
  }
  if (msg.includes('resume') || msg.includes('cv')) {
    return `You can download Ali's resume/CV directly from his portfolio! Or contact him at syedaliaskrizaidi1@gmail.com and he'll send it over. He's always happy to chat about opportunities 🚀`;
  }

  // Generic helpful answer about Ali
  return `Great question! Ali Askari is an 18-year-old AI Developer & Full-Stack Engineer from Karachi, Pakistan. He specializes in Next.js, FastAPI, AI integrations (Gemini, OpenAI, LangChain), and graphic design. He founded NexuGem Agency and is open to freelance/contract work. Ask me about his skills, projects, experience, or how to contact him! 🚀`;
}

/* ══════════════════════════════════════════════════════════════
   ACTION DETECTOR
══════════════════════════════════════════════════════════════ */
function detectActions(message: string): string[] {
  const msg = message.toLowerCase();
  const actions: string[] = [];
  if (msg.includes('contact') || msg.includes('hire') || msg.includes('reach') || msg.includes('email')) actions.push('SHOW_CONTACT_FORM');
  if (msg.includes('project') || msg.includes('portfolio') || msg.includes('built')) actions.push('SHOW_PROJECTS');
  if (msg.includes('skill') || msg.includes('tech') || msg.includes('stack')) actions.push('SHOW_SKILLS');
  if (msg.includes('experience') || msg.includes('background')) actions.push('SHOW_EXPERIENCE');
  if (msg.includes('design') || msg.includes('graphic')) actions.push('SHOW_DESIGN');
  if (msg.includes('resume') || msg.includes('cv')) actions.push('DOWNLOAD_RESUME');
  return actions;
}

/* ══════════════════════════════════════════════════════════════
   GROQ CALLER
══════════════════════════════════════════════════════════════ */
async function callGroq(messages: { role: string; content: string }[]): Promise<string> {
  const groqKey = process.env.GROQ_API_KEY;
  if (!groqKey || groqKey.length < 20) throw new Error('No valid Groq key');

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${groqKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      max_tokens: 400,
      temperature: 0.85,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Groq ${response.status}: ${err}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

/* ══════════════════════════════════════════════════════════════
   ROUTE HANDLER
══════════════════════════════════════════════════════════════ */
export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!message?.trim()) {
      return NextResponse.json({ reply: 'Please type a message!', actions: [] });
    }

    const actions = detectActions(message);

    // Build message history for Groq
    const groqMessages = [
      { role: 'system', content: SYSTEM_INSTRUCTION },
      ...(Array.isArray(history) ? history.slice(-10) : []),  // last 10 messages for context
      { role: 'user', content: message },
    ];

    let reply = '';

    // Try Groq first
    try {
      reply = await callGroq(groqMessages);
      console.log('✓ Groq answered successfully');
    } catch (groqErr) {
      console.warn('Groq failed:', groqErr instanceof Error ? groqErr.message : groqErr);
      // Always fall back to rule-based — never leave the user hanging
      reply = getRuleBasedReply(message);
      console.log('✓ Rule-based fallback used');
    }

    if (!reply?.trim()) {
      reply = getRuleBasedReply(message);
    }

    return NextResponse.json({ reply, actions });

  } catch (error) {
    console.error('Chat route error:', error);
    return NextResponse.json({
      reply: "Something went wrong on my end! Ali can be reached directly at syedaliaskrizaidi1@gmail.com 📬",
      actions: ['SHOW_CONTACT_FORM'],
    });
  }
}
