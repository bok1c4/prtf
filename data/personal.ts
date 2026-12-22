import type { PersonalInfo, Positioning } from "@/types";
import { portfolioRole } from "./site";

export const personal: PersonalInfo = {
  name: "Boris Nikolić",
  title: portfolioRole.en,
  handle: "boris@prtf",
  email: "borisnikolic2302@gmail.com",
  location: "Belgrade, Serbia",
  links: [
    { label: "GitHub", href: "https://github.com/bok1c4", external: true },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/boris-nikolic-a44a2126a/",
      external: true,
    },
  ],
};

export const positioning: Positioning = {
  taglineLead: "Software Engineer",
  // S-17 (the owner: "Hero follows the AI CV"): the hero, the page title and
  // the sharing image follow the AI and forward deployed CV's headline.
  taglineFocus: "AI Engineer · Forward Deployed Engineer",
  roleLine:
    "For AI engineer and forward deployed engineer roles · also systems, backend and full-stack",
  subline:
    "Belgrade, Serbia · Remote (CET) · Open to relocation in Europe · Full-time or part-time · B2B or employee",
  // S-15 in the workspace, its line changed by S-16, approved by the owner with
  // this wording ("Approve S-16"): what is kept is said on /ask and /privacy.
  askLine:
    "Ask an agent about my work: it answers from my public repositories and documents, with citations. In English, 10 questions a day.",
  highlights: [
    "LLM applications in production: a RAG agent with citations and a CI-gated eval set, live on this site, and the platform under it (model gateway, usage limits, tracing)",
    "In production at Fairphone (2025 – present): carbon accounting and critical-material traceability modules in Python and PostgreSQL",
    "DevOps with security in mind: deploying and managing services, hardened Linux servers, Docker, CI/CD, monitoring",
    "Building for the web since 2022, from frontend internships to contract engineering",
  ],
  summary: [
    "Software engineer building LLM applications and production backends in Python, Go, TypeScript and PostgreSQL, building for the web since 2022. At Fairphone since May 2025, I turn specifications written by non-technical stakeholders into production Odoo modules, from requirements to deployment.",
    "In public I build and run a RAG agent with a CI-gated eval set, a shared eval harness and an LLM platform with a model gateway, usage limits and tracing, each spec-first with every decision documented. I set up my projects' hosting, databases and tracing myself, build daily with AI coding agents (Claude Code, Codex) that let me pick up a new cloud provider quickly, and verify every change myself.",
  ],
  university:
    "BSc Software Engineering, Singidunum University, Belgrade, alongside the work; a master's degree is planned after.",
  person: [
    "Sim racing, Counter-Strike, and cars.",
    "The gym, trying to stay in shape.",
    "A good meal: pasta, or anything protein-rich.",
  ],
  contactLede:
    "Looking for AI engineer and forward deployed engineer roles, and also systems, backend and full-stack roles, full-time or part-time with flexible working hours, remote friendly (CET), as a B2B contractor or an employee. Open to relocation within Europe for hybrid roles with a couple of office days a week. Email is the fastest way to reach me.",
  workingWith: [
    "Requirements gathered directly from the people who use the software, then turned into a scope both sides understand.",
    "Technical terms and trade-offs explained in plain language, so non-technical stakeholders can decide on priorities and timelines with the full picture.",
    "Modules and features shipped end to end: built, tested, reviewed in GitLab merge requests, and deployed to production.",
    "Alongside the stakeholders from the first requirement to delivery, so what ships matches how they actually work.",
  ],
  principles: [
    {
      title: "Spec before code",
      detail:
        "Brief, spec and design are approved before any code, and every test names the requirement it proves.",
    },
    {
      title: "Evaluate before shipping",
      detail:
        "Every AI feature ships with an eval set that gates the deploy, and every result is published, failed runs included.",
    },
    {
      title: "Model the domain before the endpoints",
      detail:
        "Schemas, states, and invariants come first. APIs and screens follow from them.",
    },
    {
      title: "Design for failure",
      detail:
        "Acknowledgments, retries, and idempotent steps, so a crash midway becomes a retry instead of a data gap.",
    },
    {
      title: "AI writes, I answer for it",
      detail:
        "Agents work from written briefs and rules; every change is read, understood, and verified by me.",
    },
    {
      title: "Automate what would otherwise repeat",
      detail:
        "If something has to be done twice, it gets a script: server hardening, pipelines, reports.",
    },
  ],
  currently: [
    { label: "role", value: "Software Engineer" },
    { label: "open to", value: "AI engineer and forward deployed engineer roles; also systems, backend, full-stack · full-time or part-time, flexible hours · remote friendly (CET) · relocation within Europe for hybrid roles · B2B contractor or employee" },
    { label: "based", value: "Belgrade, Serbia" },
    {
      label: "degree",
      value: "BSc Software Engineering, Singidunum University",
    },
  ],
};
