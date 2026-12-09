import { useState } from 'react';
import { ArrowRight, ExternalLink, FileSpreadsheet, Mail } from 'lucide-react';
import { HERO_TECH_PILLS, PROFILE, QUICK_STATS } from '../data/portfolioData';
import { HeroScene3D } from './HeroScene3D';
import { TiltCard3D } from './TiltCard3D';

interface HeroSectionProps {
  onSelectTechPill: (tech: string) => void;
  onOpenDossier: () => void;
}

export function HeroSection({
  onSelectTechPill,
  onOpenDossier,
}: HeroSectionProps) {
  const [highlightedTech, setHighlightedTech] = useState<string | undefined>(
    undefined
  );

  const handleTechSelect = (tech: string) => {
    setHighlightedTech(tech);
    onSelectTechPill(tech);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] pb-16 pt-10 sm:pb-24 sm:pt-14"
    >
      {/* Subtle obsidian cyan/indigo atmospheric radial washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#38BDF8]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-[#818CF8]/[0.08] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typographic focal anchor + CTAs */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Top Status Pill */}
              <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#38BDF8]/25 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#E0F2FE] backdrop-blur-xl sm:rounded-full sm:py-1.5">
                <span aria-hidden="true" className="text-[11px] leading-none">
                  🟢
                </span>
                <span>{PROFILE.statusBadge}</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                <span className="block">{PROFILE.firstName}</span>
                <span className="block bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#818CF8] bg-clip-text text-transparent">
                  {PROFILE.lastName}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {PROFILE.subtitle}
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-5 py-2.5 text-sm font-semibold text-[#090D16] shadow-[0_0_28px_rgba(56,189,248,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  <span>Explore 3D Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.flagshipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-[#E0F2FE] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/70 hover:bg-[#38BDF8]/12 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Live App: The Bridge</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4 text-[#818CF8]" aria-hidden="true" />
                  <span>Get in Touch</span>
                </a>
              </div>
            </div>

            {/* Mobile stack pills + one-link executive profile shortcut */}
            <div className="mt-9 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>Orbit Stack · Click any node to filter projects</span>
                <button
                  type="button"
                  onClick={onOpenDossier}
                  className="inline-flex items-center gap-1.5 font-medium text-[#38BDF8] transition-colors hover:text-[#7DD3FC] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All-in-One Profile Sheet</span>
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {HERO_TECH_PILLS.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => handleTechSelect(tech)}
                    className="inline-flex min-h-[34px] items-center rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/12 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Interactive 3D Developer Core + Floating Orbit Badges */}
          <div className="lg:col-span-6">
            <HeroScene3D
              activeHighlightTech={highlightedTech}
              onSelectOrbitBadge={handleTechSelect}
            />
          </div>
        </div>

        {/* 4 Glassmorphic Impact Stat Cards (3D tilt + spotlight borders) */}
        <div
          aria-label="Key portfolio metrics"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {QUICK_STATS.map((stat) => (
            <TiltCard3D
              key={stat.id}
              maxTilt={5}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl shadow-[0_16px_42px_rgba(2,6,23,0.45)] transition-colors hover:border-[#38BDF8]/40"
            >
              <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text font-mono text-3xl font-bold tracking-tight text-transparent tabular-nums">
                {stat.value}
              </span>
              <span className="mt-2 text-sm font-semibold text-white">
                {stat.label}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-slate-400">
                {stat.detail}
              </span>
            </TiltCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
