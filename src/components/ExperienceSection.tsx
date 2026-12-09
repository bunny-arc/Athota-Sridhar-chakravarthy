import { CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { Reveal3D } from './Reveal3D';
import { TiltCard3D } from './TiltCard3D';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal3D>
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold text-[#38BDF8]">
              Experience Timeline
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Industry engineering &amp; national R&amp;D internships
            </h2>
          </div>
        </Reveal3D>

        {/* Vertical Glowing 3D Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Glowing vertical cyan-to-indigo timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[9px] top-4 w-[2px] rounded-full bg-gradient-to-b from-[#38BDF8] via-[#818CF8] to-[#38BDF8]/20 shadow-[0_0_16px_rgba(56,189,248,0.55)] sm:left-[15px]"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, index) => (
              <Reveal3D key={exp.id} delay={0.07 * (index + 1)}>
                <div className="relative">
                  {/* Static glowing timeline node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#090D16] shadow-[0_0_14px_rgba(56,189,248,0.85)] sm:-left-[32px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  </div>

                  <TiltCard3D
                    maxTilt={3}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-[0_16px_42px_rgba(2,6,23,0.48)] transition-colors hover:border-[#38BDF8]/40 sm:p-7"
                  >
                    <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-start">
                      <div>
                        <p className="font-mono text-xs font-medium text-[#38BDF8]">
                          <span className="mr-2 text-slate-400">
                            0{index + 1}.
                          </span>
                          {exp.focus}
                        </p>
                        <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-300">
                          {exp.organization} ·{' '}
                          <span className="text-slate-400">{exp.location}</span>
                        </p>
                      </div>

                      <div className="shrink-0 text-left md:text-right">
                        <p className="font-mono text-sm font-semibold text-[#E0F2FE] tabular-nums">
                          {exp.period}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {exp.duration}
                        </p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard3D>
                </div>
              </Reveal3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
