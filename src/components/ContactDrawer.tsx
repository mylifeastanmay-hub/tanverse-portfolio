import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_DETAILS } from '../data/portfolioData';
import { ArrowTextLink, SmallCapsule } from './OffBrandPrimitives';

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const API_BASE = import.meta.env.VITE_API_BASE || '';

export default function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DETAILS.directEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);

    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        });
        if (res.ok) {
          setSending(false);
          setSent(true);
          setName('');
          setEmail('');
          setMessage('');
          return;
        }
      } catch {
        // Gracefully fall back to direct mailto composition below
      }
    }

    const subject = encodeURIComponent(`Project Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
    window.open(`mailto:${CONTACT_DETAILS.directEmail}?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
    setSending(false);
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-[var(--gutter)]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1d1d1d]/30 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-drawer-title"
            initial={{ opacity: 0, y: 28, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.42, ease: [0.165, 0.84, 0.44, 1] }}
            className="ob-glass-modal relative z-10 w-full max-w-[760px] max-h-[88svh] overflow-y-auto rounded-[9.5px] p-4 sm:p-[30.5px]"
          >
            <div className="flex items-start justify-between gap-4 pb-4 sm:pb-5 border-b border-[rgba(111,111,111,0.2)]">
              <div>
                <span className="ob-eyebrow text-[#1d1d1d]/60 block mb-2">Start a conversation</span>
                <h3 id="contact-drawer-title" className="ob-scroll-statement text-[#1d1d1d]">
                  Get in touch
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="ob-focus ob-glass-canvas w-10 h-10 rounded-[9.5px] text-[#1d1d1d] flex items-center justify-center cursor-pointer transition-colors hover:bg-white shrink-0"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3L13 13M13 3L3 13" stroke="#1d1d1d" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 pt-6">
              <div className="md:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <p className="ob-body text-[#1d1d1d]/85">
                    Open to engineering internships, product collaborations, and building real-world AI or full-stack software.
                  </p>
                  <div className="pt-1 space-y-2">
                    <span className="ob-micro text-[#1d1d1d]/55 block">Direct email</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="ob-focus text-left ob-body text-[#1d1d1d] underline underline-offset-4 cursor-pointer break-all"
                    >
                      {CONTACT_DETAILS.directEmail}
                    </button>
                    <span className="ob-micro block text-[#1d1d1d]/55">
                      {copied ? 'Copied to clipboard' : 'Click to copy'}
                    </span>
                  </div>
                  <div className="pt-1 space-y-1">
                    <span className="ob-micro text-[#1d1d1d]/55 block">Base</span>
                    <p className="ob-body text-[#1d1d1d]">{CONTACT_DETAILS.location}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-[rgba(111,111,111,0.2)]">
                  <ArrowTextLink label="GitHub" href={CONTACT_DETAILS.githubUrl} external className="w-full" />
                  <ArrowTextLink label="LinkedIn" href={CONTACT_DETAILS.linkedinUrl} external className="w-full" />
                  <ArrowTextLink label="Resume PDF" href={CONTACT_DETAILS.resumeUrl} external className="w-full" />
                </div>
              </div>

              <div className="md:col-span-7">
                {sent ? (
                  <div className="py-10 flex flex-col items-start gap-5 border-t md:border-t-0 md:border-l border-[rgba(111,111,111,0.2)] pt-6 md:pt-0 md:pl-8">
                    <span className="ob-eyebrow text-[#1d1d1d]">Message ready</span>
                    <p className="ob-body-large text-[#1d1d1d]/85">
                      Thanks for reaching out. Your note has been routed to {CONTACT_DETAILS.directEmail}.
                    </p>
                    <SmallCapsule label="Send another" onClick={() => setSent(false)} />
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-[rgba(111,111,111,0.2)] pt-6 md:pt-0 md:pl-8"
                  >
                    <label className="flex flex-col gap-1.5">
                      <span className="ob-micro text-[#1d1d1d]/65">Name</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="ob-focus w-full bg-white/55 border border-[rgba(111,111,111,0.2)] rounded-[6.5px] px-3.5 py-2.5 ob-body text-[#1d1d1d] placeholder:text-[#1d1d1d]/40"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="ob-micro text-[#1d1d1d]/65">Email</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="ob-focus w-full bg-white/55 border border-[rgba(111,111,111,0.2)] rounded-[6.5px] px-3.5 py-2.5 ob-body text-[#1d1d1d] placeholder:text-[#1d1d1d]/40"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="ob-micro text-[#1d1d1d]/65">Message</span>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me what we are building..."
                        className="ob-focus w-full bg-white/55 border border-[rgba(111,111,111,0.2)] rounded-[6.5px] px-3.5 py-2.5 ob-body text-[#1d1d1d] placeholder:text-[#1d1d1d]/40 resize-none"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={sending}
                      className="ob-roll-trigger ob-focus inline-flex items-center justify-center gap-2 h-[46px] px-7 bg-[#1d1d1d] text-[#e5e4e0] rounded-[95.2px] ob-label cursor-pointer transition-opacity hover:opacity-85 disabled:opacity-50"
                    >
                      {sending ? 'Sending...' : 'Send message →'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
