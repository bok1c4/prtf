import type { SkillGroup } from "@/types";

/** Grouped as on the CV (systems first, S-5). Secondary items are working knowledge. */
export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    primary: [
      { name: "C/C++" },
      { name: "Go" },
      { name: "Python" },
      { name: "Rust" },
      { name: "SQL" },
      { name: "TypeScript/JavaScript" },
    ],
    secondary: [
      { name: "Java (Spring Boot)" },
      { name: "PHP (Laravel)" },
    ],
  },
  {
    // S-5: from the C and C++ repositories' READMEs and the home lab.
    category: "Systems & networking",
    primary: [
      { name: "POSIX sockets (TCP, poll, select)" },
      { name: "threads" },
      { name: "OpenSSL (AES-256-GCM)" },
      { name: "GnuPG (gpgme)" },
      { name: "TLS" },
      { name: "Tor onion services" },
      { name: "I2P" },
    ],
  },
  {
    category: "Backend",
    primary: [
      { name: "Go (Gin, chi)" },
      { name: "NestJS (Node.js, Express)" },
      { name: "Odoo module development" },
      { name: "REST API design" },
      { name: "JWT auth & RBAC" },
      { name: "Stripe" },
    ],
  },
  {
    category: "Data",
    primary: [
      { name: "PostgreSQL (materialized views, partial indexes, advisory locks, PL/pgSQL)" },
      { name: "Redis" },
      { name: "MongoDB" },
      { name: "Change data capture" },
      { name: "RabbitMQ" },
    ],
  },
  {
    category: "Frontend",
    primary: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Angular" },
      { name: "Tailwind CSS" },
      { name: "Redux Toolkit" },
      { name: "Odoo OWL" },
    ],
  },
  {
    category: "Ops",
    primary: [
      { name: "Linux" },
      { name: "Docker/Compose" },
      { name: "Nginx" },
      { name: "GitHub Actions" },
      { name: "GitLab CI" },
      { name: "Forgejo Actions" },
      { name: "Prometheus" },
      { name: "Grafana" },
    ],
  },
  {
    category: "Generative AI",
    usage: "daily agentic coding with Claude Code and Codex",
    primary: [
      { name: "OpenAI API (GPT-4o, Assistants)" },
      { name: "Cloudinary AI" },
      { name: "prompt engineering" },
    ],
  },
];
