/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DriveVaultSection } from './components/DriveVaultSection';
import { EducationCertsSection } from './components/EducationCertsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OneLinkDossierModal } from './components/OneLinkDossierModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectCategory, ProjectItem } from './data/portfolioData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [activeTechFilter, setActiveTechFilter] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);

  const handleFilterProjectsByTech = (tech: string) => {
    setActiveCategory('all');
    setActiveTechFilter(tech);
    const projectsEl = document.getElementById('projects');
    projectsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F1F5F9]">
      <Navbar />

      <main>
        <HeroSection
          onSelectTechPill={handleFilterProjectsByTech}
          onOpenDossier={() => setDossierOpen(true)}
        />
        <AboutSection />
        <SkillsSection onSelectSkillForProjects={handleFilterProjectsByTech} />
        <ProjectsSection
          activeCategory={activeCategory}
          activeTechFilter={activeTechFilter}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setActiveTechFilter('');
          }}
          onClearTechFilter={() => setActiveTechFilter('')}
          onOpenCaseStudy={(project) => setSelectedProject(project)}
        />
        <ExperienceSection />
        <EducationCertsSection />
        <DriveVaultSection />
        <ContactSection onOpenDossier={() => setDossierOpen(true)} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <OneLinkDossierModal
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
      />
    </div>
  );
}
