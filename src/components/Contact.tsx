import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, AlertCircle, CalendarDays, MessageSquare, ExternalLink } from 'lucide-react';
import emailjs from '@emailjs/browser';

type Tab = 'message' | 'schedule';

function CalendlyBookCard({ url }: { url: string }) {
  return (
    <div className="flex flex-col gap-8 p-10 rounded-2xl border border-line bg-elev/80">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-bold uppercase tracking-widest text-accent">Discovery Call</p>
        <p className="text-3xl font-display font-[560] tracking-[-0.035em] text-ink">30 Minutes · Free</p>
        <p className="text-ink-2 mt-1">via Google Meet</p>
      </div>
      <ul className="flex flex-col gap-3 text-sm text-ink-2">
        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />Discuss your project goals</li>
        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />Get a tailored creative approach</li>
        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />No commitment required</li>
      </ul>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-accent text-accent-ink rounded-full font-medium overflow-hidden transition-all hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-white"
      >
        <CalendarDays className="w-4 h-4" />
        Choose a Time
        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </a>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [activeTab, setActiveTab] = useState<Tab>('message');

  const calendlyUrl = (import.meta.env.VITE_CALENDLY_URL || 'https://calendly.com/your-username').trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus('sending');
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_test',
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_test',
        formRef.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_test' }
      );
      setStatus('success');
      formRef.current.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 md:py-36 border-t border-line relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left column, headline + context */}
          <div>
            <p className="section-index mb-6"><b>06</b> / Contact</p>
            <h2 id="contact-title" className="t-h2 mb-8" data-reveal>
              Tell me about your project.
            </h2>
            <p className="text-muted text-xl leading-relaxed max-w-md">
              Have a project in mind? Send a message or book a discovery call directly on my calendar.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-accent" />
                <span className="text-sm text-ink-2">Message replies within 24 hours</span>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays className="w-5 h-5 text-accent" />
                <span className="text-sm text-ink-2">30-min discovery calls available</span>
              </div>
            </div>
          </div>

          {/* Right column, tabbed panel */}
          <motion.div
            initial={{ x: 20 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Tab switcher */}
            <div className="flex gap-1 p-1 bg-elev/80 rounded-full border border-line mb-8 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-accent ${
                  activeTab === 'message'
                    ? 'bg-accent text-accent-ink'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Send a Message
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('schedule')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-accent ${
                  activeTab === 'schedule'
                    ? 'bg-accent text-accent-ink'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                <CalendarDays className="w-3.5 h-3.5" />
                Book a Call
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'message' && (
                <motion.div
                  key="message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="from_name" className="text-xs font-bold uppercase tracking-widest text-ink-2">Your Name</label>
                      <input
                        id="from_name"
                        type="text"
                        name="from_name"
                        required
                        placeholder="Jane Doe"
                        className="w-full px-5 py-4 rounded-2xl border border-line bg-elev/80 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="from_email" className="text-xs font-bold uppercase tracking-widest text-ink-2">Your Email</label>
                      <input
                        id="from_email"
                        type="email"
                        name="from_email"
                        required
                        placeholder="jane@example.com"
                        className="w-full px-5 py-4 rounded-2xl border border-line bg-elev/80 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-ink-2">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about your project..."
                        className="w-full px-5 py-4 rounded-2xl border border-line bg-elev/80 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending' || status === 'success'}
                      className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-accent text-accent-ink rounded-full font-medium overflow-hidden transition-all hover:scale-105 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {status === 'idle' && (
                        <>Send Message <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" /></>
                      )}
                      {status === 'sending' && 'Sending…'}
                      {status === 'success' && (
                        <><CheckCircle className="w-4 h-4" /> Message Sent!</>
                      )}
                      {status === 'error' && (
                        <><AlertCircle className="w-4 h-4" /> Failed. Try Again</>
                      )}
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>

                    <div aria-live="polite" aria-atomic="true" className="text-sm text-center">
                      {status === 'success' && (
                        <p className="text-accent">Your message is on its way. Expect a reply within 24 hours.</p>
                      )}
                      {status === 'error' && (
                        <p role="alert" className="text-red-400">
                          Something went wrong. Email me directly at canvexstudio@gmail.com
                        </p>
                      )}
                    </div>
                  </form>
                </motion.div>
              )}

              {activeTab === 'schedule' && (
                <motion.div
                  key="schedule"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <CalendlyBookCard url={calendlyUrl} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
