import React, { useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GithubIcon, LinkedinIcon } from './Icons';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';

export const Contact: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    await navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);

    if (!reducedMotion) {
      const rect = button.getBoundingClientRect();
      const origin = {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      };
      // Lazy-load canvas-confetti only when triggered
      const confettiModule = await import('canvas-confetti');
      confettiModule.default({
        particleCount: 45,
        spread: 60,
        startVelocity: 26,
        origin,
        disableForReducedMotion: true,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold">
              <Mail className="w-3.5 h-3.5" />
              Contact
            </span>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-primary"
            >
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary">
              {PERSONAL_INFO.status}. Reach out directly by email or connect on GitHub and LinkedIn.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct Channels (5 cols) */}
          <Reveal delayMs={60} className="lg:col-span-5">
            <TiltCard className="p-6 sm:p-7 h-full flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-ink-primary">
                  Direct Channels
                </h3>

                {/* Copy Email Card with Confetti Burst */}
                <div className="p-4 rounded-2xl bg-bg-elevated/70 border border-line-subtle flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      Email
                    </span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="link-underline font-medium text-sm text-ink-primary break-all mt-0.5"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <MagneticButton
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-accent-primary-soft border border-line-strong text-accent-primary font-mono text-xs font-semibold hover:opacity-85 transition-opacity"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-accent-emerald" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </MagneticButton>
                </div>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-bg-elevated/70 border border-line-subtle hover:border-line-strong flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-bg-secondary border border-line-subtle flex items-center justify-center text-ink-primary">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        GitHub
                      </span>
                      <span className="font-medium text-sm text-ink-primary group-hover:text-accent-primary transition-colors">
                        @dodlasakethreddy
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent-primary transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-bg-elevated/70 border border-line-subtle hover:border-line-strong flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-bg-secondary border border-line-subtle flex items-center justify-center text-ink-primary">
                      <LinkedinIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        LinkedIn
                      </span>
                      <span className="font-medium text-sm text-ink-primary group-hover:text-accent-primary transition-colors">
                        {PERSONAL_INFO.name}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent-primary transition-colors" />
                </a>
              </div>

              <div className="pt-4 border-t border-line-subtle flex items-center gap-2 font-mono text-xs text-ink-muted">
                <MapPin className="w-4 h-4 text-accent-primary flex-shrink-0" />
                <span>{PERSONAL_INFO.location} ({PERSONAL_INFO.timeZone})</span>
              </div>
            </TiltCard>
          </Reveal>

          {/* Message Composer (7 cols) */}
          <Reveal delayMs={140} className="lg:col-span-7">
            <TiltCard className="p-6 sm:p-7 h-full" maxTiltDeg={3}>
              <h3 className="font-display text-lg font-bold text-ink-primary mb-1">
                Send a Message
              </h3>
              <p className="text-xs text-ink-muted mb-5">
                Drafts an email directly in your mail client addressed to {PERSONAL_INFO.email}.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-accent-emerald-soft border border-accent-emerald/30 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-accent-emerald mx-auto" />
                  <h4 className="font-display text-base font-bold text-ink-primary">
                    Email Draft Opened
                  </h4>
                  <p className="text-xs text-ink-secondary">
                    Thank you for reaching out. You can also copy {PERSONAL_INFO.email} directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block font-mono text-xs text-ink-secondary">
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-sm text-ink-primary placeholder:text-ink-muted focus:border-line-strong focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block font-mono text-xs text-ink-secondary">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-sm text-ink-primary placeholder:text-ink-muted focus:border-line-strong focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block font-mono text-xs text-ink-secondary">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Internship / Engineering Role / Collaboration"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-sm text-ink-primary placeholder:text-ink-muted focus:border-line-strong focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block font-mono text-xs text-ink-secondary">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about the opportunity or project..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-bg-elevated border border-line-subtle text-sm text-ink-primary placeholder:text-ink-muted focus:border-line-strong focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <MagneticButton
                    type="submit"
                    className="w-full py-3 px-5 rounded-xl bg-accent-primary text-white dark:text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-4 h-4" />
                    <span>Compose Email</span>
                  </MagneticButton>
                </form>
              )}
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
