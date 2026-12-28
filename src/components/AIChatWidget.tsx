import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';


// The assistant's instructions and the AI key live on the server, in api/chat.js.

const SUGGESTIONS = [
  'What does a website cost?',
  'How long does a project take?',
  'Book a discovery call',
];

type Message = { role: 'user' | 'assistant'; text: string };

function renderWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer"
        className="text-accent underline break-all">
        {part}
      </a>
    ) : part
  );
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  // Phones: the launcher waits until the hero has scrolled away, so it never sits on
  // top of the hero's main button; it then shares a row with the booking bar.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const onScroll = () => setSettled(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hi, I'm Ava, the studio's AI assistant. Ask me about prices, timing or how the work runs." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasUserMessages = messages.some(m => m.role === 'user');

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, messages]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setSuggestionsVisible(false);
    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages.slice(1), { role: 'user' as const, text: trimmed }]
            .slice(-10)
            .map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      if (!res.ok) throw new Error(`chat ${res.status}`);
      const { reply } = await res.json();
      if (!reply) throw new Error('Empty response');

      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    } catch (err) {
      console.error('[Ava]', err);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: "I can't answer right now. Email Dillan at canvexstudio@gmail.com or book a call at https://calendly.com/canvexstudio/30min"
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-4 right-4 lg:bottom-6 lg:right-6 z-[60] flex flex-col items-end gap-3 transition-[opacity,translate] duration-300 ease-out lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto ${settled || open ? '' : 'max-lg:opacity-0 max-lg:translate-y-4 max-lg:pointer-events-none max-lg:invisible'}`}>
      {open && (
        <div
          key="chat"
          className="chat-panel-enter w-[340px] max-h-[520px] flex flex-col rounded-2xl border border-line bg-elev overflow-hidden"
          role="dialog"
          aria-label="Chat with Ava, Canvex Studio AI assistant"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-base/60 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-ink">Ava</p>
                <p className="text-[10px] text-accent">Canvex Studio AI</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-ink-2 hover:text-ink transition-colors p-1 rounded focus-visible:ring-2 focus-visible:ring-accent"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-accent text-accent-ink rounded-br-sm'
                    : 'bg-elev border border-line text-ink rounded-bl-sm'
                }`}>
                  {renderWithLinks(msg.text)}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start" aria-label="Ava is typing">
                <div className="bg-elev border border-line px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {!hasUserMessages && suggestionsVisible && !loading && (
              <div className="flex flex-col gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-left text-xs px-3.5 py-2 rounded-xl border border-accent/20 text-accent bg-accent/5 hover:bg-accent/10 hover:border-accent/40 transition-all focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-line shrink-0">
            <form
              onSubmit={e => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 bg-elev border border-line rounded-full px-4 py-2 focus-within:border-accent/40 transition-colors"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-3 outline-none"
                aria-label="Type your message"
                disabled={loading}
                maxLength={500}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="text-accent disabled:opacity-30 hover:scale-110 transition-transform focus-visible:ring-2 focus-visible:ring-accent rounded"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-14 h-14 rounded-full bg-elev text-ink border border-line-strong flex items-center justify-center hover:border-ink-2 active:scale-[0.97] transition-[border-color,transform] duration-200 ease-out"
        aria-label={open ? 'Close AI chat' : 'Open AI chat assistant'}
        aria-expanded={open}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </div>
  );
}
