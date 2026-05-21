import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiX, FiRefreshCw, FiMinimize2, FiMessageCircle } from 'react-icons/fi';
import { chat } from '../services/endpoints';
import { useAuth } from '../context/AuthContext';

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi there! 👋 I'm **BookFlow Assistant**.\n\nI can help you with bookings, pricing, free services, refunds, payments, and more.\n\nWhat would you like to know?",
};

const QUICK_SUGGESTIONS = [
  { label: '📅 How do I book?',            text: 'How do I book an appointment?' },
  { label: '🆓 Which services are free?',  text: 'Which services are free?' },
  { label: '❌ Refund policy?',            text: 'What is the refund policy?' },
  { label: '💳 Payment methods?',          text: 'What payment methods are accepted?' },
  { label: '🔄 Can I reschedule?',         text: 'Can I reschedule my appointment?' },
  { label: '🩺 Medical categories?',       text: 'What medical specialties are available?' },
  { label: '🎫 Coupon codes?',             text: 'What coupon codes are available?' },
  { label: '📞 Contact support?',          text: 'How do I contact support?' },
];

const MAX_INPUT_LENGTH = 500;

// ── Bot avatar ───────────────────────────────────────────────────────────────
function BotAvatar({ size = 'md' }) {
  const sz = size === 'sm' ? 'w-6 h-6' : 'w-8 h-8';
  const icon = size === 'sm' ? 14 : 16;
  return (
    <div className={`${sz} rounded-full flex-shrink-0 grid place-items-center bg-blue-600`}>
      <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
        <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7H3a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 10 4a2 2 0 0 1 2-2z"/>
        <path d="M3 14v3a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-3"/>
        <circle cx="8" cy="14" r="1" fill="white" stroke="none"/>
        <circle cx="16" cy="14" r="1" fill="white" stroke="none"/>
      </svg>
    </div>
  );
}

// ── Typing indicator ─────────────────────────────────────────────────────────
function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-0.5">
      {[0,1,2].map(i => (
        <motion.span key={i}
          className="w-1.5 h-1.5 rounded-full bg-slate-400"
          animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// ── Message renderer ─────────────────────────────────────────────────────────
function MessageText({ content }) {
  const parts = content.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span className="text-sm leading-relaxed whitespace-pre-wrap">
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={i}>{part.slice(2,-2)}</strong>
          : part
      )}
    </span>
  );
}

