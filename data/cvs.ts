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

export const cvs: Cv[] = [
  {
    slug: "ai",
    path: "/resume",
    file: "Boris_Nikolic_CV.pdf",
    label: "AI and forward deployed",
    headline: "Software Engineer · AI Engineer · Forward Deployed Engineer",
    summary: "Software engineer building LLM applications and production backends in Python, Go, TypeScript and PostgreSQL. At Fairphone since May 2025, I turn specifications written by non-technical stakeholders into production Odoo modules, from requirements to deployment. In public I build and run a RAG agent, live since December 2026, with a CI-gated eval set, a shared eval harness and an LLM platform with a model gateway, usage limits and tracing, each spec-first with every decision documented. I set up my projects' hosting, databases and tracing myself, build daily with AI coding agents (Claude Code, Codex) that let me pick up a new cloud provider quickly, and verify every change myself.",
    skills: [
      ["AI and LLM", "RAG, hybrid retrieval (vector and full-text search, reciprocal rank fusion), embeddings (bge-m3), LLM evaluation (CI eval gates, LLM-as-judge checked against human labels), prompt engineering, structured JSON output, OpenAI API (GPT-4o, Assistants API), OpenRouter, Cloudflare AI Gateway, agentic coding (Claude Code, Codex)"],
      ["Languages", "Python, Go, TypeScript, JavaScript, SQL; also C, C++"],
      ["Backend and data", "PostgreSQL (vector search, full-text search, materialized views, advisory locks), Redis, RabbitMQ, REST APIs, WebSockets, Go (Gin, chi), NestJS, Starlette, Odoo"],
      ["Frontend", "React, Next.js, Tailwind CSS, Odoo OWL"],
      ["Cloud and DevOps", "Docker, GitHub Actions, GitLab CI, Vercel, Heroku, Neon and Supabase (all on AWS), Railway, Cloudflare Workers and D1, Firebase, Grafana Cloud, Azure (university), OpenTelemetry, Linux"],
    ],
    experience: [
      {
        heading: "Software Engineering Task Author, AI training (contract) · micro1",
        period: "Dec 2026 – Present", meta: "Remote · details limited by agreement",
        bullets: [
          "Turn merged pull requests from open-source projects into tasks for training and evaluating AI coding agents: a Docker environment at the bug's commit, the reference fix, and hidden tests that accept any correct fix and reject a wrong one, set so cheap models fail and frontier models pass only sometimes.",
          "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.",
          "Built Scout, a local tool for choosing which pull requests are worth the effort: a watch over about 250 repositories, a mechanical screen, a Docker spike and a cheap-model kill test.",
        ],
      },
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo 16, PostgreSQL, OWL, GitLab",
        bullets: [
          "Own Fairphone's two EU-side sustainability modules, both live in production: gather requirements from non-technical stakeholders, explain trade-offs in plain language, and take each change through GitLab merge-request review to production.",
          "Designed and built FairMaterials from scratch (live since August 2026): converts received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes, allocates them across fair-sourcing programs (largest-remainder rounding at 1 µg) and posts them to a signed material ledger.",
          "Built GHG carbon accounting: backported Odoo's ESG module from v19 to v16, with finance and supply collectors that compute kgCO₂e from journal items and purchase lines using rule-matched emission factors and per-period currency rates.",
          "Cut the FairMaterials dashboard's load time from 2.8 s to 0.55 s with OWL dashboards on JSON routes backed by materialized SQL views, refreshed in dependency order.",
          "Use AI across the delivery loop (reading specifications, stakeholder communication, planning, coding) and now evaluate where it helps and where it does not; this led to odoo-copilot, now in build, an assistant that lets stakeholders build correct import files without a developer.",
        ],
      },
      {
        heading: "Freelance Full-Stack Developer · Tokos (online shop)",
        period: "2024",
        bullets: [
          "Built the shop's admin panel in Next.js and TypeScript (products, categories, orders, order history) and a Go service that pushes new orders and product changes to it in real time over WebSockets; PostgreSQL with Prisma and GORM.",
        ],
      },
    ],
    earlier: "Frontend Developer (part-time), high-school partner company, Zaječar, 2023: React components built to spec in a production codebase · Web Development Intern (school programme), Zaječar, 2022.",
    projects: [
      {
        title: "ask-boris: RAG agent with citations",
        rest: "· Python, PostgreSQL, Starlette · Live since December 2026 · bok1c4.com/ask · github.com/bok1c4/portfolio-workspace (ask-boris folder)",
        bullets: [
          "Answers questions about my work from 2,680 passages of 12 pinned repositories, citing a source for every line; hybrid retrieval over bge-m3 vectors and full-text search, merged by rank; declines out-of-scope and non-English questions.",
          "Its 55-case eval set runs in CI and blocks the deploy on failure; the live version passed at 49 of 55. Took it from 29 to 49 of 55 passing over six runs in one day by tracing each failure to its cause, such as a reasoning model spending its output budget and cutting off JSON, and text search ranking passages by stop words. Every run, failed ones included, is published at bok1c4.com/projects/ask-boris/evals.",
        ],
      },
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
    headline: "Software Engineer · Systems, Networking and Backend",
    summary: "Software engineer working close to the system: sockets, encryption, concurrency and PostgreSQL. In public I write C, C++17/20 and Go: a multi-hop encrypting proxy, a multi-device password manager and socket servers, each tested in CI. In production at Fairphone since May 2025, I build PostgreSQL-backed Python services with resumable, lock-safe background jobs.",
    skills: [
      ["Languages", "C, C++ (C++17, C++20), Go, Python, SQL; also TypeScript, Rust"],
      ["Systems and networking", "POSIX sockets, TCP, poll() and select(), threads, HTTP, TLS, Tor onion services, Linux"],
      ["Cryptography", "AES-256-GCM, OpenSSL (libcrypto), GnuPG (gpgme), OpenPGP (gopenpgp)"],
      ["Data", "PostgreSQL (advisory locks, transactions, materialized views, PL/pgSQL), libpqxx, Redis, RabbitMQ, change data capture"],
      ["Build and ops", "Make, CMake, sanitizers, Docker, GitHub Actions, GitLab CI, Railway, Neon (on AWS), Cloudflare Workers, Azure (university), Prometheus, Grafana, OpenTelemetry"],
    ],
    experience: [
      {
        heading: "Software Engineering Task Author, AI training (contract) · micro1",
        period: "Dec 2026 – Present", meta: "Remote · details limited by agreement",
        bullets: [
          "Turn merged pull requests from open-source projects into tasks for training and evaluating AI coding agents: a Docker environment at the bug's commit, the reference fix, and hidden tests that accept any correct fix and reject a wrong one, set so cheap models fail and frontier models pass only sometimes.",
          "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.",
          "Built Scout, a local tool for choosing which pull requests are worth the effort: a watch over about 250 repositories, a mechanical screen, a Docker spike and a cheap-model kill test.",
        ],
      },
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo 16, PostgreSQL, OWL, GitLab",
        bullets: [
          "Made rebuilds resumable and safe to rerun: chunked jobs under PostgreSQL advisory locks, an atomic UPDATE … RETURNING job claim and idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.",
          "Prototyped a change data capture (CDC) API: external systems such as data warehouses read Odoo changes in cursor-based batches, acknowledged in order so no change is skipped.",
          "Cut the FairMaterials dashboard's load time from 2.8 s to 0.55 s with materialized SQL views refreshed in dependency order.",
          "Designed and built FairMaterials from scratch (live since August 2026): converts purchase lines into grams of four metals through time-versioned recipes, with largest-remainder rounding at 1 µg, posted to a signed material ledger.",
          "Own both EU-side sustainability modules, live in production: requirements with stakeholders, GitLab merge-request review, deployment.",
        ],
      },
      {
        heading: "Freelance Full-Stack Developer · Tokos (online shop)",
        period: "2024",
        bullets: [
          "Built a Go service that pushes new orders and product changes to the shop's Next.js admin panel in real time over WebSockets; PostgreSQL with GORM and Prisma.",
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
    headline: "Backend Software Engineer · Python, Go, PostgreSQL",
    summary: "Backend engineer working in Python, Go, TypeScript and PostgreSQL. At Fairphone since May 2025, I own two production Odoo modules end to end, from stakeholder requirements to deployment, including resumable background jobs and a change data capture API. In public: a live RAG service on PostgreSQL behind CI-gated deploys, LLM infrastructure with usage limits and tracing, and event-driven services on RabbitMQ and WebSockets. I set up my projects' hosting, databases and tracing myself and pick up a new cloud provider quickly with AI coding agents.",
    skills: [
      ["Languages", "Python, Go, TypeScript, SQL; also C++, PHP (Laravel)"],
      ["Backend", "REST API design, Go (Gin, chi), NestJS, Odoo module development, Starlette, JWT auth and RBAC, WebSockets, Server-Sent Events"],
      ["Data and messaging", "PostgreSQL (materialized views, partial indexes, advisory locks, PL/pgSQL, full-text and vector search), Redis, RabbitMQ, MongoDB, change data capture, Prisma, GORM"],
      ["DevOps", "Docker, Docker Compose, Nginx, GitHub Actions, GitLab CI, Heroku, Neon and Supabase (all on AWS), Railway, Cloudflare Workers and D1, Firebase, Azure (university), OpenTelemetry, Prometheus, Grafana Cloud, Linux"],
      ["AI", "OpenAI API, RAG, LLM evaluation, Claude Code, Codex"],
    ],
    experience: [
      {
        heading: "Software Engineering Task Author, AI training (contract) · micro1",
        period: "Dec 2026 – Present", meta: "Remote · details limited by agreement",
        bullets: [
          "Turn merged pull requests from open-source projects into tasks for training and evaluating AI coding agents: a Docker environment at the bug's commit, the reference fix, and hidden tests that accept any correct fix and reject a wrong one, set so cheap models fail and frontier models pass only sometimes.",
          "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.",
          "Built Scout, a local tool for choosing which pull requests are worth the effort: a watch over about 250 repositories, a mechanical screen, a Docker spike and a cheap-model kill test.",
        ],
      },
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo 16, PostgreSQL, OWL, GitLab",
        bullets: [
          "Designed and built FairMaterials from scratch (live since August 2026): converts received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes, allocates them across fair-sourcing programs (largest-remainder rounding at 1 µg) and posts them to a signed material ledger.",
          "Built GHG carbon accounting: backported Odoo's ESG module from v19 to v16, with finance and supply collectors that compute kgCO₂e from journal items and purchase lines using rule-matched emission factors and per-period currency rates.",
          "Made rebuilds resumable and safe to rerun: chunked jobs under PostgreSQL advisory locks, an atomic UPDATE … RETURNING job claim and idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.",
          "Cut the FairMaterials dashboard's load time from 2.8 s to 0.55 s with JSON routes backed by materialized SQL views, refreshed in dependency order.",
          "Prototyped a change data capture (CDC) API: external systems such as data warehouses read Odoo changes in cursor-based batches, acknowledged in order so no change is skipped.",
          "Own the full cycle with stakeholders: requirements, plain-language trade-offs, GitLab merge-request review, deployment to production.",
        ],
      },
      {
        heading: "Freelance Full-Stack Developer · Tokos (online shop)",
        period: "2024",
        bullets: [
          "Built a Go service that pushes new orders and product changes to the shop's admin panel in real time over WebSockets, and the Next.js admin panel itself; PostgreSQL with GORM and Prisma.",
          "Built NestJS servers and REST APIs with authentication and PostgreSQL, with their React frontends.",
        ],
      },
    ],
    earlier: "Frontend Developer (part-time), Zaječar, 2023 · Web Development Intern (school programme), Zaječar, 2022.",
    projects: [
      {
        title: "ask-boris: RAG service with citations",
        rest: "· Python, Starlette, PostgreSQL · Live since December 2026 · bok1c4.com/ask · github.com/bok1c4/portfolio-workspace (ask-boris folder)",
        bullets: [
          "Starlette service with hybrid vector and full-text search in Postgres (psycopg 3, at most five connections), a 64 KiB request limit and a 55-case eval set that blocks the deploy on failure; the live version passed at 49 of 55.",
        ],
      },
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
    headline: "Full-Stack Software Engineer · Python, Go, PostgreSQL, React, Next.js",
    summary: "Backend-focused full-stack engineer: Python, Go, TypeScript and PostgreSQL on the server, React and Next.js in the browser. At Fairphone since May 2025, I take features from stakeholder requirements to production, from the database job to the dashboard. I have built both sides of a live AI feature (a RAG service and the page that calls it), an e-commerce back office with real-time order updates, and am building an Odoo agent with its own Next.js chat app. I set up my projects' hosting, databases and tracing myself, build daily with AI coding agents (Claude Code, Codex) that let me pick up a new cloud provider quickly, and verify every change myself.",
    skills: [
      ["Languages", "Python, Go, TypeScript, JavaScript, SQL; also PHP (Laravel), C++"],
      ["Frontend", "React, Next.js (App Router, Server Components), Tailwind CSS, shadcn/ui, Zustand, Redux Toolkit, Angular, Odoo OWL"],
      ["Backend", "REST API design, Go (Gin, chi), NestJS, Odoo module development, JWT auth and RBAC, WebSockets"],
      ["Data", "PostgreSQL (materialized views, advisory locks, PL/pgSQL), Redis, RabbitMQ, Prisma, GORM"],
      ["DevOps and AI", "Docker, Docker Compose, Nginx, GitHub Actions, GitLab CI, Vercel, Heroku, Neon and Supabase (all on AWS), Railway, Cloudflare, Firebase, Azure (university), Linux; MCP, OpenAI API, RAG"],
    ],
    experience: [
      {
        heading: "Software Engineering Task Author, AI training (contract) · micro1",
        period: "Dec 2026 – Present", meta: "Remote · details limited by agreement",
        bullets: [
          "Turn merged pull requests from open-source projects into tasks for training and evaluating AI coding agents: a Docker environment at the bug's commit, the reference fix, and hidden tests that accept any correct fix and reject a wrong one, set so cheap models fail and frontier models pass only sometimes.",
          "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.",
          "Built Scout, a local tool for choosing which pull requests are worth the effort: a watch over about 250 repositories, a mechanical screen, a Docker spike and a cheap-model kill test.",
        ],
      },
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo 16, PostgreSQL, OWL, GitLab",
        bullets: [
          "Own Fairphone's two EU-side sustainability modules, both live in production, through the full cycle: requirements from non-technical stakeholders, plain-language trade-offs, GitLab merge-request review, deployment.",
          "Designed and built FairMaterials from scratch (live since August 2026): converts received purchase lines into grams of gold, cobalt, tin and tungsten through time-versioned product recipes and posts them to a signed material ledger.",
          "Built GHG carbon accounting: backported Odoo's ESG module from v19 to v16, with collectors that compute kgCO₂e from journal items and purchase lines.",
          "Cut the FairMaterials dashboard's load time from 2.8 s to 0.55 s: OWL dashboards on JSON routes, backed by materialized SQL views refreshed in dependency order.",
          "Made rebuilds resumable with chunked jobs under PostgreSQL advisory locks and idempotent replays, so a failed run never leaves a period empty.",
        ],
      },
      {
        heading: "Freelance Full-Stack Developer · Tokos (online shop)",
        period: "2024",
        bullets: [
          "Built the shop's content management and its admin panel in Next.js and TypeScript: products, categories, orders and order history.",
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
      {
        title: "The Ask feature, both sides: ask-boris and bok1c4.com",
        rest: "· Python, Starlette, PostgreSQL, Next.js 15, React 19, TypeScript · Live · bok1c4.com/ask · github.com/bok1c4/portfolio-workspace · github.com/bok1c4/prtf",
        bullets: [
          "Built both sides of the Ask feature: the Python service, with hybrid vector and full-text search in Postgres and a citation for every line, and the Next.js page that calls it, with browser tests of privacy and timing.",
          "The site builds a page for each project from its repository's README and diagrams at a pinned commit, and eval result pages from a results branch; statically exported and deployed by its own GitHub Actions workflow.",
        ],
      },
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
    headline: "Software Engineer · Web (React, Next.js, TypeScript)",
    summary: "Web engineer building for the web since 2022: React, Next.js and TypeScript in the browser, with the Go, Python and PostgreSQL backends behind them. At Fairphone since May 2025, I build production dashboards and the data paths that make them fast. I have shipped e-commerce back offices with real-time updates, the Ask page of a live AI agent, and a React and TypeScript desktop app over a Go backend. My own site, bok1c4.com, is the live example.",
    skills: [
      ["Frontend", "React, Next.js (App Router, Server Components, static export), TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Zustand, Redux Toolkit, Vite, Angular, Odoo OWL"],
      ["Testing and quality", "Vitest, unit tests of pure logic, GitHub Actions"],
      ["Backend for the front end", "REST APIs, WebSockets, Server-Sent Events, Go (Gin, chi), NestJS, Python, JWT auth"],
      ["Data", "PostgreSQL, Redis, Prisma"],
      ["Platforms", "Vercel, Heroku and Supabase (all on AWS), Cloudflare, Firebase, GitHub Pages, Railway, Azure (university), Docker, Nginx, Linux"],
    ],
    experience: [
      {
        heading: "Software Engineering Task Author, AI training (contract) · micro1",
        period: "Dec 2026 – Present", meta: "Remote · details limited by agreement",
        bullets: [
          "Turn merged pull requests from open-source projects into tasks for training and evaluating AI coding agents: a Docker environment at the bug's commit, the reference fix, and hidden tests that accept any correct fix and reject a wrong one, set so cheap models fail and frontier models pass only sometimes.",
          "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.",
          "Built Scout, a local tool for choosing which pull requests are worth the effort: a watch over about 250 repositories, a mechanical screen, a Docker spike and a cheap-model kill test.",
        ],
      },
      {
        heading: "Software Developer (B2B contract) · Fairphone",
        period: "May 2025 – Present", meta: "Contracted via KIBNET, Belgrade · Python, Odoo 16, OWL, PostgreSQL, GitLab",
        bullets: [
          "Cut the FairMaterials dashboard's load time from 2.8 s to 0.55 s: OWL dashboards on JSON routes, backed by materialized SQL views refreshed in dependency order.",
          "Designed and built FairMaterials from scratch (live since August 2026), which tracks gold, cobalt, tin and tungsten in purchased products, and GHG carbon accounting, which reports kgCO₂e from finance and supply data.",
          "Work from specifications written by non-technical stakeholders, explain trade-offs in plain language, and take each change through GitLab merge-request review to production.",
        ],
      },
      {
        heading: "Freelance Full-Stack Developer · Tokos (online shop)",
        period: "2024",
        bullets: [
          "Built the shop's admin panel in Next.js and TypeScript (products, categories, orders, order history), updated in real time over WebSockets by a Go notification service I also wrote.",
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
          "Builds a page for each project from its repository's README and diagrams at a pinned commit, eval result pages from a results branch, and an Ask page wired to ask-boris's production service.",
          "Built in slices against an approved spec, where every test names the requirement it proves: browser tests of privacy and timing on the Ask page, a check on every build that no private project's name appears, and a one-page CV printed from the site's own /resume route.",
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
