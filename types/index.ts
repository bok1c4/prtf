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
  /** The AI and forward deployed CV's PDF, printed at build (S-17). */
  url: string;
  label: string;
  updated: string;
}
