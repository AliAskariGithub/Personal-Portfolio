'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUp,
  RotateCcw,
  AlertTriangle,
  ExternalLink,
  Mail,
  FileText,
  Briefcase,
  Code,
  Image as ImageIcon,
  ChevronRight,
  Command,
} from 'react-feather';
import { useState, useRef, useEffect, useCallback, RefObject } from 'react';
import Orb from '@/components/motion/Orb';

interface Message {
  role: 'user' | 'bot';
  text: string;
  actions?: string[];
  timestamp?: Date;
}

const CHAT_STORAGE_KEY = 'ali-askari-chat-messages';

// Luminous fiery orange WebGL Orb palette — zero dark backdrop, crystal transparent core & halo
const ORB_COLORS: string[] = ['#FF492D', '#FF8E6B', '#FF5E3A'];

const ATTRACT_MESSAGES = [
  "Ask Ali's AI Agent",
  'Explore AI & Web Work',
  'Need a Dev or Designer?',
  'Ask anything about Ali',
];

const SLASH_COMMANDS = [
  { cmd: '/help', desc: 'Show available commands', icon: '?' },
  { cmd: '/projects', desc: 'View featured projects', icon: '◈' },
  { cmd: '/skills', desc: 'Browse tech stack', icon: '⚡' },
  { cmd: '/experience', desc: 'View work history', icon: '◉' },
  { cmd: '/contact', desc: 'Open contact form', icon: '✉' },
  { cmd: '/resume', desc: 'Download CV / resume', icon: '↓' },
  { cmd: '/design', desc: 'See graphic design work', icon: '✦' },
  { cmd: '/clear', desc: 'Reset conversation', icon: '✕' },
];

const INIT_TEXT =
  "Hey there! I'm Ali Askari's AI assistant. Ask me about his Agentic AI systems, full-stack projects, design work, or type / to jump right in.";

