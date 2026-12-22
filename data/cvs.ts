import { portfolioRole } from "./site";
import { fairphoneScope, fairphoneVolume, micro1Work } from "./experience";

// The five CVs the owner accepted on 2026-12-09, as written for the site by
// the CV-rework session (amendment S-17 in the workspace; sources in
// CONTENT_REVIEW.md). Generated once from that text; edit here from now on.
// Each fits one A4 page (R-079 as S-17 changes it). Since S-18 (the owner,
// 2026-12-09) no CV has a portfolio-workspace entry: its projects are named,
// and the workspace is only their link.
// Fairphone: no fact beyond data/experience.ts (S-17, "Site at today's
// level"); tests/build/cvs.test.ts checks it.

export type CvRole = { heading: string; period: string; meta?: string; bullets: string[] };
/** `after`: a line in the style of "Also on GitHub" right after the entry (S-19: the AI CV's "Next in the same workspace"). */
export type CvProject = { title: string; rest: string; bullets: string[]; after?: { label: string; text: string } };
export type Cv = {
  slug: "ai" | "systems" | "backend" | "full-stack" | "web";
  /** The page that prints it. */
  path: string;
  /** The PDF printed from it, at the site's root. */
  file: string;
  label: string;
  headline: string;
  summary: string;
  skills: [string, string][];
  experience: CvRole[];
  earlier?: string;
  projects: CvProject[];
  also?: string;
};

export const cvHeader = {
  where: "Belgrade, Serbia · Remote (CET) · Open to relocation in Europe · Full-time or contract (B2B or employee)",
  education: "BSc Software Engineering, Singidunum University, Belgrade (in progress)",
  languages: "English: fluent, all work communication in English · Serbian: native",
};

const founder: CvRole = {
  heading: `${portfolioRole.en} · Kibnet`,
  period: "Present",
  bullets: [
    "Run client consultations, define project scope, and agree on how the team will review and roll out business applications, integrations and private AI.",
  ],
};

// After Kibnet and Fairphone, which lead since S-20.
const micro1: CvRole = {
  heading: "AI Trainer, Software Engineering (contract) · micro1",
  period: "Dec 2026 – Present", meta: "Remote · details limited by agreement",
  bullets: micro1Work,
};
// The same facts in less room, for the two fullest CVs (one A4 page, R-079).
const micro1Short: CvRole = {
  ...micro1,
  bullets: [
    "Write software engineering tasks for training and evaluating AI coding models from real open-source bug fixes: a reproducible Docker environment, a reference solution, and tests that accept any correct fix. Built Scout, a local tool that reviews candidate pull requests (github.com/bok1c4/scout).",
  ],
};

const studioAssistant: CvProject = {
  title: "Project intake assistant",
  rest: "· Studio website · Astro, TypeScript",
  bullets: [
    "Built with the studio team. Visitors can describe a project in their own words, answer follow-up questions and prepare a brief to share before a consultation.",
  ],
};

