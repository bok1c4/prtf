import type { Education, Role } from "@/types";

export const founderRole: Role = {
  title: "Founder and Software Consultant",
  company: "Kibnet",
  period: "Present",
  highlights: [
    "I work with clients to understand where work gets stuck, then scope and build web applications, integrations and private AI around their existing processes.",
  ],
};

export const fairphoneScope =
  "Lead development of new Odoo modules and maintain existing ones. Work with stakeholders on requirements, review code in GitLab, and take changes through to production.";

export const fairphoneVolume =
  "Process roughly 12–15 million accounting, purchasing and stock records across the FairMaterials and GHG modules, including 5+ million posted journal lines for 2025.";

export const fairphoneOverview = [
  fairphoneScope,
  "Work includes material traceability and greenhouse-gas reporting from finance and purchasing data.",
];

/** Newest first, wording as on the CV. */
export const roles: Role[] = [
  {
    title: "Software Developer (B2B contract)",
    company: "Fairphone",
    period: "2025 – Present",
    meta: "Contracted via KIBNET, Belgrade",
    summary:
      "Python · Odoo · PostgreSQL · OWL · GitLab. Odoo module development, maintenance and delivery.",
    highlights: [
      "FairMaterials, designed and built from scratch (live since August 2026): turns received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes, splits them across fair-sourcing programs with largest-remainder rounding at 1 µg, and posts them to a signed material ledger.",
      "GHG module for carbon accounting: finance and supply collectors turn journal items and received purchase lines into kgCO₂e, using rule-matched emission factors and per-period currency rates.",
      "Resumable background jobs: chunked rebuilds under PostgreSQL advisory locks, an atomic UPDATE … RETURNING job claim and idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.",
      "Reporting: OWL dashboards on JSON routes backed by materialized SQL views refreshed in dependency order.",
      fairphoneVolume,
      "CDC API (prototype): external systems such as data warehouses read Odoo changes in cursor-based batches, acknowledged in order so no change is skipped.",
      fairphoneScope,
    ],
    note: "Client-owned, licensed software; details limited by agreement.",
  },
  {
    title: "Independent Full-Stack Developer",
    company: "Self-directed",
    period: "2024",
    meta: "Belgrade",
    highlights: [
      "Moved from frontend into backend: built NestJS servers and REST APIs with auth and PostgreSQL, plus their React frontends.",
    ],
  },
  {
    title: "Frontend Developer (part-time)",
    company: "High school partner company",
    period: "2023",
    meta: "Zaječar",
    highlights: [
      "Contributed to a production React codebase: built UI components and styling to spec.",
      "Prepared request data for backend APIs and handled responses and state on the frontend.",
    ],
  },
  {
    title: "Web Development Intern (school programme)",
    company: "Local team, Zaječar",
    period: "2022",
    meta: "Alongside school",
    highlights: ["Built and styled websites in HTML, CSS, and JavaScript."],
  },
];

export const education: Education = {
  degree: "BSc Software Engineering",
  institution: "Singidunum University, Belgrade",
};

/** Spoken languages, shown on /resume under Education. */
export const languages: string[] = [
  "English: fluent, all work communication in English",
  "Serbian: native",
];
