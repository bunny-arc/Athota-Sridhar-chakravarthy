import { ExternalLink } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';
import { Reveal3D } from './Reveal3D';
import { TiltCard3D } from './TiltCard3D';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal3D>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#38BDF8]">
              About Me
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineering resilient platforms &amp; applied intelligence
            </h2>
          </div>
        </Reveal3D>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative bio */}
          <Reveal3D delay={0.05} className="space-y-5 lg:col-span-7">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="text-[15px] leading-[1.75] text-slate-300 sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <a
                href={PROFILE.flagshipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
              >
                <span>Explore flagship product: The Bridge (bridge-to-btech.web.app)</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal3D>

          {/* 4 Glassmorphic 3D Highlight Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <Reveal3D key={item.id} delay={0.07 * (idx + 1)}>
                <TiltCard3D
                  maxTilt={4.5}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl shadow-[0_12px_32px_rgba(2,6,23,0.45)] transition-colors hover:border-[#38BDF8]/40"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0F172A] text-lg"
                  >
                    {item.emoji}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.subtitle}
                    </p>
                  </div>
                </TiltCard3D>
              </Reveal3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