export const cvs: Cv[] = [
  {
    slug: "ai",
    path: "/resume",
    file: "Boris_Nikolic_CV.pdf",
    label: "Founder & Consulting",
    headline: portfolioRole.en,
    summary: "I work alongside client teams to understand how a process works, identify what can be automated, and build around the systems they already use. My work covers business applications, integrations and private AI with human review. I set up my projects' hosting, databases and tracing myself.",
    skills: [
      ["AI and LLM", "RAG, hybrid retrieval (vector and full-text search, reciprocal rank fusion), embeddings (bge-m3), LLM evaluation (CI eval gates, LLM-as-judge checked against human labels), prompt engineering, structured JSON output, OpenAI API (GPT-4o, Assistants API), OpenRouter, Cloudflare AI Gateway, agentic coding (Claude Code, Codex)"],
      ["Languages", "Python, Go, TypeScript, JavaScript, SQL; also C, C++"],
      ["Backend and data", "PostgreSQL (vector search, full-text search, materialized views, advisory locks), Redis, RabbitMQ, REST APIs, WebSockets, Go (Gin, chi), NestJS, Starlette, Odoo"],
      ["Frontend", "React, Next.js, Tailwind CSS, Odoo OWL"],
      ["Cloud and DevOps", "Docker, GitHub Actions, GitLab CI, Vercel, Heroku, Neon and Supabase (all on AWS), Railway, Cloudflare Workers and D1, Firebase, Grafana Cloud, Azure (university), OpenTelemetry, Linux"],
    ],
    experience: [
      founder,
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo, PostgreSQL, OWL, GitLab",
        bullets: [
          fairphoneScope,
          "Designed and built FairMaterials from scratch (live since August 2026): converts received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes, allocates them across fair-sourcing programs (largest-remainder rounding at 1 µg) and posts them to a signed material ledger.",
          "Built the GHG module for carbon accounting: finance and supply collectors compute kgCO₂e from journal items and purchase lines using rule-matched emission factors and per-period currency rates.",
          fairphoneVolume,
        ],
      },
      micro1Short,
      {
        heading: "Freelance Full-Stack Developer",
        period: "2024",
        bullets: [
          "Built an online shop's admin panel in Next.js and TypeScript (products, categories, orders, order history) and a Go service that pushes new orders and product changes to it in real time over WebSockets; PostgreSQL with Prisma and GORM.",
        ],
      },
    ],
    earlier: "Frontend Developer (part-time), high-school partner company, Zaječar, 2023: React components built to spec in a production codebase · Web Development Intern (school programme), Zaječar, 2022.",
    projects: [
      studioAssistant,
      {
        title: "evals and platform: eval harness and LLM infrastructure",
        rest: "· Python, Go, TypeScript · Parts live · github.com/bok1c4/portfolio-workspace",
        bullets: [
          "Runs each project's eval set in CI, blocks a deploy on a failed run and publishes every result, pass or fail, with history. Eleven deterministic checks; an LLM judge counts only after agreeing with my own labels on at least 90% of 20 or more cases.",
          "One model gateway per environment (Cloudflare AI Gateway to OpenRouter) with per-visitor and daily limits in a Cloudflare D1 count store; OpenTelemetry traces, metrics, logs and LLM spans to Grafana Cloud; CI-gated deploys to Railway; Neon Postgres per environment.",
        ],
      },
      {
        title: "odoo-copilot: Odoo agent over MCP, writes only on approval",
        rest: "· Python, Starlette, MCP, Next.js · In build · github.com/bok1c4/portfolio-workspace (odoo-copilot folder)",
        bullets: [
          "Answers plain-language questions from a demo Odoo instance's live data, prepares changes the person approves before anything is written, and repairs import files Odoo refuses; it reaches Odoo through its own MCP server, usable by any MCP client, and records every action in an audit log. Brief, spec and design approved; built task by task, tests first.",
        ],
        after: { label: "Next in the same workspace:", text: "doc-intake (PDFs and scans to structured data and draft Odoo records through a human review queue, with published accuracy; brief approved) · incident-agent (an agent that investigates faults injected into the platform from its metrics, logs and traces; brief in draft)." },
      },
      {
        title: "Insightify: AI website-optimisation SaaS",
        rest: "(app private, two services public) · Go, NestJS, Next.js, OpenAI · website-scraper, Message-Queue",
        bullets: [
          "The app analyses a site's design, content and UX with GPT-4o (direct API calls, later the Assistants API). A Go WebSocket service drives headless Chrome (chromedp) to screenshot each page as it scrolls and streams progress; NestJS cron jobs publish events to RabbitMQ.",
        ],
      },
    ],
  },
  {
    slug: "systems",
    path: "/resume/systems",
    file: "Boris_Nikolic_CV_Systems.pdf",
    label: "Systems",
    headline: "Systems Engineer · Reliability & Infrastructure",
    summary: "I build and operate systems that can recover from interruptions and safely retry work. At Fairphone, I developed resumable background jobs for production Odoo modules. My public work covers Linux networking and concurrent services in C, C++ and Go.",
    skills: [
      ["Languages", "C, C++ (C++17, C++20), Go, Python, SQL; also TypeScript, Rust"],
      ["Systems and networking", "POSIX sockets, TCP, poll() and select(), threads, HTTP, TLS, Tor onion services, Linux"],
      ["Cryptography", "AES-256-GCM, OpenSSL (libcrypto), GnuPG (gpgme), OpenPGP (gopenpgp)"],
      ["Data", "PostgreSQL (advisory locks, transactions, materialized views, PL/pgSQL), libpqxx, Redis, RabbitMQ, change data capture"],
      ["Build and ops", "Make, CMake, sanitizers, Docker, GitHub Actions, GitLab CI, Railway, Neon (on AWS), Cloudflare Workers, Azure (university), Prometheus, Grafana, OpenTelemetry"],
    ],
    experience: [
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo, PostgreSQL, OWL, GitLab",
        bullets: [
          "Made rebuilds resumable and safe to rerun: chunked jobs under PostgreSQL advisory locks, an atomic UPDATE … RETURNING job claim and idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.",
          "Prototyped a change data capture (CDC) API: external systems such as data warehouses read Odoo changes in cursor-based batches, acknowledged in order so no change is skipped.",
          "Designed and built FairMaterials from scratch (live since August 2026): converts purchase lines into grams of four metals through time-versioned recipes, with largest-remainder rounding at 1 µg, posted to a signed material ledger.",
          fairphoneVolume,
          fairphoneScope,
        ],
      },
      founder,
      micro1,
      {
        heading: "Freelance Full-Stack Developer",
        period: "2024",
        bullets: [
          "Built a Go service that pushes new orders and product changes to an online shop's Next.js admin panel in real time over WebSockets; PostgreSQL with GORM and Prisma.",
        ],
      },
    ],
    earlier: "Frontend Developer (part-time), Zaječar, 2023 · Web Development Intern (school programme), Zaječar, 2022.",
    projects: [
      {
        title: "HTTP-Proxy: multi-hop proxy with layered encryption",
        rest: "· C++17, OpenSSL, threads · github.com/bok1c4/HTTP-Proxy",
        bullets: [
          "Sends HTTP through a chain of 1 to 5 proxy hops with onion-style AES-256-GCM layers: each hop seals or opens its own layer in a poll() relay, frames carry a length prefix, a 12-byte nonce and a 16-byte tag, and a frame that fails to authenticate or exceeds 64 KiB ends the connection.",
          "Unit tests over socketpairs, including a three-hop encrypted chain with a tap between hops, and end-to-end runs at 1, 2 and 5 hops, in CI.",
        ],
      },
      {
        title: "Password-Manager: multi-device, end-to-end encrypted",
        rest: "· C++20, OpenSSL, gpgme, PostgreSQL · github.com/bok1c4/Password-Manager",
        bullets: [
          "Encrypts every password with its own AES-256-GCM key, sealed with GnuPG to each device allowed to read it, so the database holds only ciphertext. Devices share one PostgreSQL over TLS on the LAN or through a Tor onion service.",
          "Device enrollment and key rotation run one entry per transaction and revocation in one, so a stop halfway is safe. Scriptable CLI with fixed exit codes; unit tests under ASan and UBSan, plus Docker tests for two devices and TLS refusal.",
        ],
      },
      {
        title: "Socket programming in C",
        rest: "· C, POSIX sockets · micro-http-server, Server-Client-Communication",
        bullets: [
          "A multi-client TCP chat server written twice, with poll() and with select(); getaddrinfo lookups over IPv4 and IPv6; a turn-taking client and server over one TCP socket. Built and checked in CI.",
        ],
      },
      {
        title: "MindLockr: local encrypted vault",
        rest: "· Go, Wails, React, OpenPGP · github.com/bok1c4/MindLockr",
        bullets: [
          "Desktop app that encrypts text with a passphrase, generates PGP key pairs, and encrypts-and-signs or decrypts-and-verifies messages, all stored in a folder on the user's own disk.",
        ],
      },
      {
        title: "platform: shared infrastructure",
        rest: "· Python, Go, TypeScript · Parts live · github.com/bok1c4/portfolio-workspace (platform folder)",
        bullets: [
          "CI-gated deploys to Railway, a count store on Cloudflare Workers and D1 for usage limits, OpenTelemetry helpers in Python and Go sending traces, metrics and logs to Grafana Cloud.",
        ],
      },
    ],
  },
  {
    slug: "backend",
    path: "/resume/backend",
    file: "Boris_Nikolic_CV_Backend.pdf",
    label: "Backend",
    headline: "Backend Software Engineer · APIs & Integrations",
    summary: "I turn business rules into APIs and data workflows in Python, Go and PostgreSQL. At Fairphone, I develop and maintain Odoo modules and built a prototype API for sharing updates with external systems. I set up my projects' hosting, databases and tracing myself.",
    skills: [
      ["Languages", "Python, Go, TypeScript, SQL; also C++, PHP (Laravel)"],
      ["Backend", "REST API design, Go (Gin, chi), NestJS, Odoo module development, Starlette, JWT auth and RBAC, WebSockets, Server-Sent Events"],
      ["Data and messaging", "PostgreSQL (materialized views, partial indexes, advisory locks, PL/pgSQL, full-text and vector search), Redis, RabbitMQ, MongoDB, change data capture, Prisma, GORM"],
      ["DevOps", "Docker, Docker Compose, Nginx, GitHub Actions, GitLab CI, Heroku, Neon and Supabase (all on AWS), Railway, Cloudflare Workers and D1, Firebase, Azure (university), OpenTelemetry, Prometheus, Grafana Cloud, Linux"],
      ["AI", "OpenAI API, RAG, LLM evaluation, Claude Code, Codex"],
    ],
    experience: [
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo, PostgreSQL, OWL, GitLab",
        bullets: [
          "Designed and built FairMaterials from scratch (live since August 2026): converts received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes, allocates them across fair-sourcing programs (largest-remainder rounding at 1 µg) and posts them to a signed material ledger.",
          "Built the GHG module for carbon accounting: finance and supply collectors compute kgCO₂e from journal items and purchase lines using rule-matched emission factors and per-period currency rates.",
          "Made rebuilds resumable and safe to rerun: chunked jobs under PostgreSQL advisory locks, an atomic UPDATE … RETURNING job claim and idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.",
          fairphoneVolume,
          "Prototyped a change data capture (CDC) API: external systems such as data warehouses read Odoo changes in cursor-based batches, acknowledged in order so no change is skipped.",
          fairphoneScope,
        ],
      },
      founder,
      micro1Short,
      {
        heading: "Freelance Full-Stack Developer",
        period: "2024",
        bullets: [
          "Built an online shop's Next.js admin panel and a Go service that pushes new orders and product changes to it in real time over WebSockets; PostgreSQL with GORM and Prisma.",
          "Built NestJS servers and REST APIs with authentication and PostgreSQL, with their React frontends.",
        ],
      },
    ],
    earlier: "Frontend Developer (part-time), Zaječar, 2023 · Web Development Intern (school programme), Zaječar, 2022.",
    projects: [
      studioAssistant,
      {
        title: "platform: shared infrastructure",
        rest: "· Python, Go, TypeScript · Parts live · github.com/bok1c4/portfolio-workspace (platform folder)",
        bullets: [
          "A CI gate that scans every change for keys, runs each project's tests and eval set and blocks the deploy; Railway deploys wait for it, a release job runs before a version serves, and a daily check compares each Railway service with its plan.",
          "One model gateway per environment (Cloudflare AI Gateway to OpenRouter) with per-visitor and daily limits in a Cloudflare D1 count store; OpenTelemetry traces, metrics and logs to Grafana Cloud; Neon Postgres per environment.",
        ],
      },
      {
        title: "odoo-copilot: Odoo agent over MCP, writes only on approval",
        rest: "· Python, Starlette, MCP · In build · github.com/bok1c4/portfolio-workspace (odoo-copilot folder)",
        bullets: [
          "One Python service holds the agent, an MCP server any MCP client can use, the approval step and a 30-day audit log; a change reaches the demo Odoo instance only after the person approves it. Brief, spec and design approved; built task by task, tests first. Next in the same workspace: doc-intake (documents to draft Odoo records through a review queue) and incident-agent (fault investigation from metrics, logs and traces).",
        ],
      },
      {
        title: "Insightify backend services",
        rest: "(app private) · Go, chi, NestJS, RabbitMQ · website-scraper, Message-Queue",
        bullets: [
          "Go WebSocket service that drives headless Chrome (chromedp) to screenshot a page as it scrolls, streams progress, and checks Kinde-issued JWTs (RS256).",
          "NestJS service whose cron jobs sweep PostgreSQL and publish events to a durable RabbitMQ queue, with a Server-Sent Events endpoint for the browser.",
        ],
      },
    ],
    also: "Password-Manager · C++20, PostgreSQL over TLS, a key per entry sealed with GnuPG to each device · sales-report-system (take-home, 2024) · NestJS service that builds daily sales reports, MongoDB, RabbitMQ",
  },
  {
    slug: "full-stack",
    path: "/resume/full-stack",
    file: "Boris_Nikolic_CV_Full_Stack.pdf",
    label: "Full stack",
    headline: "Full-Stack Software Engineer · Business Applications",
    summary: "I take a workflow from stakeholder requirements to a working application, covering the database, backend and interface. For an online shop, I built an admin panel and a service that delivers live order updates. I set up my projects' hosting, databases and tracing myself.",
    skills: [
      ["Languages", "Python, Go, TypeScript, JavaScript, SQL; also PHP (Laravel), C++"],
      ["Frontend", "React, Next.js (App Router, Server Components), Tailwind CSS, shadcn/ui, Zustand, Redux Toolkit, Angular, Odoo OWL"],
      ["Backend", "REST API design, Go (Gin, chi), NestJS, Odoo module development, JWT auth and RBAC, WebSockets"],
      ["Data", "PostgreSQL (materialized views, advisory locks, PL/pgSQL), Redis, RabbitMQ, Prisma, GORM"],
      ["DevOps and AI", "Docker, Docker Compose, Nginx, GitHub Actions, GitLab CI, Vercel, Heroku, Neon and Supabase (all on AWS), Railway, Cloudflare, Firebase, Azure (university), Linux; MCP, OpenAI API, RAG"],
    ],
    experience: [
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo, PostgreSQL, OWL, GitLab",
        bullets: [
          fairphoneScope,
          "Designed and built FairMaterials from scratch (live since August 2026): converts received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes and posts them to a signed material ledger.",
          "Built the GHG module for carbon accounting: collectors compute kgCO₂e from journal items and purchase lines.",
          fairphoneVolume,
          "Made rebuilds resumable with chunked jobs under PostgreSQL advisory locks and idempotent replays, so a failed run never leaves a period empty.",
        ],
      },
      founder,
      micro1,
      {
        heading: "Freelance Full-Stack Developer",
        period: "2024",
        bullets: [
          "Built content management and a Next.js and TypeScript admin panel for an online shop, covering products, categories, orders and order history.",
          "Built the notification system: a Go service that pushes new orders and product changes to the admin panel in real time over WebSockets; PostgreSQL with Prisma and GORM.",
        ],
      },
      {
        heading: "Frontend Developer (part-time) · High-school partner company, Zaječar",
        period: "2023",
        bullets: [
          "Built UI components to spec in a production React codebase; prepared API requests and handled responses and state.",
        ],
      },
    ],
    earlier: "Web Development Intern (school programme), Zaječar, 2022.",
    projects: [
      studioAssistant,
      {
        title: "odoo-copilot: Odoo agent with a chat app",
        rest: "· Python, Starlette, MCP, Next.js, TypeScript · In build · github.com/bok1c4/portfolio-workspace (odoo-copilot folder)",
        bullets: [
          "A Python service (the agent, an MCP server, approvals and an audit log) and a static Next.js chat app on Vercel: ask questions of a demo Odoo instance, approve each change before it is written, and get refused import files back repaired. Brief, spec and design approved; built task by task, tests first. Next in the same workspace: doc-intake and incident-agent.",
        ],
      },
      {
        title: "Insightify: AI website-optimisation SaaS",
        rest: "(app private, two services public) · Next.js, Go, NestJS, OpenAI · website-scraper, Message-Queue",
        bullets: [
          "Next.js app that analyses a site's design, content and UX with GPT-4o; a Go WebSocket service screenshots the page with headless Chrome and streams progress; NestJS cron jobs publish events to RabbitMQ.",
        ],
      },
    ],
    also: "MindLockr · Go, Wails, React, TypeScript, Zustand · desktop app with a Go backend for OpenPGP encryption and a React front end, keeping secrets in a folder on the user's own disk.",
  },
  {
    slug: "web",
    path: "/resume/web",
    file: "Boris_Nikolic_CV_Web.pdf",
    label: "Web",
    headline: "Web Engineer · Portals & Dashboards",
    summary: "I build web interfaces for day-to-day work using React, Next.js and TypeScript. For Fairphone, I build reporting dashboards on production data. For an online shop, I built an admin panel that displays live order updates.",
    skills: [
      ["Frontend", "React, Next.js (App Router, Server Components, static export), TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Zustand, Redux Toolkit, Vite, Angular, Odoo OWL"],
      ["Testing and quality", "Vitest, unit tests of pure logic, GitHub Actions"],
      ["Backend for the front end", "REST APIs, WebSockets, Server-Sent Events, Go (Gin, chi), NestJS, Python, JWT auth"],
      ["Data", "PostgreSQL, Redis, Prisma"],
      ["Platforms", "Vercel, Heroku and Supabase (all on AWS), Cloudflare, Firebase, GitHub Pages, Railway, Azure (university), Docker, Nginx, Linux"],
    ],
    experience: [
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo, OWL, PostgreSQL, GitLab",
        bullets: [
          "Designed and built FairMaterials from scratch (live since August 2026), which tracks gold, cobalt, tin and tungsten in purchased products, and the GHG module, which reports kgCO₂e from finance and supply data.",
          fairphoneVolume,
          fairphoneScope,
        ],
      },
      founder,
      micro1,
      {
        heading: "Freelance Full-Stack Developer",
        period: "2024",
        bullets: [
          "Built an online shop's admin panel in Next.js and TypeScript (products, categories, orders, order history), updated in real time over WebSockets by a Go notification service I also wrote.",
        ],
      },
      {
        heading: "Frontend Developer (part-time) · High-school partner company, Zaječar",
        period: "2023",
        bullets: [
          "Built UI components and styling to spec in a production React codebase; prepared request data for backend APIs and handled responses and state.",
        ],
      },
      {
        heading: "Web Development Intern (school programme) · Zaječar",
        period: "2022",
        bullets: [
          "Built and styled websites in HTML, CSS and JavaScript.",
        ],
      },
    ],
    projects: [
      {
        title: "bok1c4.com: portfolio site",
        rest: "· Next.js 15, React 19, TypeScript, Tailwind CSS · Live · github.com/bok1c4/prtf",
        bullets: [
          "Publishes project documentation and evaluation results from versioned repositories, alongside an engineering blog with interactive examples in English and Serbian.",
          "Added browser checks for interactive diagrams, language navigation and the CV downloads. Each PDF is generated from its web page.",
        ],
      },
      {
        title: "odoo-copilot: chat app for an Odoo agent",
        rest: "· Next.js, React, TypeScript · In build · github.com/bok1c4/portfolio-workspace (odoo-copilot folder)",
        bullets: [
          "Designed as a static Next.js app on Vercel that holds no secret, keeps the conversation in React state only and renders record text only as React text nodes; the person approves each change the agent prepares before anything is written. Spec and design approved; built task by task, tests first.",
        ],
      },
      {
        title: "Insightify: AI website-optimisation SaaS",
        rest: "(app private, service public) · Next.js, Go, OpenAI · website-scraper",
        bullets: [
          "Next.js app where a user submits a site and gets a GPT-4o review of its design, content and UX; a Go WebSocket service screenshots the site with headless Chrome as it scrolls and streams progress over the socket.",
        ],
      },
      {
        title: "MindLockr: encrypted vault desktop app",
        rest: "· React, TypeScript, Vite, Zustand, Go, Wails · github.com/bok1c4/MindLockr",
        bullets: [
          "React and TypeScript front end with Zustand stores over a Go backend through Wails bindings: encrypt text with a passphrase, generate PGP key pairs, encrypt-and-sign and decrypt-and-verify messages, all kept in a folder on the user's own disk.",
        ],
      },
    ],
  },
];

export const cvBySlug = (slug: string): Cv | undefined => cvs.find((cv) => cv.slug === slug);
