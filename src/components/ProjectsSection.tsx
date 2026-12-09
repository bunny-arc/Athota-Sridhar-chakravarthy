import { ArrowUpRight, ExternalLink, FileText, X } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectImage } from './ProjectImage';
import { Reveal3D } from './Reveal3D';
import { TiltCard3D } from './TiltCard3D';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  activeTechFilter: string;
  onCategoryChange: (category: ProjectCategory) => void;
  onClearTechFilter: () => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-Stack & AI' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'blockchain', label: 'Blockchain' },
];

export function ProjectsSection({
  activeCategory,
  activeTechFilter,
  onCategoryChange,
  onClearTechFilter,
  onOpenCaseStudy,
}: ProjectsSectionProps) {
  const filteredProjects = filterProjects(
    PROJECTS,
    activeCategory,
    activeTechFilter
  );

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal3D>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Production systems &amp; 3D engineering showcase
              </h2>
            </div>

            {/* Interactive category filter bar */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1 backdrop-blur-xl"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => onCategoryChange(tab.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#38BDF8] to-[#818CF8] text-[#090D16] shadow-[0_0_20px_rgba(56,189,248,0.25)]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal3D>

        {/* Active skill/tech filter banner */}
        {activeTechFilter && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/[0.08] px-4 py-2.5 text-sm">
            <span className="text-slate-100">
              Filtered by skill:{' '}
              <strong className="font-mono font-semibold text-[#38BDF8]">
                {activeTechFilter}
              </strong>{' '}
              ({filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'})
            </span>
            <button
              type="button"
              onClick={onClearTechFilter}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 px-3 py-1 text-xs font-semibold text-[#BAE6FD] transition-colors hover:bg-[#38BDF8]/15 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Clear filter</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-10 text-center backdrop-blur-xl">
            <p className="text-sm text-slate-300">
              No projects match &ldquo;{activeTechFilter}&rdquo; in this category.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onClearTechFilter();
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-4 py-2 text-xs font-semibold text-[#090D16] cursor-pointer"
            >
              Show all 5 projects
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const isSpotlight =
                project.featured &&
                activeCategory === 'all' &&
                !activeTechFilter &&
                index === 0;

              return (
                <Reveal3D
                  key={project.id}
                  delay={0.05 * Math.min(index + 1, 4)}
                  className={isSpotlight ? 'md:col-span-2' : ''}
                >
                  <TiltCard3D
                    maxTilt={isSpotlight ? 2.5 : 4.5}
                    testId={`project-card-${project.id}`}
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_20px_50px_rgba(2,6,23,0.55)] transition-colors hover:border-[#38BDF8]/40 ${
                      isSpotlight ? 'lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    {/* Project 3D render */}
                    <div
                      className={`relative overflow-hidden bg-[#060A12] ${
                        isSpotlight
                          ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:h-full'
                          : 'aspect-[16/9]'
                      }`}
                    >
                      <ProjectImage
                        src={project.image}
                        alt={project.imageAlt}
                        title={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/15 to-transparent opacity-80"
                      />
                    </div>

                    {/* Card content */}
                    <div
                      className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                        isSpotlight ? 'lg:col-span-6 lg:p-8' : ''
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                          <span className="font-mono text-[#38BDF8]">
                            {project.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{project.period}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#C7D2FE]">{project.impactNote}</span>
                        </div>

                        <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {project.summary}
                        </p>

                        <p className="mt-4 font-mono text-xs leading-relaxed text-slate-400">
                          {project.techStack.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project)}
                          aria-label={`View Architecture & Details for ${project.title}`}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#38BDF8]/30 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:border-[#38BDF8]/70 hover:bg-[#38BDF8]/15 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FileText
                            className="h-3.5 w-3.5 text-[#38BDF8]"
                            aria-hidden="true"
                          />
                          <span>View Architecture &amp; Details</span>
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live demo of ${project.title}`}
                            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#818CF8] px-4 py-2 text-xs font-semibold text-[#090D16] transition-all duration-200 hover:brightness-110 whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project)}
                            aria-label={`Inspect technical metrics for ${project.title}`}
                            className="inline-flex min-h-[42px] items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Inspect metrics</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </TiltCard3D>
                </Reveal3D>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