const SHOW_SOURCE = false;
function SourceBadge({ source }) {
  if (!SHOW_SOURCE || !source) return null;
  const colors = { faq: 'bg-emerald-100 text-emerald-700', fallback: 'bg-amber-100 text-amber-700', guard: 'bg-red-100 text-red-700' };
  return <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1 inline-block ${colors[source] || 'bg-slate-100 text-slate-500'}`}>{source}</span>;
}

// ── Main component ────────────────────────────────────────────────────────────
export default function AIChatWidget() {
  const { user } = useAuth();
  const [open,       setOpen]       = useState(false);
  const [minimized,  setMinimized]  = useState(false);
  const [messages,   setMessages]   = useState([WELCOME_MESSAGE]);
  const [input,      setInput]      = useState('');
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const bottomRef = useRef(null);
  const inputRef  = useRef(null);
  const abortRef  = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (open && !minimized) setTimeout(() => inputRef.current?.focus(), 280);
  }, [open, minimized]);

  useEffect(() => {
    if (!open) return;
    setUnreadCount(0);
  }, [open]);

  const appendMessage = msg => {
    setMessages(prev => [...prev, msg]);
    if (!open) setUnreadCount(n => n + 1);
  };

  const send = useCallback(async text => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');
    setError(null);
    appendMessage({ role: 'user', content: msg });
    setLoading(true);

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current  = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const { reply, source } = await chat.send(msg);
      appendMessage({ role: 'assistant', content: reply, source });
    } catch (err) {
      if (err.name === 'AbortError' || err.code === 'ERR_CANCELED') {
        appendMessage({ role: 'assistant', content: "The request timed out. Please try again or contact support@bookflow.app.", source: 'error' });
      } else if (err.response?.status === 429) {
        appendMessage({ role: 'assistant', content: "You're sending messages too quickly. Please wait a moment.", source: 'rate_limit' });
      } else {
        setError('Connection error. Check your internet and try again.');
        appendMessage({ role: 'assistant', content: "I'm having trouble connecting right now. Please try again.", source: 'error' });
      }
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }, [input, loading]);

  const clearSession = async () => {
    await chat.clear().catch(() => {});
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setUnreadCount(0);
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const showSuggestions = messages.length <= 1 && !loading;

  if (!user) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* ── Chat panel ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1,   y: 0  }}
            exit={{ opacity: 0, scale: 0.9,    y: 20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="w-[340px] sm:w-[370px] flex flex-col rounded-2xl overflow-hidden border border-slate-200"
            style={{
              height: '520px',
              background: '#ffffff',
              boxShadow: '0 20px 60px rgba(0,0,0,.15), 0 4px 16px rgba(0,0,0,.08)',
            }}
          >
            {/* Header */}
            <div className="flex-shrink-0 px-4 py-3 flex items-center justify-between bg-blue-600">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 grid place-items-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7H3a7 7 0 0 1 7-7h1V5.73A2 2 0 0 1 10 4a2 2 0 0 1 2-2z"/>
                    <path d="M3 14v3a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-3"/>
                    <circle cx="8" cy="14" r="1" fill="white" stroke="none"/>
                    <circle cx="16" cy="14" r="1" fill="white" stroke="none"/>
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-none">BookFlow Assistant</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-pulse" />
                    <span className="text-blue-100 text-xs">FAQ Support · Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button onClick={() => setMinimized(true)} title="Minimize"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition text-white/70 hover:text-white">
                  <FiMinimize2 size={14} />
                </button>
                <button onClick={clearSession} title="Clear conversation"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition text-white/70 hover:text-white">
                  <FiRefreshCw size={14} />
                </button>
                <button onClick={() => setOpen(false)} title="Close"
                  className="p-1.5 rounded-lg hover:bg-white/15 transition text-white/70 hover:text-white">
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* Topic pills */}
            <div className="flex-shrink-0 px-3 py-2 bg-slate-50 border-b border-slate-200 flex gap-1.5 overflow-x-auto scrollbar-hide">
              {['Pricing', 'Free Services', 'Refunds', 'Rescheduling', 'Payments'].map(t => (
                <button key={t} onClick={() => send(t)}
                  className="flex-shrink-0 text-[10px] font-medium px-2.5 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition whitespace-nowrap">
                  {t}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
              {messages.map((m, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                  className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>

                  {m.role === 'assistant' && <BotAvatar size="sm" />}

                  <div className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} max-w-[82%]`}>
                    <div className={`px-3.5 py-2.5 rounded-2xl ${
                      m.role === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-sm'
                        : 'bg-slate-100 text-slate-800 rounded-tl-sm'
                    }`}>
                      <MessageText content={m.content} />
                    </div>
                    <SourceBadge source={m.source} />
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2 items-center">
                  <BotAvatar size="sm" />
                  <div className="px-3.5 py-2.5 bg-slate-100 rounded-2xl rounded-tl-sm">
                    <TypingDots />
                  </div>
                </motion.div>
              )}

              {showSuggestions && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                  className="mt-2">
                  <p className="text-xs text-slate-400 mb-2 ml-8 font-medium">Suggested questions:</p>
                  <div className="flex flex-wrap gap-2 ml-8">
                    {QUICK_SUGGESTIONS.map(s => (
                      <button key={s.label} onClick={() => send(s.text)}
                        className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all duration-150 font-medium">
                        {s.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              <AnimatePresence>
                {error && (
                  <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mx-2 px-3 py-2 bg-red-50 border border-red-100 rounded-xl flex items-center justify-between">
                    <span className="text-xs text-red-600">{error}</span>
                    <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 ml-2"><FiX size={13} /></button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex-shrink-0 px-3 py-3 bg-white border-t border-slate-200">
              <form onSubmit={e => { e.preventDefault(); send(); }} className="flex items-end gap-2">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value.slice(0, MAX_INPUT_LENGTH))}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about bookings, services, pricing…"
                    disabled={loading}
                    rows={1}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 disabled:opacity-50 transition placeholder:text-slate-400 text-slate-800 leading-snug"
                    style={{ minHeight: '40px', maxHeight: '96px' }}
                  />
                  {input.length > MAX_INPUT_LENGTH * 0.8 && (
                    <span className="absolute right-2 bottom-1.5 text-[9px] text-slate-400">
                      {input.length}/{MAX_INPUT_LENGTH}
                    </span>
                  )}
                </div>
                <motion.button
                  type="submit"
                  disabled={!input.trim() || loading}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl grid place-items-center text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-40 flex-shrink-0">
                  <FiSend size={14} />
                </motion.button>
              </form>
              <p className="text-center text-[10px] text-slate-400 mt-1.5">
                FAQ Assistant · BookFlow Support
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Minimized bar ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && minimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            onClick={() => setMinimized(false)}
            className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-blue-600 text-white cursor-pointer hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
            <div className="w-6 h-6 rounded-full bg-white/20 grid place-items-center">
              <FiMessageCircle size={13} className="text-white" />
            </div>
            <span className="text-sm font-medium">BookFlow Assistant</span>
            <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-pulse" />
            <FiX size={13} className="text-white/60 hover:text-white ml-1 transition-colors"
              onClick={e => { e.stopPropagation(); setOpen(false); setMinimized(false); }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Toggle button ─────────────────────────────────────────────── */}
      <motion.button
        onClick={() => { setOpen(o => !o); setMinimized(false); }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        title="BookFlow AI Assistant"
        className="relative w-14 h-14 rounded-full grid place-items-center bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-lg shadow-blue-200">
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close"
              initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}>
              <FiX size={22} />
            </motion.div>
          ) : (
            <motion.div key="open"
              initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}>
              <FiMessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unread badge */}
        <AnimatePresence>
          {!open && unreadCount > 0 && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full grid place-items-center border-2 border-white">
              {unreadCount > 9 ? '9+' : unreadCount}
            </motion.span>
          )}
          {!open && unreadCount === 0 && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
              className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white" />
          )}
        </AnimatePresence>
      </motion.button>

    </div>
  );
}
