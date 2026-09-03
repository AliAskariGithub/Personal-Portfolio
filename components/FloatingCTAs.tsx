'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Send, Trash2, AlertTriangle,
  ExternalLink, Mail, FileText, Briefcase, Code, Image, ChevronRight,
} from 'react-feather';
import { useState, useRef, useEffect, useCallback, RefObject } from 'react';
import { RiRobot3Fill } from 'react-icons/ri';

/* ════════════════════════════════════════════════════════════════
   TYPES & CONSTANTS
════════════════════════════════════════════════════════════════ */
interface Message {
  role: 'user' | 'bot';
  text: string;
  actions?: string[];
  timestamp?: Date;
}

const CHAT_STORAGE_KEY = 'ali-askari-chat-messages';

const POPUP_MESSAGES = [
  "Hi! Want to know more about Ali?",
  "Ask me about AI projects!",
  "Curious about Ali's skills?",
  "Need a developer? Let's chat!",
  "Explore Ali's portfolio!",
  "Looking for an AI expert?",
  "Hi there! How can I help?",
  "Want to hire Ali? Let's talk!",
];

const SLASH_COMMANDS = [
  { cmd: '/help',       desc: 'Show available commands',  icon: '?' },
  { cmd: '/projects',   desc: 'View featured projects',   icon: '◈' },
  { cmd: '/skills',     desc: 'Browse tech stack',        icon: '⚡' },
  { cmd: '/experience', desc: 'View work history',        icon: '◉' },
  { cmd: '/contact',    desc: 'Open contact form',        icon: '✉' },
  { cmd: '/resume',     desc: 'Download CV / resume',     icon: '↓' },
  { cmd: '/design',     desc: 'See graphic design work',  icon: '✦' },
  { cmd: '/clear',      desc: 'Clear terminal session',   icon: '✕' },
];

const INIT_TEXT =
  "Welcome to Ali's AI Terminal! I'm your assistant for everything about Ali Askari. Type /help for commands or just ask me anything. 🚀";

/* ════════════════════════════════════════════════════════════════
   PURE SUB-COMPONENTS  (defined OUTSIDE FloatingCTAs so React
   never unmounts/remounts them on parent re-render)
════════════════════════════════════════════════════════════════ */

/* ── Typing dots ───────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex items-start gap-2 px-1 py-1">
      <span className="font-mono text-[10px] mt-0.5 flex-shrink-0" style={{ color: '#9D4CCC' }}>
        sys@ali:~$
      </span>
      <div className="flex items-center gap-1.5 mt-1">
        {[0, 0.2, 0.4].map((delay, i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#9D4CCC' }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, delay, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Action chip ───────────────────────────────────────────── */
function ActionButton({ action, onClick }: { action: string; onClick: () => void }) {
  const CONFIGS: Record<string, { icon: typeof Mail; label: string }> = {
    SHOW_CONTACT_FORM: { icon: Mail,         label: 'contact --open'    },
    SHOW_PROJECTS:     { icon: Code,         label: 'projects --view'   },
    SHOW_SKILLS:       { icon: Briefcase,    label: 'skills --list'     },
    SHOW_EXPERIENCE:   { icon: FileText,     label: 'experience --show' },
    SHOW_DESIGN:       { icon: Image,        label: 'design --gallery'  },
    DOWNLOAD_RESUME:   { icon: ExternalLink, label: 'resume --download' },
  };
  const cfg = CONFIGS[action] ?? { icon: ExternalLink, label: action.toLowerCase() };
  const Icon = cfg.icon;
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-mono text-xs border transition-colors"
      style={{ background: 'rgba(157,76,204,0.07)', borderColor: 'rgba(157,76,204,0.28)', color: '#c47ef5' }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background     = 'rgba(157,76,204,0.16)';
        (e.currentTarget as HTMLElement).style.borderColor   = 'rgba(157,76,204,0.55)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background     = 'rgba(157,76,204,0.07)';
        (e.currentTarget as HTMLElement).style.borderColor   = 'rgba(157,76,204,0.28)';
      }}
    >
      <span className="opacity-50">$</span>
      <Icon size={10} />
      <span>{cfg.label}</span>
    </button>
  );
}

