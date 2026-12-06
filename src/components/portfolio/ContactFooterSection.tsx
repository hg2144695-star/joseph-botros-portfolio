import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Lock, Send } from 'lucide-react';
import { submitContactInquiry } from '../../services/portfolioService';
import type { ProfileDto } from '../../types/portfolio';

interface ContactFooterSectionProps {
  profile: ProfileDto;
  onReplayIntro: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  profile,
  onReplayIntro,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [mailtoFallbackUrl, setMailtoFallbackUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setHasError(false);
    setMailtoFallbackUrl(null);
    setStatusMessage('Sending your message…');

    try {
      const res = await submitContactInquiry({ name, email, message }, botcheck);
      setHasError(!res.accepted);
      setStatusMessage(res.message);
      setMailtoFallbackUrl(res.mailtoFallbackUrl ?? null);
      if (res.accepted) {
        setName('');
        setEmail('');
        setMessage('');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Cream Contact Section matching Whdan's "Let's build." */}
      <section
        id="contact"
        className="border-t border-[var(--wh-dark-12)] py-16 sm:py-24"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2
                  id="contact-heading"
                  className="font-display text-4xl font-extrabold tracking-tight text-[var(--wh-dark)] sm:text-6xl"
                  style={{ textWrap: 'balance' }}
                >
                  Let&apos;s build.
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--wh-dark-80)]">
                  Looking for an entry-level or internship role in AI, machine learning, or data science. Have a role or project in mind? Send a message.
                </p>
              </div>

              <dl className="mt-10 space-y-4 border-t border-[var(--wh-dark-12)] pt-7 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-[var(--wh-dark-50)]">Based in</dt>
                  <dd className="font-medium text-[var(--wh-dark)]">
                    {profile.location}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-[var(--wh-dark-50)]">Availability</dt>
                  <dd className="font-medium text-[var(--wh-dark)]">
                    AI / ML / Data Science Roles
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-[var(--wh-dark-50)]">Email</dt>
                  <dd className="flex items-center gap-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-medium text-[var(--wh-dark)] hover:text-[var(--wh-accent)]"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--wh-dark-12)] text-[var(--wh-dark-50)] hover:border-[var(--wh-dark)] hover:text-[var(--wh-dark)]"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--wh-accent)]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <dt className="text-[var(--wh-dark-50)]">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="font-mono-tabular font-medium text-[var(--wh-dark)] hover:text-[var(--wh-accent)]"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[var(--wh-dark-12)] bg-white/70 p-6 sm:p-8"
                noValidate
              >
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold text-[var(--wh-dark-50)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full rounded-xl border border-[var(--wh-dark-12)] bg-[var(--wh-cream)] px-4 py-3 text-sm text-[var(--wh-dark)] placeholder:text-[var(--wh-dark-50)] focus:border-[var(--wh-dark)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold text-[var(--wh-dark-50)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      required
                      className="w-full rounded-xl border border-[var(--wh-dark-12)] bg-[var(--wh-cream)] px-4 py-3 text-sm text-[var(--wh-dark)] placeholder:text-[var(--wh-dark-50)] focus:border-[var(--wh-dark)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold text-[var(--wh-dark-50)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details or project scope..."
                    required
                    className="w-full resize-none rounded-xl border border-[var(--wh-dark-12)] bg-[var(--wh-cream)] px-4 py-3 text-sm text-[var(--wh-dark)] placeholder:text-[var(--wh-dark-50)] focus:border-[var(--wh-dark)] focus:outline-none"
                  />
                </div>

                {statusMessage && (
                  <div className="mt-4 space-y-2" role="status" aria-live="polite">
                    <p
                      className={`text-sm font-medium ${
                        hasError ? 'text-[var(--wh-accent)]' : 'text-[var(--wh-dark)]'
                      }`}
                    >
                      {statusMessage}
                    </p>
                    {mailtoFallbackUrl && (
                      <a
                        href={mailtoFallbackUrl}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wh-dark)] underline underline-offset-4 hover:text-[var(--wh-accent)]"
                      >
                        <span>Open in Email App</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--wh-dark)] px-6 py-3.5 text-sm font-semibold text-[var(--wh-cream)] transition-colors duration-150 hover:bg-[var(--wh-accent)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Submit'}</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Dark #111 Footer matching Whdan's Footer, /Quick links cream buttons & Giant Wordmark */}
      <footer className="bg-[var(--wh-dark)] pt-14 pb-8 text-[var(--wh-cream)]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-[var(--wh-cream-12)] pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-3xl font-bold leading-tight tracking-tight text-[var(--wh-cream)] sm:text-4xl">
                Building
                <br />
                Intelligent AI Systems.
              </p>
              <p className="mt-3 text-sm text-[var(--wh-cream-50)]">
                {profile.university}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium text-[var(--wh-cream)]">
                /Quick links
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'Home', href: '#hero-section' },
                  { label: 'About', href: '#bio-section' },
                  { label: 'Projects', href: '#services' },
                  { label: 'Experience', href: '#experience' },
                  { label: 'Certificates', href: '#certificates' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-lg bg-[var(--wh-cream)] px-4 py-2 font-display text-sm font-medium text-[var(--wh-dark)] transition-colors duration-150 hover:bg-[var(--wh-accent)] hover:text-[var(--wh-cream)]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-medium text-[var(--wh-cream)]">
                /Contact
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--wh-cream-80)]">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-[var(--wh-cream)]"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[var(--wh-cream)]"
                  >
                    {profile.phone}
                  </a>
                </li>
                <li className="text-[var(--wh-cream-50)]">{profile.location}</li>
                <li className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--wh-accent)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--wh-accent)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--wh-cream-12)] px-3 py-1.5 text-xs text-[var(--wh-cream-80)] hover:border-[var(--wh-accent)] hover:text-[var(--wh-cream)]"
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>Replay Intro</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 overflow-hidden">
            <p
              className="wh-giant-wordmark select-none text-center text-[var(--wh-cream)] uppercase"
              style={{ fontSize: 'clamp(4rem, 16vw, 13.5rem)' }}
            >
              {profile.shortBrand}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--wh-cream-12)] pt-5 text-xs text-[var(--wh-cream-50)]">
            <span>
              © {profile.yearLabel} {profile.fullName}
            </span>
            <span>{profile.primaryTitle}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
