import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { filterSkillGroups } from '../utils/portfolioLogic';
import { Reveal3D } from './Reveal3D';
import { SkillGlobe3D } from './SkillGlobe3D';
import { TiltCard3D } from './TiltCard3D';

interface SkillsSectionProps {
  onSelectSkillForProjects: (skill: string) => void;
}

export function SkillsSection({ onSelectSkillForProjects }: SkillsSectionProps) {
  const [query, setQuery] = useState('');

  const visibleGroups = useMemo(
    () => filterSkillGroups(SKILL_GROUPS, query),
    [query]
  );

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal3D>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                Skills &amp; Technologies
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Interactive 3D Tech Sphere &amp; Engineering Bento
              </h2>
            </div>

            {/* Quick skill filter search */}
            <div className="relative w-full md:w-72">
              <label htmlFor="skill-search-input" className="sr-only">
                Search skills and technologies
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              />
              <input
                id="skill-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter skills (e.g. Gemini, Java)..."
                className="h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] pl-10 pr-9 text-sm text-white placeholder:text-slate-500 backdrop-blur-xl transition-colors focus:border-[#38BDF8]/65 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear skill search"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal3D>

        {/* Bento Grid + Interactive 3D Skill Globe Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5 columns: Interactive 3D Rotating Skill Globe */}
          <Reveal3D delay={0.05} className="lg:col-span-5">
            <SkillGlobe3D onSelectSkill={onSelectSkillForProjects} />
          </Reveal3D>

          {/* Right 7 columns: Modern 6-card Bento Grid */}
          <div className="lg:col-span-7">
            {visibleGroups.length === 0 ? (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-xl">
                <p className="text-sm text-slate-300">
                  No skills matched &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-3 text-sm font-semibold text-[#38BDF8] hover:underline cursor-pointer"
                >
                  Show all 6 skill categories
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleGroups.map((group, idx) => (
                  <Reveal3D
                    key={group.id}
                    delay={0.04 * (idx + 1)}
                    className={
                      group.span === 'wide' && visibleGroups.length === 6
                        ? 'sm:col-span-2'
                        : ''
                    }
                  >
                    <TiltCard3D
                      maxTilt={4.5}
                      className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl shadow-[0_14px_36px_rgba(2,6,23,0.45)] transition-colors hover:border-[#38BDF8]/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold tracking-tight text-white">
                            {group.title}
                          </h3>
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            {group.skills.length} skills
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {group.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {group.skills.map((skill) => (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => onSelectSkillForProjects(skill)}
                              title={`Filter projects by ${skill}`}
                              className="inline-flex items-center rounded-lg border border-white/10 bg-[#0F172A]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition-colors duration-200 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/15 hover:text-white cursor-pointer"
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>
                    </TiltCard3D>
                  </Reveal3D>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