/* ── Header ────────────────────────────────────────────────── */
function TerminalHeader({
  onClose, onClear, compact = false,
}: { onClose: () => void; onClear: () => void; compact?: boolean }) {
  return (
    <div
      className="flex items-center justify-between flex-shrink-0 select-none"
      style={{
        background: '#111115',
        borderBottom: '1px solid rgba(157,76,204,0.18)',
        padding: compact ? '9px 14px' : '11px 16px',
      }}
    >
      <div className="flex items-center gap-2">
        <button
          onClick={onClose}
          className="w-3 h-3 rounded-full hover:opacity-75 transition-opacity focus:outline-none"
          style={{ background: '#ff5f57' }}
          aria-label="Close"
        />
        <span className="w-3 h-3 rounded-full block" style={{ background: '#ffbd2e' }} />
        <span className="w-3 h-3 rounded-full block" style={{ background: '#28c840' }} />
        <span className="font-mono text-[11px] ml-2.5" style={{ color: '#4a4a5e' }}>
          ali-askari&nbsp;<span style={{ color: '#5a5a6e' }}>~</span>&nbsp;ai-terminal
        </span>
      </div>
      <div className="flex items-center gap-0.5">
        <button
          onClick={onClear}
          className="p-1.5 rounded hover:bg-white/5 transition-colors focus:outline-none"
          style={{ color: '#4a4a5e' }}
          aria-label="Clear chat"
        >
          <Trash2 size={compact ? 13 : 14} />
        </button>
        <button
          onClick={onClose}
          className="p-1.5 rounded hover:bg-white/5 transition-colors focus:outline-none"
          style={{ color: '#4a4a5e' }}
          aria-label="Close"
        >
          <X size={compact ? 15 : 16} />
        </button>
      </div>
    </div>
  );
}

