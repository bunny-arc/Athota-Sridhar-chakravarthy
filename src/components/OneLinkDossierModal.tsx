import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  HardDrive,
  Link2,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  QUICK_STATS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { buildPlainTextProfileSummary } from '../utils/portfolioLogic';

interface OneLinkDossierModalProps {
  open: boolean;
  onClose: () => void;
}

export function OneLinkDossierModal({
  open,
  onClose,
}: OneLinkDossierModalProps) {
  const [copiedType, setCopiedType] = useState<'link' | 'summary' | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedType('link');
      window.setTimeout(() => setCopiedType(null), 2200);
    } catch {
      setCopiedType(null);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextProfileSummary());
      setCopiedType('summary');
      window.setTimeout(() => setCopiedType(null), 2200);
    } catch {
      setCopiedType(null);
    }
  };

  const handleOpenDriveVault = () => {
    onClose();
    window.setTimeout(() => {
      document
        .getElementById('drive-vault')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="one-link-dossier-title"
      data-testid="one-link-dossier-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0C1322] shadow-[0_32px_90px_rgba(2,6,23,0.9)]">
        {/* Sticky modal header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0E1729] px-6 py-4">
          <div>
            <p className="font-mono text-xs font-medium text-[#38BDF8]">
              Complete One-Link Profile Sheet
            </p>
            <h2
              id="one-link-dossier-title"
              className="text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              {PROFILE.fullName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8]/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedType === 'link' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#818CF8]/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedType === 'summary' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#818CF8]" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenDriveVault}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8]/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <HardDrive className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Save to Drive</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-3.5 py-1.5 text-xs font-semibold text-[#090D16] transition-all hover:brightness-110 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close complete profile sheet"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#38BDF8] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable executive sheet */}
        <div className="space-y-7 overflow-y-auto p-6 sm:p-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs font-semibold text-[#38BDF8]">
              {PROFILE.statusBadge}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              {PROFILE.subtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-mono hover:text-[#38BDF8]"
              >
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono hover:text-[#38BDF8]"
              >
                <Phone className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <a
                href={PROFILE.flagshipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono font-medium text-[#38BDF8] hover:underline"
              >
                <span>bridge-to-btech.web.app</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 4 Impact Metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {QUICK_STATS.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
              >
                <div className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text font-mono text-xl font-bold text-transparent tabular-nums">
                  {s.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-white">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-base font-bold text-white">
              Experience (3 Internships · 9+ Months)
            </h3>
            <div className="mt-3 space-y-3">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {exp.role} ·{' '}
                      <span className="text-[#38BDF8]">{exp.organization}</span>
                    </p>
                    <span className="font-mono text-xs text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {exp.highlights[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Shipped Projects */}
          <div>
            <h3 className="text-base font-bold text-white">
              Shipped Projects ({PROJECTS.length})
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-white">
                      {proj.title}
                    </p>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-mono text-xs font-semibold text-[#38BDF8] hover:underline"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[#818CF8]">
                    {proj.impactNote}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-base font-bold text-white">
              Achievements &amp; Leadership
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ACHIEVEMENTS.map((ach) => (
                <div
                  key={ach.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <p className="font-mono text-[11px] text-[#38BDF8]">
                    {ach.metric}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white">
                    {ach.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-base font-bold text-white">
              Technical Skills (6 Domains)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((g) => (
                <div
                  key={g.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <p className="text-xs font-semibold text-[#38BDF8]">
                    {g.title}
                  </p>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-slate-300">
                    {g.skills.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <h3 className="text-sm font-bold text-white">Education</h3>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-300">
                {EDUCATION.map((edu) => (
                  <li key={edu.id}>
                    <span className="font-semibold text-white">{edu.degree}</span>{' '}
                    — {edu.institution} ({edu.score})
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <h3 className="text-sm font-bold text-white">
                Certifications ({CERTIFICATIONS.length})
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-300">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-white">{c.title}</span> ·{' '}
                    <span className="text-[#BAE6FD]">{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
