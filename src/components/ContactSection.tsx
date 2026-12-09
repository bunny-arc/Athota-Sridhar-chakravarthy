import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from '../utils/portfolioLogic';
import { Reveal3D } from './Reveal3D';
import { TiltCard3D } from './TiltCard3D';

interface ContactSectionProps {
  onOpenDossier: () => void;
}

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  inquiryType: 'SDE-1 / Full-Stack Role',
  message: '',
};

export function ContactSection({ onOpenDossier }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHref, setSubmittedHref] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 5500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setToastMessage(
        field === 'email'
          ? 'Email copied to clipboard.'
          : 'Phone number copied to clipboard.'
      );
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    const mailto = buildMailtoHref(PROFILE.email, form);
    setSubmittedHref(mailto);
    setToastMessage(
      `Message prepared for ${PROFILE.firstName}! Your inquiry is ready to send.`
    );
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Interactive 3D Glass Contact Card */}
          <Reveal3D className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold text-[#38BDF8]">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&rsquo;s build something extraordinary
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
              Open to SDE-1, Full-Stack Software Engineering, and AI/ML roles in
              Bengaluru, remote, or anywhere across India. Copy a direct detail
              below or send a quick note.
            </p>

            <TiltCard3D
              maxTilt={3.5}
              className="mt-7 space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl shadow-[0_20px_50px_rgba(2,6,23,0.5)]"
            >
              {/* Email row + one-click copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B1222]/85 p-3.5 transition-colors hover:border-[#38BDF8]/40">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-white hover:text-[#38BDF8]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] text-slate-400">
                      Email
                    </span>
                    <span className="block truncate font-mono text-xs text-slate-100">
                      {PROFILE.email}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/55 hover:text-white cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone row + one-click copy */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B1222]/85 p-3.5 transition-colors hover:border-[#38BDF8]/40">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3 text-sm text-white hover:text-[#38BDF8]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#818CF8]/25 bg-[#818CF8]/10 text-[#818CF8]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] text-slate-400">
                      Phone
                    </span>
                    <span className="block font-mono text-xs text-slate-100 tabular-nums">
                      {PROFILE.phone}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#818CF8]/55 hover:text-white cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#818CF8]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub & LinkedIn */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B1222]/85 p-3.5 transition-colors hover:border-[#38BDF8]/45"
                >
                  <Github className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-white">
                      GitHub
                    </span>
                    <span className="block truncate font-mono text-[11px] text-slate-400">
                      @bunny-arc
                    </span>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B1222]/85 p-3.5 transition-colors hover:border-[#818CF8]/45"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#818CF8]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-white">
                      LinkedIn
                    </span>
                    <span className="block truncate font-mono text-[11px] text-slate-400">
                      Connect ↗
                    </span>
                  </div>
                </a>
              </div>

              {/* Live Flagship App */}
              <a
                href={PROFILE.flagshipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/[0.08] p-3.5 transition-colors hover:border-[#38BDF8]/65 hover:bg-[#38BDF8]/[0.14]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Globe className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-white">
                      Live Flagship App: The Bridge
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#BAE6FD]">
                      bridge-to-btech.web.app
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              </a>

              {/* One-Link Profile Sheet trigger */}
              <button
                type="button"
                onClick={onOpenDossier}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition-colors hover:border-[#818CF8]/50 hover:bg-[#818CF8]/[0.1] cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                  <div>
                    <span className="block text-xs font-semibold text-white">
                      Open All-in-One Profile Sheet
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      Copy plain-text summary, share link, or print PDF
                    </span>
                  </div>
                </div>
              </button>
            </TiltCard3D>
          </Reveal3D>

          {/* Right column: Interactive Send Message Form */}
          <Reveal3D delay={0.08} className="lg:col-span-7">
            <TiltCard3D
              maxTilt={2.5}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(2,6,23,0.5)] sm:p-8"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Send a message to Athota Sridhara Chakravarthy"
                className="space-y-5"
              >
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Send Message
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Share role details, interview availability, or engineering collaboration ideas.
                  </p>
                </div>

                {submittedHref && (
                  <div
                    role="status"
                    data-testid="contact-success-banner"
                    className="rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-4 text-sm text-[#E0F2FE]"
                  >
                    <p className="font-semibold text-white">
                      Message received &amp; ready to send.
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Thank you for reaching out! You can also launch your email
                      client directly with this pre-filled message.
                    </p>
                    <a
                      href={submittedHref}
                      className="mt-3 inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-3.5 py-1.5 text-xs font-semibold text-[#090D16] hover:brightness-110"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open pre-filled email</span>
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="e.g. Ananya Rao"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#0B1222]/85 px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38BDF8]/65 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#F87171]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#0B1222]/85 px-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38BDF8]/65 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#F87171]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.inquiryType}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, inquiryType: e.target.value }))
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-[#0B1222] px-3.5 text-sm text-white transition-colors focus:border-[#38BDF8]/65 focus:outline-none"
                  >
                    <option value="SDE-1 / Full-Stack Role">
                      SDE-1 / Full-Stack Role
                    </option>
                    <option value="AI / ML Engineering Role">
                      AI / ML Engineering Role
                    </option>
                    <option value="Project Collaboration">
                      Project Collaboration
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Tell me about the team, role, or engineering challenge..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0B1222]/85 p-3.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#38BDF8]/65 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#F87171]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    Direct email:{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-[#38BDF8] hover:underline"
                    >
                      {PROFILE.email}
                    </a>
                  </p>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-6 py-2.5 text-sm font-semibold text-[#090D16] shadow-[0_0_24px_rgba(56,189,248,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </TiltCard3D>
          </Reveal3D>
        </div>
      </div>

      {/* Instant confirmation toast notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          data-testid="contact-confirmation-toast"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-[#38BDF8]/40 bg-[#0D1628]/96 px-4 py-3.5 text-sm text-white shadow-[0_20px_50px_rgba(2,6,23,0.85)]"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]"
            aria-hidden="true"
          />
          <p className="flex-1 text-xs leading-relaxed text-slate-100">
            {toastMessage}
          </p>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            aria-label="Dismiss notification"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
