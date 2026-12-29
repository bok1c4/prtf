import type { Education, Role } from "@/types";

export const founderRole: Role = {
  title: "Founder and Software Consultant",
  company: "Kibnet",
  period: "Present",
  highlights: [
    "I work with clients to understand where work gets stuck, then scope and build web applications, integrations and AI solutions around their existing processes.",
  ],
};

/**
 * The Fairphone entry, word for word as on the owner's LinkedIn profile
 * (owner's request, 2026-12-28). Every CV shows these six lines.
 */
export const fairphoneWork = [
  "Development and maintenance of the company's Odoo ERP modules: gather requirements with stakeholders, review code in GitLab and ship changes to production.",
  "Designed and built FairMaterials, which links purchasing to responsible-sourcing tracking: every supplier delivery is converted into grams of gold, cobalt, tin and tungsten, based on each product's material composition as it stood at the time, then allocated to fair-sourcing programs and recorded in a signed material ledger.",
  "Built the GHG module, which links finance and purchasing to carbon accounting: it calculates emissions (kgCO₂e) from accounting entries and supplier orders, using rule-matched emission factors and the exchange rate of each period.",
  "Together the two modules process 12–15 million accounting, purchasing and inventory records, running monthly, quarterly or yearly.",
  "Made recalculations resumable and safe to repeat, using PostgreSQL advisory locks, so a failed run never leaves a reporting period empty.",
  "Prototyped a change data capture (CDC) API that lets other business systems follow every change in the ERP in order, with none skipped.",
];

/**
 * The owner's work for micro1 (requests of 2026-12-19 and 2026-12-22). It says
 * no more than Scout's public README and the blog article on it: no task,
 * source project, result or internal rule (CONTENT_REVIEW.md, Scout).
 */
export const micro1Work = [
  "Write software engineering tasks for training and evaluating AI coding models, each based on a real bug fix from an open-source project.",
  "For each task, prepare a reproducible Docker environment, a reference solution, and tests that accept any correct fix and reject a wrong one. When a model fails, check whether the task is hard or the test is unfair.",
  "Built Scout, a local tool that reviews candidate pull requests and shows the reason for every verdict (github.com/bok1c4/scout).",
];

/** Newest first, wording as on the CV. */
export const roles: Role[] = [
  {
    title: "AI Trainer, Software Engineering (contract)",
    company: "micro1",
    period: "Dec 2026 – Present",
    meta: "United States · Remote",
    highlights: micro1Work,
    note: "Contract work; details limited by agreement.",
  },
  {
    title: "Software Developer (B2B contract)",
    company: "Fairphone",
    period: "2025 – Present",
    meta: "Amsterdam, North Holland, Netherlands · Remote · Contracted via KIBNET",
    summary:
      "Python · Odoo · PostgreSQL · OWL · GitLab. Odoo module development, maintenance and delivery.",
    highlights: fairphoneWork,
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
