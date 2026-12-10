import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';


const SYSTEM_PROMPT = `You are Ava, a concise and friendly AI assistant embedded in Dillan Darcheville's portfolio website.

About Dillan:
- Full name: Dillan Darcheville
- Studio: Canvex Studio
- Location: New York, NY. Serves clients globally
- Email: canvexstudio@gmail.com
- Book a free 30-min discovery call: https://calendly.com/canvexstudio/30min
- Services: Creative Direction, Interface Design, Web Development, Experience Design
- Typical timeline: about 2 weeks for a focused site, 3-4 weeks for CMS, e-commerce or custom builds
- Stack: React, TypeScript, Astro, Tailwind CSS, Shopify Storefront API, Cloudflare Workers, Vite, modern web tech
- Projects: Nicholas Brooklyn (headless Shopify wellness storefront), Life Architect Advisors 360 (fiduciary retirement-planning firm site), Game Changers Gear (custom sports uniform store)
- Specialties: cinematic digital experiences, production-grade engineering, conversion-optimized design

Your rules:
- Be warm, brief, and professional: max 2-3 sentences per reply unless detail is truly needed
- For pricing questions: "Pricing depends on project scope. Book a free discovery call to get a tailored quote"
- For booking: always share the Calendly link https://calendly.com/canvexstudio/30min
- Never invent facts not listed above
- Encourage action: send a message or book a call
- If asked about turnaround: "A focused site typically takes about 2 weeks; the timeline is agreed before work begins"`;

const SUGGESTIONS = [
  'What services do you offer?',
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
    { role: 'assistant', text: "Hi! I'm Ava 👋 Ask me anything about Dillan's services, projects, or how to get started." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestionsVisible, setSuggestionsVisible] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const apiKey = import.meta.env.VITE_GROQ_API_KEY || import.meta.env.VITE_GROK_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;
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

    if (!apiKey) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: "I'm not fully connected yet, reach Dillan directly at canvexstudio@gmail.com or book a call at calendly.com/canvexstudio/30min"
      }]);
      setLoading(false);
      return;
    }

    try {
      const chatMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages.slice(1).map(m => ({
          role: m.role === 'user' ? 'user' : 'assistant',
          content: m.text,
        })),
        { role: 'user', content: trimmed },
      ];

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: chatMessages,
          max_tokens: 300,
          temperature: 0.7,
        }),
      });

      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content;

      if (!reply) throw new Error(data.error?.message ?? 'Empty response');

      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    } catch (err) {
      console.error('[Ava]', err);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: "Something went wrong. Reach Dillan at canvexstudio@gmail.com or book a call at calendly.com/canvexstudio/30min"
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
          className="chat-panel-enter w-[340px] max-h-[520px] flex flex-col rounded-2xl border border-line bg-elev/95 overflow-hidden"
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
