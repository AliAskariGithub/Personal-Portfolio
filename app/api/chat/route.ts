import { NextResponse } from 'next/server';
import { SYSTEM_INSTRUCTION, detectActions, getRuleBasedReply } from '@/lib/assistant/knowledgeBase';
import { callGroqWithFallback } from '@/lib/assistant/groqClient';

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({
        reply: "Hey! What would you like to know about Ali Askari? Ask about his AI projects, tech stack, or design work! 🚀",
        actions: [],
      });
    }

    const actions = detectActions(message);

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

    try {
      reply = await callGroqWithFallback(groqMessages);
      console.log('✓ Groq answered successfully');
    } catch (groqErr) {
      console.warn('Groq AI failed, using rule-based fallback:', groqErr instanceof Error ? groqErr.message : groqErr);
      reply = getRuleBasedReply(message);
    }

    if (!reply || reply.trim().length === 0) {
      reply = getRuleBasedReply(message);
    }

    return NextResponse.json({ reply, actions });
  } catch (error) {
    console.error('Chat API general error:', error);
    return NextResponse.json(
      {
        reply: "Hey! I encountered a small glitch. Ali Askari is an Agentic AI Developer & Full-Stack Engineer based in Karachi. Reach him at syedaliaskarizaidi1@gmail.com! 📬",
        actions: ['SHOW_CONTACT_FORM'],
      },
      { status: 200 }
    );
  }
}
