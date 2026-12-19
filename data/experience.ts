import type { Education, Role } from "@/types";

/** Newest first, wording as on the CV. */
export const roles: Role[] = [
  {
    // The owner's request of 2026-12-19 (naming micro1 approved 2026-12-18,
    // workspace site P-023); title and start month confirmed by the owner.
    title: "Software Engineering Task Author, AI training (contract)",
    company: "micro1",
    period: "Dec 2026 – Present",
    meta: "Remote",
    highlights: [
      "Turn merged pull requests from open-source projects into tasks for training and evaluating AI coding agents: a Docker environment at the bug's commit, the reference fix, and hidden tests that accept any correct fix and reject a wrong one.",
      "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.",
      "Each task has to sit in a difficulty band: cheap models must fail and frontier models pass only sometimes. Each one goes through automated checks, probes, model runs, peer review and manager review.",
      "Built Scout, a local tool and pipeline for choosing which pull requests are worth the effort: a watch over about 250 repositories, a mechanical screen, a Docker spike and a cheap-model kill test.",
    ],
    note: "Contract work; details limited by agreement.",
  },
  {
    title: "Software Developer (B2B contract)",
    company: "Fairphone",
    period: "2025 – Present",
    meta: "Contracted via KIBNET, Belgrade",
    summary:
      "Python · Odoo 16 · PostgreSQL · OWL · GitLab. Owns the EU-side sustainability modules, both live.",
    highlights: [
      "FairMaterials, designed and built from scratch (live since August 2026): turns received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes, splits them across fair-sourcing programs with largest-remainder rounding at 1 µg, and posts them to a signed material ledger.",
      "GHG carbon accounting: backported Odoo's ESG module from v19 to v16 and built finance and supply collectors that turn journal items and received purchase lines into kgCO₂e, using rule-matched emission factors and per-period currency rates.",
      "Resumable background jobs: chunked rebuilds under PostgreSQL advisory locks, an atomic UPDATE … RETURNING job claim and idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.",
      "Reporting: OWL dashboards on JSON routes backed by materialized SQL views refreshed in dependency order; FairMaterials dashboard load cut from 2.8 s to 0.55 s.",
      "CDC API (prototype): external systems such as data warehouses read Odoo changes in cursor-based batches, acknowledged in order so no change is skipped.",
      "Full cycle with stakeholders: requirements, plain-language trade-offs, GitLab merge-request review, deployment to production.",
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
