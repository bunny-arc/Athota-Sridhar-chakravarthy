import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectImage } from './ProjectImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-testid="project-case-study-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0C1322] shadow-[0_32px_90px_rgba(2,6,23,0.9)]">
        {/* Top banner */}
        <div className="relative h-48 w-full overflow-hidden bg-[#060A12] sm:h-60">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            title={project.title}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1322] via-[#0C1322]/45 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture details modal"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#090D16]/90 text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-slate-300">
              <span className="font-mono text-[#38BDF8]">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.period}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C7D2FE]">{project.impactNote}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-7 p-6 sm:p-8">
          {/* Metrics row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
              >
                <div className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text font-mono text-lg font-bold text-transparent tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold text-[#38BDF8]">
                Problem Context
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.caseStudy.problem}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs font-semibold text-[#818CF8]">
                System Architecture
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {project.caseStudy.architecture}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-[#38BDF8]">
              Key Engineering Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.caseStudy.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <h4 className="font-mono text-xs font-semibold text-slate-400">
              Outcome &amp; Impact
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
              {project.caseStudy.outcome}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-slate-400">
              Technology Stack
            </h4>
            <p className="mt-2 font-mono text-xs leading-relaxed text-[#BAE6FD]">
              {project.techStack.join(' · ')}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white cursor-pointer"
            >
              Close Details
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-5 py-2 text-xs font-semibold text-[#090D16] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  <span>Open Live Application</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2 text-xs font-semibold text-[#BAE6FD] transition-colors hover:bg-[#38BDF8]/20 whitespace-nowrap shrink-0"
              >
                Discuss this architecture
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
