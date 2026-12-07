// The home page's Work section and /projects: every project the owner
// shows, once, under the categories the owner approved on 2026-12-07
// (S-4, ordered systems first by S-5, in the portfolio workspace's
// site/docs/spec-amendments.md). The four C and C++ repositories are
// cards until ask-boris pins them (S-5); then they get pages (R-071). The
// crypto-payments store and the Fairphone work are left out at the
// owner's word. Sources of each sentence are in CONTENT_REVIEW.md.

import { getProject } from "./projects";
import { tokos } from "./tokos";

export type WorkspaceEntry = { kind: "workspace"; project: string };
export type OtherEntry = {
  kind: "other";
  name: string;
  purpose: string;
  page?: string;
  repo?: string;
  demo?: string;
  period?: string;
};
export type WorkEntry = WorkspaceEntry | OtherEntry;
export type WorkCategory = { id: string; title: string; entries: WorkEntry[] };

const ws = (project: string): WorkspaceEntry => ({ kind: "workspace", project });

/** An entry from the site's existing project data (CV order, `data/projects.ts`). */
function fromProjects(slug: string, name?: string): OtherEntry {
  const p = getProject(slug);
  if (!p) throw new Error(`no project ${slug} in data/projects.ts`);
  return { kind: "other", name: name ?? p.title, purpose: p.problem, repo: p.repo, demo: p.demo };
}

/** The first sentence of the repository's README "What it is", quoted. */
const readme = (name: string, repo: string, purpose: string): OtherEntry => ({
  kind: "other",
  name,
  purpose,
  repo: `https://github.com/bok1c4/${repo}`,
});

export const work: WorkCategory[] = [
  {
    id: "systems",
    title: "Systems and networking (C, C++, Go)",
    entries: [
      readme("HTTP-Proxy", "HTTP-Proxy", "HTTP-Proxy is a C++17 learning project that sends HTTP traffic through a chain of one to five proxy hops to a small HTTP server, with layered encryption between the hops in the style of Tor's onion routing."),
      readme("Password-Manager", "Password-Manager", "Password Manager (pwmgr) is a terminal password manager written in C++20."),
      readme("micro-http-server", "micro-http-server", "micro-http-server is a set of small C programs for learning socket programming on POSIX systems, committed in September 2024: a hostname lookup, a server that accepts one connection, a client and server that exchange messages, and a multi-client chat server written twice, once with poll() and once with select()."),
      readme("Server-Client-Communication", "Server-Client-Communication", "Server-Client-Communication is a text chat between two programs in C over a TCP socket: a server and a client that take turns sending one line each, until the server types exit."),
      readme("MindLockr", "MindLockr", "MindLockr is a desktop app for keeping secrets encrypted in a folder on your own disk."),
      readme("PGPKeyTypeDetector", "PGPKeyTypeDetector", "PGP Key Type Detector is a Go-based tool designed to detect the type of PGP keys."),
    ],
  },
  {
    id: "backend",
    title: "Backend and infrastructure",
    entries: [
      ws("platform"),
      readme("Message-Queue", "Message-Queue", "Message-Queue is a small NestJS service that runs scheduled background jobs against a PostgreSQL database and publishes events to RabbitMQ."),
    ],
  },
  {
    id: "web",
    title: "Web",
    entries: [
      ws("site"),
      { kind: "other", name: tokos.name, purpose: tokos.purpose, page: `/projects/${tokos.slug}`, period: tokos.context },
      fromProjects("ecommerce-platform"),
      readme("cross-shop", "cross-shop", "cross-shop is a small cross-store product search over Amazon, eBay and Shein through SearchApi, a paid API that scrapes store search pages and returns them as JSON."),
      fromProjects("arena", "Arena (fp-arena)"),
      fromProjects("rootkit"),
    ],
  },
  {
    id: "ai-systems",
    title: "AI systems",
    entries: [
      ws("ask-boris"),
      ws("evals"),
      ws("odoo-copilot"),
      ws("doc-intake"),
      ws("incident-agent"),
      fromProjects("insightify", "Insightify (website-scraper)"),
      fromProjects("snapsyncai"),
    ],
  },
];
