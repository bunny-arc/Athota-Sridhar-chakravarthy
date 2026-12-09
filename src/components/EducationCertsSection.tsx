import { Award, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { Reveal3D } from './Reveal3D';
import { TiltCard3D } from './TiltCard3D';

export function EducationCertsSection() {
  return (
    <>
      {/* Achievements & Leadership Section */}
      <section
        id="achievements"
        className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal3D>
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                Achievements &amp; Leadership
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Shipped impact, research &amp; campus leadership
              </h2>
            </div>
          </Reveal3D>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal3D key={item.id} delay={0.05 * (idx + 1)}>
                <TiltCard3D
                  maxTilt={4.5}
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-[0_14px_36px_rgba(2,6,23,0.45)] transition-colors hover:border-[#38BDF8]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                        {item.metric}
                      </span>
                      <Trophy
                        className="h-4 w-4 text-[#818CF8]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
                    <span>{item.context}</span>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
                      >
                        <span>Visit live</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </TiltCard3D>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal3D>
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                Education
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Academic foundation
              </h2>
            </div>
          </Reveal3D>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EDUCATION.map((edu, idx) => (
              <Reveal3D key={edu.id} delay={0.06 * (idx + 1)}>
                <TiltCard3D
                  maxTilt={4.5}
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl shadow-[0_14px_36px_rgba(2,6,23,0.45)] transition-colors hover:border-[#38BDF8]/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="font-mono tabular-nums">{edu.period}</span>
                      <GraduationCap
                        className="h-4 w-4 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-300">{edu.institution}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {edu.note}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <span className="bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text font-mono text-sm font-semibold text-transparent tabular-nums">
                      {edu.score}
                    </span>
                  </div>
                </TiltCard3D>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        id="certifications"
        className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal3D>
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                Certifications
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Verified credentials &amp; industry programs
              </h2>
            </div>
          </Reveal3D>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal3D key={cert.id} delay={0.04 * Math.min(idx + 1, 6)}>
                <TiltCard3D
                  maxTilt={4.5}
                  className="flex h-full items-start gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl shadow-[0_12px_30px_rgba(2,6,23,0.42)] transition-colors hover:border-[#38BDF8]/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/25 bg-[#38BDF8]/[0.08] text-[#38BDF8]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs font-medium text-[#BAE6FD]">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{cert.domain}</p>
                  </div>
                </TiltCard3D>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