/* Glossy luminous mini-orb avatar for unlimited message rows without extra WebGL contexts */
function MiniOrbAvatar({ thinking = false }: { thinking?: boolean }) {
  return (
    <div className="relative w-6 h-6 shrink-0 mt-0.5 flex items-center justify-center">
      {thinking && (
        <motion.span
          aria-hidden="true"
          className="absolute -inset-1 rounded-full bg-[#FF492D]/35 blur-[4px]"
          animate={{ scale: [0.9, 1.35, 0.9], opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <span
        aria-hidden="true"
        className="relative w-6 h-6 rounded-full block overflow-hidden border border-white/25 shadow-[inset_-2px_-3px_6px_rgba(0,0,0,0.65),0_0_12px_rgba(255,73,45,0.45)]"
        style={{
          background:
            'radial-gradient(circle at 32% 30%, #FFFFFF 0%, #FFB099 28%, #FF492D 64%, #1A0805 100%)',
        }}
      >
        <span
          className="absolute inset-0 rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle at 72% 78%, rgba(255,255,255,0.45) 0%, transparent 55%)',
          }}
        />
      </span>
    </div>
  );
}

/* Kinetic Thinking row matching screenshot */
function ThinkingRow() {
  return (
    <div className="flex items-center gap-3 py-1">
      <MiniOrbAvatar thinking />
      <motion.span
        className="font-sans text-[13.5px] font-medium tracking-[-0.01em] bg-clip-text text-transparent"
        style={{
          backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.45) 0%, #FFFFFF 45%, #FF492D 75%, rgba(255,255,255,0.45) 100%)',
          backgroundSize: '200% 100%',
        }}
        animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      >
        Thinking...
      </motion.span>
    </div>
  );
}

/* Sleek pill action chip */
function ActionButton({ action, onClick }: { action: string; onClick: () => void }) {
  const CONFIGS: Record<string, { icon: typeof Mail; label: string }> = {
    SHOW_CONTACT_FORM: { icon: Mail, label: 'Book a Call' },
    SHOW_PROJECTS: { icon: Code, label: 'View Projects' },
    SHOW_SKILLS: { icon: Briefcase, label: 'Tech Stack' },
    SHOW_EXPERIENCE: { icon: FileText, label: 'Experience' },
    SHOW_DESIGN: { icon: ImageIcon, label: 'Brand Work' },
    DOWNLOAD_RESUME: { icon: ExternalLink, label: 'Resume PDF' },
  };
  const cfg = CONFIGS[action] ?? { icon: ExternalLink, label: action.toLowerCase() };
  const Icon = cfg.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-[10.5px] uppercase tracking-[0.06em] font-medium bg-white/[0.06] hover:bg-[#FF492D] border border-white/[0.1] hover:border-[#FF492D] text-white/80 hover:text-white transition-all duration-200"
    >
      <Icon size={11} className="text-[#FF492D] group-hover:text-white" />
      <span>{cfg.label}</span>
    </button>
  );
}

/* Minimal Header matching Sales Agent screenshot */
function ChatHeader({
  onClose,
  onClear,
}: {
  onClose: () => void;
  onClear: () => void;
}) {
  return (
    <div className="relative z-10 flex items-center justify-between px-5 pt-5 pb-3.5 border-b border-white/[0.06] select-none shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-transparent shrink-0">
          <Orb
            colors={ORB_COLORS}
            backgroundColor="transparent"
            bleed={0.6}
            glow={1.15}
            hoverIntensity={0.9}
            trail={2.6}
            highlight={1.6}
            speed={1.35}
            intro={false}
          />
        </div>
        <div>
          <h3 className="font-display font-medium text-[15px] text-white leading-tight tracking-[-0.01em]">
            Ali&apos;s Agent
          </h3>
          <p className="font-sans text-[11px] text-white/45 mt-0.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF492D]" />
            <span>Portfolio Assistant</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onClear}
          title="Reset conversation"
          aria-label="Reset conversation"
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/45 hover:text-white hover:bg-white/[0.07] transition-colors"
        >
          <RotateCcw size={14} />
        </button>
        <button
          type="button"
          onClick={onClose}
          title="Close chat"
          aria-label="Close chat"
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/45 hover:text-white hover:bg-white/[0.07] transition-colors"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

function renderInlineMarkdown(line: string) {
  const tokens = line.split(
    /(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g
  );

  return tokens.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-white/[0.08] text-[#FF8E6B] font-label font-medium text-[12px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={idx}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FF492D] hover:underline font-medium"
        >
          {mdLink[1]}
        </a>
      );
    }

    if (part.startsWith('http://') || part.startsWith('https://')) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FF492D] hover:underline break-all"
        >
          {part}
        </a>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

function BotMessageContent({ text }: { text: string }) {
  const rawLines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: Array<
    | { type: 'heading'; text: string }
    | { type: 'ul'; items: string[] }
    | { type: 'ol'; items: Array<{ num: string; text: string }> }
    | { type: 'p'; text: string }
  > = [];

  for (let i = 0; i < rawLines.length; i++) {
    const trimmed = rawLines[i].trim();
    if (!trimmed) continue;

    const headingMatch = trimmed.match(/^#{1,3}\s+(.+)$/);
    const standaloneBoldMatch = trimmed.match(/^\*\*([^*]+)\*\*(:?)$/);
    const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    const olMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);

    if (headingMatch) {
      blocks.push({ type: 'heading', text: headingMatch[1].replace(/\*\*/g, '') });
    } else if (standaloneBoldMatch && trimmed.length < 72) {
      blocks.push({
        type: 'heading',
        text: `${standaloneBoldMatch[1]}${standaloneBoldMatch[2]}`,
      });
    } else if (ulMatch) {
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === 'ul') {
        prev.items.push(ulMatch[1]);
      } else {
        blocks.push({ type: 'ul', items: [ulMatch[1]] });
      }
    } else if (olMatch) {
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === 'ol') {
        prev.items.push({ num: olMatch[1], text: olMatch[2] });
      } else {
        blocks.push({ type: 'ol', items: [{ num: olMatch[1], text: olMatch[2] }] });
      }
    } else {
      blocks.push({ type: 'p', text: trimmed });
    }
  }

  return (
    <div className="space-y-2.5 font-sans text-[13.5px] leading-[1.6] text-white/85 break-words">
      {blocks.map((block, bIdx) => {
        if (block.type === 'heading') {
          return (
            <h4
              key={bIdx}
              className="font-display font-semibold text-white text-[14.5px] leading-[1.35] tracking-[-0.01em] pt-1"
            >
              {block.text}
            </h4>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={bIdx} className="space-y-2 my-1">
              {block.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[#FF492D] shrink-0"
                  />
                  <span className="flex-1 min-w-0 leading-[1.58] text-white/85">
                    {renderInlineMarkdown(item)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={bIdx} className="space-y-2 my-1">
              {block.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-label text-[11px] font-semibold text-[#FF492D] pt-[3px] shrink-0 tabular-nums">
                    {item.num.padStart(2, '0')}.
                  </span>
                  <span className="flex-1 min-w-0 leading-[1.58] text-white/85">
                    {renderInlineMarkdown(item.text)}
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        return <p key={bIdx}>{renderInlineMarkdown(block.text)}</p>;
      })}
    </div>
  );
}

/* Open Editorial Chat Messages Stream matching screenshot */
function MessagesStream({
  messages,
  isLoading,
  onAction,
  endRef,
}: {
  messages: Message[];
  isLoading: boolean;
  onAction: (a: string) => void;
  endRef: RefObject<HTMLDivElement>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  // Immediately pin to latest chat on drawer open, then smooth scroll on new messages
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (!mountedRef.current) {
      mountedRef.current = true;
      el.scrollTop = el.scrollHeight;
      const raf = requestAnimationFrame(() => {
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      });
      const tid = window.setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      }, 90);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(tid);
      };
    }

    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div
      ref={containerRef}
      className="relative z-10 flex-1 overflow-y-auto px-5 py-5 space-y-5 scrollbar-hide"
    >
      {messages.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
        >
          {msg.role === 'bot' ? (
            <div className="flex items-start gap-3 max-w-[94%]">
              <MiniOrbAvatar />
              <div className="flex-1 min-w-0">
                <BotMessageContent text={msg.text} />
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {msg.actions.map((a, idx) => (
                      <ActionButton key={idx} action={a} onClick={() => onAction(a)} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="ml-auto max-w-[82%] rounded-[18px] rounded-br-[6px] bg-[#1C1C1F] border border-white/[0.08] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <p className="font-sans text-[13.5px] leading-[1.55] text-white/95 break-words">
                {msg.text.startsWith('/') ? (
                  <>
                    <span className="text-[#FF492D] font-label font-medium">{msg.text.split(' ')[0]}</span>
                    {msg.text.includes(' ')
                      ? ` ${msg.text.slice(msg.text.indexOf(' ') + 1)}`
                      : ''}
                  </>
                ) : (
                  msg.text
                )}
              </p>
            </div>
          )}
        </motion.div>
      ))}
      {isLoading && <ThinkingRow />}
      <div ref={endRef} />
    </div>
  );
}

/* Bottom Floating Pill Input Bar matching "Ask the agent" screenshot */
function PillInputBar({
  input,
  isLoading,
  showCommands,
  filtered,
  inputRef,
  isMobile,
  onInputChange,
  onSubmit,
  onKeyDown,
  onCommandPick,
  onToggleCommands,
}: {
  input: string;
  isLoading: boolean;
  showCommands: boolean;
  filtered: typeof SLASH_COMMANDS;
  inputRef: RefObject<HTMLInputElement>;
  isMobile?: boolean;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onCommandPick: (cmd: string) => void;
  onToggleCommands: () => void;
}) {
  const canSend = Boolean(input.trim()) && !isLoading;

  return (
    <div
      className="relative z-10 px-4 pt-2 pb-4 shrink-0"
      style={isMobile ? { paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 1rem))' } : undefined}
    >
      {/* Floating Slash Command Palette */}
      <AnimatePresence>
        {showCommands && filtered.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-full left-4 right-4 mb-2 rounded-2xl bg-[#161619] border border-white/[0.1] shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden z-20"
          >
            <div className="px-3.5 py-2 border-b border-white/[0.06] flex items-center justify-between">
              <span className="font-label font-semibold text-[10px] tracking-[0.16em] uppercase text-white/40">
                Quick Commands
              </span>
              <span className="font-label font-semibold text-[10px] uppercase text-[#FF492D]">Tab</span>
            </div>
            <div className="max-h-52 overflow-y-auto py-1">
              {filtered.map(({ cmd, desc, icon }) => (
                <button
                  key={cmd}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onCommandPick(cmd);
                  }}
                  className="w-full flex items-center gap-3 px-3.5 py-2 text-left hover:bg-white/[0.05] transition-colors"
                >
                  <span className="w-4 text-center font-label font-semibold text-[11px] text-[#FF492D]">
                    {icon}
                  </span>
                  <span className="font-label font-medium text-[12px] text-white">{cmd}</span>
                  <span className="font-sans text-[11px] text-white/45 ml-auto truncate">
                    {desc}
                  </span>
                  <ChevronRight size={11} className="text-white/35 shrink-0" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rounded Input Pill */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 rounded-full bg-[#17171A] border border-white/[0.1] focus-within:border-[#FF492D]/55 pl-4 pr-2 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          placeholder="Ask the agent"
          className="flex-1 min-w-0 bg-transparent font-sans text-[13.5px] text-white placeholder:text-white/35 focus:outline-none caret-[#FF492D]"
          disabled={isLoading}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />

        <button
          type="button"
          onClick={onToggleCommands}
          title="Quick commands (/)"
          aria-label="Toggle quick commands"
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            showCommands
              ? 'text-[#FF492D] bg-[#FF492D]/15'
              : 'text-white/40 hover:text-white hover:bg-white/[0.06]'
          }`}
        >
          <Command size={14} />
        </button>

        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200 ${
            canSend
              ? 'bg-[#FF492D] border-[#FF492D] text-white shadow-[0_0_18px_rgba(255,73,45,0.45)] hover:scale-105'
              : 'bg-[#252528] border-white/[0.08] text-white/40 cursor-not-allowed'
          }`}
        >
          <ArrowUp size={15} />
        </button>
      </form>
    </div>
  );
}

/* Reset Confirmation Modal */
function ClearModal({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <motion.div
      className="absolute inset-0 z-30 flex items-center justify-center bg-black/75 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="mx-6 w-full max-w-[280px] rounded-2xl p-5 bg-[#151518] border border-white/[0.1] shadow-2xl"
        initial={{ scale: 0.93, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.93, opacity: 0 }}
        transition={{ duration: 0.18 }}
      >
        <div className="flex items-center gap-2.5 mb-2.5">
          <AlertTriangle size={16} className="text-[#FF492D] shrink-0" />
          <span className="font-display font-medium text-white text-[14px]">
            Reset conversation?
          </span>
        </div>
        <p className="font-sans text-[12px] text-white/55 mb-5 leading-relaxed">
          This clears your current chat history with Ali&apos;s Agent.
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2 rounded-full font-label text-[11px] uppercase tracking-[0.08em] font-semibold border border-white/[0.1] text-white/70 hover:bg-white/[0.05] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2 rounded-full font-label text-[11px] uppercase tracking-[0.08em] font-semibold bg-[#FF492D] text-white hover:bg-[#e53e22] transition-colors"
          >
            Reset
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* Clean minimalist animated shimmer callout pill — no dot, arrow, or close button */
function AttractCallout({
  text,
  onOpen,
}: {
  text: string;
  onOpen: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.92 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        x: [0, -4, 0],
      }}
      exit={{ opacity: 0, y: 8, scale: 0.92 }}
      transition={{
        opacity: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        x: { duration: 2.2, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' },
      }}
      className="flex items-center rounded-full bg-[#0E0E10]/95 backdrop-blur-xl border border-white/[0.12] px-4 py-2 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.32)] cursor-pointer select-none max-w-[calc(100vw-6.5rem)]"
      onClick={onOpen}
    >
      <motion.span
        key={text}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0, backgroundPosition: ['200% 0%', '-200% 0%'] }}
        transition={{
          opacity: { duration: 0.3 },
          y: { duration: 0.3 },
          backgroundPosition: { duration: 3.4, repeat: Infinity, ease: 'linear' },
        }}
        className="font-label text-[11.5px] sm:text-[12px] font-medium tracking-[0.04em] bg-clip-text text-transparent whitespace-nowrap"
        style={{
          backgroundImage:
            'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 38%, #FF6B52 50%, #FFFFFF 62%, #FFFFFF 100%)',
          backgroundSize: '200% 100%',
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

export default function FloatingCTAs() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAttract, setShowAttract] = useState(false);
  const [attractIdx, setAttractIdx] = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCommands, setShowCommands] = useState(false);
  const [cmdFilter, setCmdFilter] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const initMsg = useCallback(
    (): Message => ({
      role: 'bot',
      text: INIT_TEXT,
      actions: ['SHOW_PROJECTS', 'SHOW_CONTACT_FORM'],
      timestamp: new Date(),
    }),
    []
  );

  /* Persist chat history */
  useEffect(() => {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setMessages(Array.isArray(parsed) && parsed.length > 0 ? parsed : [initMsg()]);
      } catch {
        setMessages([initMsg()]);
      }
    } else {
      setMessages([initMsg()]);
    }
  }, [initMsg]);

  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  /* Attraction text popup: appears after 6s, stays visible briefly (3.8s), disappears, then loops with different messages */
  useEffect(() => {
    if (isOpen) {
      setShowAttract(false);
      return;
    }

    let showTimer = 0;
    let hideTimer = 0;
    let cancelled = false;

    const scheduleCycle = (delayMs: number, advanceIndex: boolean) => {
      showTimer = window.setTimeout(() => {
        if (cancelled) return;
        if (advanceIndex) {
          setAttractIdx((prev) => (prev + 1) % ATTRACT_MESSAGES.length);
        }
        setShowAttract(true);
        hideTimer = window.setTimeout(() => {
          if (cancelled) return;
          setShowAttract(false);
          scheduleCycle(6500, true);
        }, 3800);
      }, delayMs);
    };

    scheduleCycle(6000, false);

    return () => {
      cancelled = true;
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [isOpen]);

  /* Focus input & ensure bottom scroll when opened */
  useEffect(() => {
    if (isOpen) {
      const scrollId = window.setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
      }, 120);
      const focusId = window.setTimeout(() => inputRef.current?.focus(), 220);
      return () => {
        clearTimeout(scrollId);
        clearTimeout(focusId);
      };
    }
  }, [isOpen]);

  /* Action handler */
  const handleAction = useCallback((action: string) => {
    const map: Record<string, string> = {
      SHOW_CONTACT_FORM: 'contact',
      SHOW_PROJECTS: 'projects',
      SHOW_SKILLS: 'tools',
      SHOW_EXPERIENCE: 'experience',
      SHOW_DESIGN: 'projects',
    };
    if (action === 'DOWNLOAD_RESUME') {
      window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
      return;
    }
    const id = map[action];
    if (id) {
      setIsOpen(false);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 280);
    }
  }, []);

  /* Slash command executor */
  const execSlash = useCallback(
    (cmd: string) => {
      setInput('');
      setShowCommands(false);
      switch (cmd) {
        case '/clear':
          localStorage.removeItem(CHAT_STORAGE_KEY);
          setMessages([initMsg()]);
          return;
        case '/help':
          setMessages((prev) => [
            ...prev,
            { role: 'user', text: '/help', timestamp: new Date() },
            {
              role: 'bot',
              text: `Available quick commands:\n${SLASH_COMMANDS.map((c) => `${c.cmd} — ${c.desc}`).join('\n')}`,
              timestamp: new Date(),
            },
          ]);
          return;
        case '/projects':
          handleAction('SHOW_PROJECTS');
          break;
        case '/skills':
          handleAction('SHOW_SKILLS');
          break;
        case '/experience':
          handleAction('SHOW_EXPERIENCE');
          break;
        case '/contact':
          handleAction('SHOW_CONTACT_FORM');
          break;
        case '/resume':
          handleAction('DOWNLOAD_RESUME');
          break;
        case '/design':
          handleAction('SHOW_DESIGN');
          break;
      }
      setMessages((prev) => [...prev, { role: 'user', text: cmd, timestamp: new Date() }]);
    },
    [initMsg, handleAction]
  );

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    if (val.startsWith('/')) {
      setShowCommands(true);
      setCmdFilter(val.slice(1).toLowerCase());
    } else {
      setShowCommands(false);
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Escape') setShowCommands(false);
      if (e.key === 'Tab' && showCommands) {
        e.preventDefault();
        const first = SLASH_COMMANDS.find((c) => c.cmd.slice(1).startsWith(cmdFilter));
        if (first) {
          setInput(first.cmd);
          setShowCommands(false);
        }
      }
    },
    [showCommands, cmdFilter]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim() || isLoading) return;
      if (input.startsWith('/')) {
        execSlash(input.trim());
        return;
      }
      const userMsg = input.trim();
      setInput('');
      setShowCommands(false);
      setMessages((prev) => [...prev, { role: 'user', text: userMsg, timestamp: new Date() }]);
      setIsLoading(true);
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: userMsg,
            history: messages.map((m) => ({
              role: m.role === 'bot' ? 'assistant' : m.role,
              content: m.text,
            })),
          }),
        });
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { role: 'bot', text: data.reply, actions: data.actions, timestamp: new Date() },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            text: 'Connection issue right now. Please try again or reach Ali directly at syedaliaskarizaidi1@gmail.com.',
            actions: ['SHOW_CONTACT_FORM'],
            timestamp: new Date(),
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [input, isLoading, execSlash, messages]
  );

  const handleCommandPick = useCallback((cmd: string) => {
    setInput(cmd);
    setShowCommands(false);
    inputRef.current?.focus();
  }, []);

  const filtered = SLASH_COMMANDS.filter(
    (c) => c.cmd.slice(1).startsWith(cmdFilter) || c.desc.toLowerCase().includes(cmdFilter)
  );

  const handleClear = useCallback(() => {
    localStorage.removeItem(CHAT_STORAGE_KEY);
    setMessages([initMsg()]);
    setShowDeleteModal(false);
  }, [initMsg]);

  const inputProps = {
    input,
    isLoading,
    showCommands,
    filtered,
    inputRef,
    onInputChange: handleInputChange,
    onSubmit: handleSubmit,
    onKeyDown: handleKeyDown,
    onCommandPick: handleCommandPick,
    onToggleCommands: () => setShowCommands((p) => !p),
  };

  return (
    <>
      {/* Full-viewport dimmed backdrop focusing visual attention onto open Chatbot */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[5px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── FULL-HEIGHT RIGHT-TO-LEFT SLIDING CHATBOT DRAWER ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            aria-label="Ali's AI Agent"
            className="fixed inset-y-0 right-0 z-[60] h-[100dvh] w-full sm:w-[440px] lg:w-[clamp(440px,38.5vw,600px)] flex flex-col bg-[#0E0E10]/[0.97] md:bg-[#0E0E10]/95 backdrop-blur-md md:backdrop-blur-2xl border-l border-white/[0.09] shadow-[-24px_0_80px_-12px_rgba(0,0,0,0.85)] overflow-hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Subtle Ambient Warm Orange Diffusion matching Image Glow Gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 top-1/4 w-72 h-80 rounded-full bg-[#FF492D]/[0.11] blur-[80px]"
            />
            <ChatHeader
              onClose={() => setIsOpen(false)}
              onClear={() => setShowDeleteModal(true)}
            />
            <MessagesStream
              messages={messages}
              isLoading={isLoading}
              onAction={handleAction}
              endRef={messagesEndRef}
            />
            <PillInputBar {...inputProps} isMobile />

            <AnimatePresence>
              {showDeleteModal && (
                <ClearModal
                  onConfirm={handleClear}
                  onCancel={() => setShowDeleteModal(false)}
                />
              )}
            </AnimatePresence>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── ORB LAUNCHER (Hidden when drawer is open) ── */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 lg:right-6 z-50 flex items-center gap-2.5 lg:gap-3"
            style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom, 1.25rem))' }}
          >
            <AnimatePresence>
              {showAttract && (
                <AttractCallout
                  text={ATTRACT_MESSAGES[attractIdx]}
                  onOpen={() => setIsOpen(true)}
                />
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open Ali's AI Agent"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              style={{ backgroundColor: 'transparent', border: 'none', boxShadow: 'none' }}
              className="relative w-[62px] h-[62px] lg:w-[70px] lg:h-[70px] rounded-full p-0 bg-transparent cursor-pointer focus:outline-none shrink-0"
            >
              <Orb
                colors={ORB_COLORS}
                backgroundColor="transparent"
                bleed={0.15}
                glow={1.3}
                hoverIntensity={1.1}
                trail={2.6}
                rotateOnHover
                followCursor
                highlight={1.6}
                speed={1.4}
                intro
              />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
