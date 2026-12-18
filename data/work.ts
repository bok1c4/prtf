// The home page's Work section and /projects: every project the owner
// shows, once, under the categories the owner approved on 2026-12-07
// (S-4, ordered systems first by S-5, in the portfolio workspace's
// site/docs/spec-amendments.md). A repository that ask-boris's pin file
// lists gets its page, and its card the first sentence of its README's
// "What it is" at the pinned commit (R-071, S-10); one it does not list is
// a card with the sentence written here, from the same README (S-5).
// Insightify is one project of three repositories, shown once (S-11). The
// crypto-payments store and the Fairphone work are left out at the
// owner's word. Sources of each sentence are in CONTENT_REVIEW.md.

import { getProject } from "./projects";
import { tokos } from "./tokos";

export type WorkspaceEntry = { kind: "workspace"; project: string; demo?: string };
export type OtherEntry = {
  kind: "other";
  name: string;
  purpose: string;
  page?: string;
  repo?: string;
  demo?: string;
  period?: string;
};
/** One of the owner's other repositories, by its name on GitHub (R-070). */
export type RepositoryEntry = {
  kind: "repository";
  /** The card's name. */
  name: string;
  /** The repository's name, as in the pin file: "HTTP-Proxy". */
  repository: string;
  /** The card's sentence while the repository is not pinned (S-5). */
  purpose: string;
  demo?: string;
  /** Private on GitHub: no repository link until it is pinned (S-11). */
  private?: true;
};
/**
 * One project of several of the owner's repositories (S-11): one card,
 * linking the page of each that is pinned.
 */
export type ProjectEntry = {
  kind: "project";
  name: string;
  /** The repositories, as in the pin file; the first gives the card's sentence once pinned. */
  repositories: string[];
  /** The card's sentence while the first repository is not pinned. */
  purpose: string;
};
export type WorkEntry = WorkspaceEntry | OtherEntry | RepositoryEntry | ProjectEntry;
export type WorkCategory = { id: string; title: string; entries: WorkEntry[] };

const ws = (project: string): WorkspaceEntry => ({ kind: "workspace", project });

/** An entry from the site's existing project data (CV order, `data/projects.ts`). */
function fromProjects(slug: string, name?: string): OtherEntry {
  const p = getProject(slug);
  if (!p) throw new Error(`no project ${slug} in data/projects.ts`);
  return { kind: "other", name: name ?? p.title, purpose: p.problem, repo: p.repo, demo: p.demo };
}

/** A repository of the owner's, with the first sentence of its README's "What it is", quoted. */
const readme = (name: string, repository: string, purpose: string, demo?: string, priv?: true): RepositoryEntry => ({
  kind: "repository",
  name,
  repository,
  purpose,
  ...(demo ? { demo } : {}),
  ...(priv ? { private: priv } : {}),
});

/** A project's sentence from data/projects.ts, for a card not yet pinned. */
const problem = (slug: string): string => {
  const p = getProject(slug);
  if (!p) throw new Error(`no project ${slug} in data/projects.ts`);
  return p.problem;
};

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
    ],
  },
  {
    id: "web",
    title: "Web",
    entries: [
      ws("site"),
      { kind: "other", name: tokos.name, purpose: tokos.purpose, page: `/projects/${tokos.slug}`, period: tokos.context },
      readme("E-commerce platform (university project)", "toy_store", problem("ecommerce-platform")),
      readme("cross-shop", "cross-shop", "cross-shop is a small cross-store product search over Amazon, eBay and Shein through SearchApi, a paid API that scrapes store search pages and returns them as JSON."),
      readme("Arena (fp-arena)", "fp-arena", "Arena is an exam project for the Functional Programming course (Singidunum University): a small entity-component-system (ECS) engine written in functional-style JavaScript, and a top-down arena shooter built on it.", getProject("arena")?.demo),
      fromProjects("rootkit"),
    ],
  },
  {
    id: "ai-systems",
    title: "AI systems",
    entries: [
      // S-15 (R-078 rule 2): ask-boris's demo is the "Ask" page.
      { ...ws("ask-boris"), demo: "/ask" },
      ws("evals"),
      ws("odoo-copilot"),
      ws("doc-intake"),
      ws("incident-agent"),
      readme("Scout", "scout", "Scout is a local web tool that decides which merged GitHub pull request to turn into the next software-engineering task for training and evaluating AI models on micro1's Helix platform, where I write such tasks."),
      { kind: "project", name: "Insightify", repositories: ["Insightify", "website-scraper", "Message-Queue"], purpose: problem("insightify") },
      readme("SnapSyncAi: AI image-editing SaaS", "SnapSyncAi", problem("snapsyncai"), undefined, true),
    ],
  },
];

/** The project of several repositories a repository is part of (S-11), if any. */
export function projectOfRepository(repository: string): ProjectEntry | undefined {
  for (const category of work) {
    for (const entry of category.entries) {
      if (entry.kind === "project" && entry.repositories.includes(repository)) return entry;
    }
  }
  return undefined;
}