/* ── Status bar ────────────────────────────────────────────── */
function StatusBar({ label }: { label: string }) {
  return (
    <div
      className="px-4 py-1.5 font-mono text-[11px] flex items-center gap-2 flex-shrink-0"
      style={{ background: '#0d0d11', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#4a4a5e' }}
    >
      <span className="text-green-500 text-[10px]">●</span>
      <span>{label}</span>
      <span style={{ color: '#9D4CCC' }}>· type /help</span>
    </div>
  );
}

/* ── Messages list ─────────────────────────────────────────── */
function MessagesList({
  messages, isLoading, onAction, endRef,
}: {
  messages: Message[];
  isLoading: boolean;
  onAction: (a: string) => void;
  endRef: RefObject<HTMLDivElement>;
}) {
  const fmtTime = (d?: Date) =>
    d ? new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

  return (
    <div className="overflow-y-auto px-3 py-3 space-y-4 flex-1" style={{ background: '#0a0a0d' }}>
      {messages.map((msg, i) => (
        <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
          {msg.role === 'bot' ? (
            <div className="w-full max-w-[93%]">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px]" style={{ color: '#9D4CCC' }}>sys@ali:~$</span>
                <span className="font-mono text-[10px]" style={{ color: '#3a3a50' }}>{fmtTime(msg.timestamp)}</span>
              </div>
              <div
                className="px-3 py-2.5 rounded-md rounded-tl-none font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words"
                style={{ background: 'rgba(157,76,204,0.07)', border: '1px solid rgba(157,76,204,0.14)', color: '#ccc8e0' }}
              >
                {msg.text}
              </div>
              {msg.actions && msg.actions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {msg.actions.map((a, idx) => (
                    <ActionButton key={idx} action={a} onClick={() => onAction(a)} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="max-w-[85%]">
              <div className="flex items-center gap-2 mb-1 justify-end">
                <span className="font-mono text-[10px]" style={{ color: '#3a3a50' }}>{fmtTime(msg.timestamp)}</span>
                <span className="font-mono text-[10px]" style={{ color: '#9D4CCC' }}>you@terminal:~$</span>
              </div>
              <div
                className="px-3 py-2.5 rounded-md rounded-tr-none font-mono text-[13px] leading-relaxed break-words"
                style={{ background: 'rgba(157,76,204,0.18)', border: '1px solid rgba(157,76,204,0.28)', color: '#e4dcf5' }}
              >
                {msg.text.startsWith('/')
                  ? <><span style={{ color: '#c47ef5' }}>{msg.text.split(' ')[0]}</span>{msg.text.includes(' ') ? ' ' + msg.text.slice(msg.text.indexOf(' ') + 1) : ''}</>
                  : msg.text
                }
              </div>
            </div>
          )}
        </div>
      ))}
      {isLoading && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
}

/* ── Input area ────────────────────────────────────────────── */
function InputArea({
  input, isLoading, showCommands, filtered, inputRef, isMobile,
  onInputChange, onSubmit, onKeyDown, onCommandPick,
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
}) {
  return (
    <div
      className="relative flex-shrink-0"
      style={{ background: '#0c0c10', borderTop: '1px solid rgba(157,76,204,0.13)' }}
    >
      {/* Slash palette */}
      <AnimatePresence>
        {showCommands && filtered.length > 0 && (
          <motion.div
            className="absolute bottom-full left-0 right-0 z-10 overflow-hidden"
            style={{
              background: '#0f0f14',
              border: '1px solid rgba(157,76,204,0.22)',
              borderBottom: 'none',
              borderRadius: '8px 8px 0 0',
            }}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
          >
            <div className="px-3 py-1.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <span className="font-mono text-[10px] tracking-widest" style={{ color: '#3a3a52' }}>COMMANDS</span>
            </div>
            {filtered.map(({ cmd, desc, icon }) => (
              <button
                key={cmd}
                className="w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-white/[0.04] transition-colors"
                onMouseDown={e => { e.preventDefault(); onCommandPick(cmd); }}
              >
                <span className="w-4 text-center font-mono text-[11px]" style={{ color: '#9D4CCC' }}>{icon}</span>
                <span className="font-mono text-[12px]" style={{ color: '#c47ef5' }}>{cmd}</span>
                <span className="font-mono text-[11px] ml-auto truncate" style={{ color: '#3a3a52' }}>{desc}</span>
                <ChevronRight size={10} style={{ color: '#3a3a52', flexShrink: 0 }} />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={onSubmit} className="px-3 pt-3 pb-2.5">
        {/* Prompt row */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="font-mono text-[12px] flex-shrink-0 select-none" style={{ color: '#9D4CCC' }}>
            <span style={{ color: '#5a5a72' }}>you</span>
            <span style={{ color: '#3a3a52' }}>@</span>
            <span style={{ color: '#9D4CCC' }}>terminal</span>
            <span style={{ color: '#3a3a52' }}>:~$</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={onInputChange}
            onKeyDown={onKeyDown}
            placeholder="Send a message... (type / for commands)"
            className="flex-1 bg-transparent font-mono text-[13px] focus:outline-none placeholder:text-white/20"
            style={{ color: '#d0ccdf', caretColor: '#9D4CCC' }}
            disabled={isLoading}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </div>

        {/* Icon bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {/* Status dot — purple when loading */}
            <span
              className="w-2.5 h-2.5 rounded-full border-2 block"
              style={{ borderColor: isLoading ? '#9D4CCC' : '#252535' }}
            />
            {isLoading && (
              <span className="font-mono text-[10px]" style={{ color: '#9D4CCC' }}>processing...</span>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors disabled:opacity-25"
            style={{ background: input.trim() && !isLoading ? '#9D4CCC' : 'rgba(157,76,204,0.12)' }}
            aria-label="Send"
          >
            <Send size={14} className="text-white" />
          </button>
        </div>
      </form>

      {isMobile && <div style={{ height: 'env(safe-area-inset-bottom, 0px)' }} />}
    </div>
  );
}

/* ── Clear confirmation modal ──────────────────────────────── */
function ClearModal({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(4px)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <motion.div
        className="mx-5 w-full max-w-[270px] rounded-xl p-5 font-mono"
        style={{ background: '#0f0f14', border: '1px solid rgba(157,76,204,0.35)' }}
        initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }}
        transition={{ duration: 0.18 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={15} className="text-red-400 flex-shrink-0" />
          <span className="text-white text-[13px] font-semibold">rm -rf ./chat-history</span>
        </div>
        <p className="text-[12px] mb-4 leading-relaxed" style={{ color: '#7a7a90' }}>
          Permanently deletes all conversation history. This cannot be undone.
        </p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 py-1.5 rounded text-[12px] border transition-colors hover:bg-white/5"
            style={{ borderColor: 'rgba(255,255,255,0.08)', color: '#7a7a90' }}
          >
            cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-1.5 rounded text-[12px] bg-red-500/90 text-white hover:bg-red-500 transition-colors"
          >
            confirm
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════════════════════════════ */
export default function FloatingCTAs() {
  const [isOpen,          setIsOpen]          = useState(false);
  const [messages,        setMessages]        = useState<Message[]>([]);
  const [input,           setInput]           = useState('');
  const [isLoading,       setIsLoading]       = useState(false);
  const [showPopup,       setShowPopup]       = useState(false);
  const [popupIdx,        setPopupIdx]        = useState(0);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCommands,    setShowCommands]    = useState(false);
  const [cmdFilter,       setCmdFilter]       = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef       = useRef<HTMLInputElement>(null);

  const initMsg = useCallback((): Message => ({
    role: 'bot', text: INIT_TEXT, timestamp: new Date(),
  }), []);

  /* Persist */
  useEffect(() => {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    if (saved) {
      try {
        const p = JSON.parse(saved);
        setMessages(Array.isArray(p) && p.length > 0 ? p : [initMsg()]);
      } catch { setMessages([initMsg()]); }
    } else { setMessages([initMsg()]); }
  }, [initMsg]);

  useEffect(() => {
    if (messages.length > 0) localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  /* Popup */
  useEffect(() => {
    if (isOpen) { setShowPopup(false); return; }
    const fire = () => setTimeout(() => {
      setPopupIdx(p => (p + 1) % POPUP_MESSAGES.length);
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3500);
    }, 6000 + Math.random() * 6000);
    const t = fire(); const iv = setInterval(fire, 12000);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, [isOpen]);

  /* Scroll + focus */
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isLoading]);
  useEffect(() => { if (isOpen) setTimeout(() => inputRef.current?.focus(), 250); }, [isOpen]);

  /* Action handler */
  const handleAction = useCallback((action: string) => {
    const map: Record<string, string> = {
      SHOW_CONTACT_FORM: 'contact', SHOW_PROJECTS: 'projects',
      SHOW_SKILLS: 'tools', SHOW_EXPERIENCE: 'experience', SHOW_DESIGN: 'graphic-portfolio',
    };
    if (action === 'DOWNLOAD_RESUME') { window.open('/resume.pdf', '_blank'); return; }
    const id = map[action];
    if (id) { setIsOpen(false); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300); }
  }, []);

  /* Slash command executor */
  const execSlash = useCallback((cmd: string) => {
    setInput(''); setShowCommands(false);
    switch (cmd) {
      case '/clear':
        localStorage.removeItem(CHAT_STORAGE_KEY);
        setMessages([initMsg()]); return;
      case '/help':
        setMessages(prev => [...prev,
          { role: 'user', text: '/help', timestamp: new Date() },
          { role: 'bot', text: `Available commands:\n${SLASH_COMMANDS.map(c => `  ${c.cmd.padEnd(12)} — ${c.desc}`).join('\n')}`, timestamp: new Date() },
        ]); return;
      case '/projects':   handleAction('SHOW_PROJECTS');     break;
      case '/skills':     handleAction('SHOW_SKILLS');       break;
      case '/experience': handleAction('SHOW_EXPERIENCE');   break;
      case '/contact':    handleAction('SHOW_CONTACT_FORM'); break;
      case '/resume':     handleAction('DOWNLOAD_RESUME');   break;
      case '/design':     handleAction('SHOW_DESIGN');       break;
    }
    setMessages(prev => [...prev, { role: 'user', text: cmd, timestamp: new Date() }]);
  }, [initMsg, handleAction]);

  /* Input change */
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    if (val.startsWith('/')) { setShowCommands(true); setCmdFilter(val.slice(1).toLowerCase()); }
    else setShowCommands(false);
  }, []);

  /* Key down */
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') setShowCommands(false);
    if (e.key === 'Tab' && showCommands) {
      e.preventDefault();
      const first = SLASH_COMMANDS.find(c => c.cmd.slice(1).startsWith(cmdFilter));
      if (first) { setInput(first.cmd); setShowCommands(false); }
    }
  }, [showCommands, cmdFilter]);

  /* Submit */
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    if (input.startsWith('/')) { execSlash(input.trim()); return; }
    const userMsg = input.trim();
    setInput(''); setShowCommands(false);
    setMessages(prev => [...prev, { role: 'user', text: userMsg, timestamp: new Date() }]);
    setIsLoading(true);
    try {
      const res  = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages.map(m => ({ role: m.role === 'bot' ? 'assistant' : m.role, content: m.text })) }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.reply, actions: data.actions, timestamp: new Date() }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Connection error. Try again or reach Ali at syedaliaskrizaidi1@gmail.com', actions: ['SHOW_CONTACT_FORM'], timestamp: new Date() }]);
    } finally { setIsLoading(false); }
  }, [input, isLoading, execSlash, messages]);

  /* Command pick from palette */
  const handleCommandPick = useCallback((cmd: string) => {
    setInput(cmd); setShowCommands(false); inputRef.current?.focus();
  }, []);

  const filtered = SLASH_COMMANDS.filter(c =>
    c.cmd.slice(1).startsWith(cmdFilter) || c.desc.toLowerCase().includes(cmdFilter)
  );

  const handleClear = useCallback(() => {
    localStorage.removeItem(CHAT_STORAGE_KEY);
    setMessages([initMsg()]);
    setShowDeleteModal(false);
  }, [initMsg]);

  /* ── Shared props objects ──────────────────────────────── */
  const inputProps = {
    input, isLoading, showCommands, filtered, inputRef,
    onInputChange: handleInputChange,
    onSubmit: handleSubmit,
    onKeyDown: handleKeyDown,
    onCommandPick: handleCommandPick,
  };

  /* ══════════════════════════════════════════════════════════ */
  return (
    <>
      {/* ── DESKTOP ─────────────────────────────────────── */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="absolute bottom-[58px] right-0 w-[370px] rounded-xl overflow-hidden flex flex-col"
              style={{
                background: '#0a0a0d',
                border: '1px solid rgba(157,76,204,0.22)',
                boxShadow: '0 0 0 1px rgba(157,76,204,0.08), 0 20px 60px rgba(0,0,0,0.75)',
                maxHeight: '540px', minHeight: '300px',
              }}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <TerminalHeader onClose={() => setIsOpen(false)} onClear={() => setShowDeleteModal(true)} />
              <StatusBar label="Connected · groq-llama-3.3" />
              <MessagesList messages={messages} isLoading={isLoading} onAction={handleAction} endRef={messagesEndRef} />
              <InputArea {...inputProps} />
              <AnimatePresence>
                {showDeleteModal && <ClearModal onConfirm={handleClear} onCancel={() => setShowDeleteModal(false)} />}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Popup bubble */}
        <AnimatePresence>
          {showPopup && !isOpen && (
            <motion.div
              className="absolute bottom-[58px] right-0 px-3.5 py-2 rounded-lg cursor-pointer font-mono text-[12px] select-none whitespace-nowrap w-max"
              style={{ background: '#9D4CCC', boxShadow: '0 4px 18px rgba(157,76,204,0.45)' }}
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.92 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(true)}
            >
              <span style={{ color: 'rgba(255,255,255,0.6)', marginRight: 6 }}>$</span>
              <span className="text-white font-medium">{POPUP_MESSAGES[popupIdx]}</span>
              <span className="absolute -bottom-1.5 right-4 w-3 h-3 rotate-45 block" style={{ background: '#9D4CCC' }} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAB */}
        <motion.button
          onClick={() => setIsOpen(p => !p)}
          className="relative w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden"
          style={{
            background: isOpen ? '#111116' : '#9D4CCC',
            border: isOpen ? '1px solid rgba(157,76,204,0.35)' : '1px solid transparent',
            boxShadow: isOpen ? 'none' : '0 0 22px rgba(157,76,204,0.55)',
          }}
          whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }}
        >
          {isOpen ? (
            <X size={18} className="text-purple" />
          ) : (
            <>
              <motion.span className="absolute inset-0 rounded-xl" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%)' }}
                animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.75, 0.5] }} transition={{ duration: 2.2, repeat: Infinity }} />
              <RiRobot3Fill size={20} className="text-white relative z-10" />
              <motion.span className="absolute inset-0 rounded-xl border-2 border-purple"
                animate={{ scale: [1, 1.52], opacity: [0.7, 0] }} transition={{ duration: 2, repeat: Infinity }} />
            </>
          )}
        </motion.button>
      </div>

      {/* ── MOBILE ──────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-[60] flex flex-col"
            style={{ background: '#0a0a0d' }}
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <TerminalHeader compact onClose={() => setIsOpen(false)} onClear={() => setShowDeleteModal(true)} />
            <StatusBar label="Connected · ai-terminal" />
            <MessagesList messages={messages} isLoading={isLoading} onAction={handleAction} endRef={messagesEndRef} />
            <InputArea {...inputProps} isMobile />
            <AnimatePresence>
              {showDeleteModal && <ClearModal onConfirm={handleClear} onCancel={() => setShowDeleteModal(false)} />}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile FAB */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed z-50 w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden"
        style={{ background: '#9D4CCC', bottom: 'max(1.25rem, env(safe-area-inset-bottom, 1.25rem))', right: '1.25rem', boxShadow: '0 0 22px rgba(157,76,204,0.55)' }}
        whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }}
      >
        <motion.span className="absolute inset-0 rounded-xl" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.75, 0.5] }} transition={{ duration: 2.2, repeat: Infinity }} />
        <RiRobot3Fill size={20} className="text-white relative z-10" />
        <motion.span className="absolute inset-0 rounded-xl border-2 border-purple"
          animate={{ scale: [1, 1.52], opacity: [0.7, 0] }} transition={{ duration: 2, repeat: Infinity }} />
      </motion.button>

      {/* Mobile popup */}
      <AnimatePresence>
        {showPopup && !isOpen && (
          <motion.div
            className="lg:hidden fixed z-50 font-mono text-[12px] px-3.5 py-2 rounded-lg cursor-pointer select-none whitespace-nowrap w-max"
            style={{
              background: '#9D4CCC',
              right: '1.25rem',
              bottom: 'calc(max(1.25rem, env(safe-area-inset-bottom, 1.25rem)) + 3.75rem)',
              boxShadow: '0 4px 18px rgba(157,76,204,0.45)',
            }}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsOpen(true)}
          >
            <span style={{ color: 'rgba(255,255,255,0.6)', marginRight: 6 }}>$</span>
            <span className="text-white font-medium">{POPUP_MESSAGES[popupIdx]}</span>
            <span className="absolute -bottom-1.5 right-4 w-3 h-3 rotate-45 block" style={{ background: '#9D4CCC' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
