export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface PersonalInfo {
  name: string;
  title: string;
  handle: string;
  email: string;
  location: string;
  links: Link[];
}

export interface Principle {
  title: string;
  detail: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Positioning {
  /** Hero tagline, split so the second half can carry the accent color. */
  taglineLead: string;
  taglineFocus: string;
  /** The roles the owner wants, in the owner's wording (workspace OQ-050):
   *  the hero's second line and the CV's headline (R-002, R-079). */
  roleLine: string;
  subline: string;
  /** Hero bullets, all taken from the CV summary and experience. */
  /** S-15: the line in the hero telling a visitor the agent exists; the owner's approved wording. */
  askLine: string;
  highlights: string[];
  /** The CV summary, used by About and by /resume. */
  summary: string[];
  university: string;
  person: string[];
  /** Availability paragraph under the contact heading. */
  contactLede: string;
  workingWith: string[];
  principles: Principle[];
  currently: Fact[];
}

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  /** Shown under the category on the site; follows the items after a semicolon on /resume. */
  usage?: string;
  primary: SkillItem[];
  /** Working knowledge; rendered as such on the site and the resume. */
  secondary?: SkillItem[];
}

export interface Role {
  title: string;
  company: string;
  period: string;
  /** Engagement type and place, e.g. "Freelance B2B" or "Self-directed · Belgrade". */
  meta?: string;
  summary?: string;
  highlights: string[];
  note?: string;
}

export interface Education {
  degree: string;
  institution: string;
}

export interface Project {
  slug: string;
  title: string;
  /** One-line problem statement. */
  problem: string;
  stack: string[];
  /** Two or three technical highlights. */
  highlights: string[];
  repo?: string;
  /** Live demo URL. */
  demo?: string;
  note?: string;
}

/** Resume-only values; everything else on /resume derives from the site data. */
export interface ResumeData {
  url: string;
  label: string;
  updated: string;
  /** The CV's summary, two or three lines (R-079). */
  summary: string;
  /** Selected projects (R-079 as amended by S-5), in order: a workspace
   *  project by name (its sentence and phase come from the workspace), or
   *  another project in full. */
  selected: ({ project: string } | { name: string; meta: string; purpose: string; href: string })[];
}

export interface AiLoopStep {
  step: string;
  detail: string;
}

export interface AiItem {
  name: string;
  detail: string;
}



