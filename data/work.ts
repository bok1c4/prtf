// The home page's Work section and /projects: every project the owner
// shows, once, under the categories the owner approved on 2026-12-07
// (S-4 in the portfolio workspace's site/docs/spec-amendments.md). The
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
    id: "backend",
    title: "Backend and infrastructure",
    entries: [
      ws("platform"),
      readme("Message-Queue", "Message-Queue", "Message-Queue is a small NestJS service that runs scheduled background jobs against a PostgreSQL database and publishes events to RabbitMQ."),
    ],
  },
  {
    id: "systems",
    title: "Systems (C and C++, Go)",
    entries: [
      readme("MindLockr", "MindLockr", "MindLockr is a desktop app for keeping secrets encrypted in a folder on your own disk."),
      readme("PGPKeyTypeDetector", "PGPKeyTypeDetector", "PGP Key Type Detector is a Go-based tool designed to detect the type of PGP keys."),
    ],
  },
];
