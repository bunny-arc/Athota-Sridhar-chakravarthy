import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
  type SkillGroup,
} from '../data/portfolioData';

export interface ContactFormData {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Filter projects by category and optional technology keyword.
 */
export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  techQuery = ''
): ProjectItem[] {
  const normalizedTech = techQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedTech) {
      return true;
    }

    const haystack = [
      project.title,
      project.tagline,
      project.summary,
      project.categoryLabel,
      project.impactNote,
      ...project.techStack,
    ]
      .join(' ')
      .toLowerCase();

    const token = normalizedTech.replace(/\s+ai$/, '').replace(/\s+api$/, '').trim();
    return haystack.includes(normalizedTech) || (token.length > 0 && haystack.includes(token));
  });
}

/**
 * Filter skill groups by search query, keeping only categories with matching skills or titles.
 */
export function filterSkillGroups(groups: SkillGroup[], query: string): SkillGroup[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return groups;
  }

  return groups
    .map((group) => {
      const titleMatch =
        group.title.toLowerCase().includes(normalized) ||
        group.summary.toLowerCase().includes(normalized);
      if (titleMatch) {
        return group;
      }
      const matchedSkills = group.skills.filter((skill) =>
        skill.toLowerCase().includes(normalized)
      );
      return {
        ...group,
        skills: matchedSkills,
      };
    })
    .filter((group) => group.skills.length > 0);
}

/**
 * Validate recruiter/visitor contact inquiry fields strictly without silent fallbacks.
 */
export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = data.name.trim();
  const trimmedEmail = data.email.trim();
  const trimmedMessage = data.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a brief note (at least 10 characters).';
  }

  return errors;
}

/**
 * Build a properly encoded mailto URI from validated inquiry fields.
 */
export function buildMailtoHref(recipientEmail: string, data: ContactFormData): string {
  const subject = `[Portfolio Inquiry · ${data.inquiryType}] from ${data.name.trim()}`;
  const body = [
    `Hi Athota Sridhara Chakravarthy,`,
    '',
    data.message.trim(),
    '',
    `— ${data.name.trim()} (${data.email.trim()})`,
  ].join('\n');

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Generate a complete plain-text one-link profile dossier for quick recruiter sharing.
 */
export function buildPlainTextProfileSummary(): string {
  const expLines = EXPERIENCES.map(
    (e) => `- ${e.role} @ ${e.organization} (${e.period}): ${e.focus}`
  );
  const projLines = PROJECTS.map(
    (p) => `- ${p.title} (${p.impactNote})${p.liveUrl ? ` — ${p.liveUrl}` : ''}`
  );
  const achLines = ACHIEVEMENTS.map((a) => `- ${a.title} (${a.metric})`);
  const skillLines = SKILL_GROUPS.map((g) => `- ${g.title}: ${g.skills.join(', ')}`);
  const eduLines = EDUCATION.map((e) => `- ${e.degree} — ${e.institution} (${e.score}, ${e.period})`);
  const certLines = CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`);

  return [
    `${PROFILE.fullName} — ${PROFILE.statusBadge}`,
    `Email: ${PROFILE.email} | Phone: ${PROFILE.phone} | Location: ${PROFILE.location}`,
    `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
    `Flagship Product: ${PROFILE.flagshipUrl}`,
    '',
    'EXPERIENCE:',
    ...expLines,
    '',
    'SHIPPED PROJECTS:',
    ...projLines,
    '',
    'ACHIEVEMENTS & LEADERSHIP:',
    ...achLines,
    '',
    'SKILLS:',
    ...skillLines,
    '',
    'EDUCATION:',
    ...eduLines,
    '',
    `CERTIFICATIONS: ${certLines.join(' · ')}`,
  ].join('\n');
}
