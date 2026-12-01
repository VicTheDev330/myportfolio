import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  Award,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { IMPACT_METRICS, PORTFOLIO_PROFILE } from '../data/portfolioData';

const METRIC_ICONS = {
  award: Award,
  activity: Activity,
  'trending-down': TrendingDown,
  zap: Zap,
};

export default function ContactAndFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<'idle' | 'sent' | 'fallback'>('idle');
  const [formError, setFormError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback handled silently
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setIsSending(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PORTFOLIO_PROFILE.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: `Portfolio Contact: ${trimmedName}`,
            _replyto: trimmedEmail,
            _template: 'table',
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Relay unavailable');
      }

      const data = await response.json();
      if (data.success === 'true' || data.success === true) {
        setDeliveryStatus('sent');
      } else {
        setDeliveryStatus('fallback');
      }
    } catch {
      setDeliveryStatus('fallback');
    } finally {
      setIsSending(false);
    }
  };

  const handleResetForm = () => {
    setDeliveryStatus('idle');
    setName('');
    setEmail('');
    setMessage('');
    setFormError('');
  };

  return (
    <>
      {/* Full-Width Metrics Band matching template */}
      <section
        aria-label="Key engineering metrics"
        className="border-b border-zinc-200/70 bg-zinc-50 py-14 dark:border-zinc-800/70 dark:bg-[#0A0A0B]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric, idx) => {
              const Icon = METRIC_ICONS[metric.iconName];
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 text-[#FF5A1F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 tabular-nums sm:text-3xl dark:text-white">
                      {metric.value}
                    </p>
                    <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                      {metric.label}
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {metric.context}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="border-b border-zinc-200/70 bg-white py-16 sm:py-20 lg:py-24 dark:border-zinc-800/70 dark:bg-[#0E0E10]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Direct Contact Details & Socials */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
                Let&apos;s Work Together
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                Get In Touch
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                Seeking Junior Cloud &amp; DevOps Engineer opportunities. Feel free to reach out for full-time roles, infrastructure automation projects, or technical discussions.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-[#141416]">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/12 text-[#FF5A1F]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PORTFOLIO_PROFILE.email}`}
                        className="block truncate text-sm font-semibold text-zinc-900 hover:text-[#FF5A1F] dark:text-zinc-100 dark:hover:text-[#FF5A1F]"
                      >
                        {PORTFOLIO_PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] dark:border-zinc-700 dark:bg-[#1B1B1F] dark:text-zinc-300"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-[#141416]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/12 text-[#FF5A1F]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Phone
                    </p>
                    <a
                      href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-sm font-semibold text-zinc-900 tabular-nums hover:text-[#FF5A1F] dark:text-zinc-100 dark:hover:text-[#FF5A1F]"
                    >
                      {PORTFOLIO_PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-[#141416]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/12 text-[#FF5A1F]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {PORTFOLIO_PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#141416]">
                {deliveryStatus !== 'idle' ? (
                  <div className="py-8 text-center">
                    <div
                      className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
                        deliveryStatus === 'sent'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-[#FF5A1F]/15 text-[#FF5A1F]'
                      }`}
                    >
                      {deliveryStatus === 'sent' ? (
                        <Check className="h-6 w-6" />
                      ) : (
                        <Mail className="h-6 w-6" />
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-zinc-950 dark:text-white">
                      {deliveryStatus === 'sent'
                        ? 'Message Sent Successfully'
                        : 'Send Directly via Email App'}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
                      {deliveryStatus === 'sent' ? (
                        <>
                          Thanks, {name}. Your message has been dispatched to{' '}
                          <span className="font-medium text-zinc-900 dark:text-zinc-200">
                            {PORTFOLIO_PROFILE.email}
                          </span>
                          . (If this is your first submission, check your inbox once to confirm the FormSubmit activation link.)
                        </>
                      ) : (
                        <>
                          Thanks, {name}. Direct relay could not reach the mail service from this network—click below to send your pre-filled message directly to{' '}
                          <span className="font-medium text-zinc-900 dark:text-zinc-200">
                            {PORTFOLIO_PROFILE.email}
                          </span>
                          .
                        </>
                      )}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#FF5A1F] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E04810]"
                      >
                        <Mail className="h-4 w-4" />
                        <span>
                          {deliveryStatus === 'sent'
                            ? 'Also Open in Email App'
                            : 'Open Email App to Send'}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex h-11 items-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#1B1B1F] dark:text-zinc-200 dark:hover:bg-zinc-800"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#FF5A1F] focus:outline-none focus:ring-1 focus:ring-[#FF5A1F] dark:border-zinc-800 dark:bg-[#1B1B1F] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="h-11 w-full rounded-lg border border-zinc-200 bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#FF5A1F] focus:outline-none focus:ring-1 focus:ring-[#FF5A1F] dark:border-zinc-800 dark:bg-[#1B1B1F] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the Cloud / DevOps opportunity or project..."
                        className="w-full rounded-lg border border-zinc-200 bg-white p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#FF5A1F] focus:outline-none focus:ring-1 focus:ring-[#FF5A1F] dark:border-zinc-800 dark:bg-[#1B1B1F] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#FF5A1F] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E04810] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#141416]"
                    >
                      {isSending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-50 py-12 dark:bg-[#0A0A0B]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-zinc-200 pb-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M4 6L12.5 26H16.5L25 6H20.2L14.5 20.2L8.8 6H4Z" fill="#FF5A1F" />
                  <path
                    d="M21 18V23C21 24.6569 22.3431 26 24 26H27V22.5H24.8V18H21Z"
                    className="fill-zinc-900 dark:fill-white"
                  />
                </svg>
                <span className="font-display text-base font-bold text-zinc-950 dark:text-white">
                  {PORTFOLIO_PROFILE.fullName}
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
                RHCSA-certified Cloud &amp; DevOps Engineer focused on scalable AWS infrastructure, Infrastructure as Code, and reliable Linux automation.
              </p>
              <div className="mt-5">
                <a
                  href={PORTFOLIO_PROFILE.resumePdfUrl}
                  download="Victor_Johnson_Resume.pdf"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-100 dark:hover:border-[#FF5A1F] dark:hover:text-[#FF5A1F]"
                >
                  <Download className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-white">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'About', href: '#about' },
                  { label: 'Skills', href: '#skills' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-zinc-600 transition-colors hover:text-[#FF5A1F] dark:text-zinc-400 dark:hover:text-[#FF5A1F]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="font-display text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-white">
                Connect
              </h3>
              <div className="mt-3 flex items-center gap-2.5">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-300"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-300"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-300"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-4 text-xs font-medium text-[#FF5A1F]">
                {PORTFOLIO_PROFILE.availability}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-500">
            <p>© {new Date().getFullYear()} {PORTFOLIO_PROFILE.fullName}. All rights reserved.</p>
            <p>{PORTFOLIO_PROFILE.location}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
