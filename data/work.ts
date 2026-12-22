import { getProject } from "./projects";
import { tokos } from "./tokos";

export type WorkspaceEntry = {
  kind: "workspace";
  project: string;
  demo?: string;
};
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
export type WorkEntry = (
  | WorkspaceEntry
  | OtherEntry
  | RepositoryEntry
  | ProjectEntry
) & { why: string };
export type WorkCategory = {
  id: string;
  title: string;
  description: string;
  entries: WorkEntry[];
};

const ws = (
  project: string,
  why: string,
): WorkspaceEntry & { why: string } => ({
  kind: "workspace",
  project,
  why,
});

/** An entry from the site's existing project data (CV order, `data/projects.ts`). */
function fromProjects(slug: string, why: string): WorkEntry {
  const p = getProject(slug);
  if (!p) throw new Error(`no project ${slug} in data/projects.ts`);
  return {
    kind: "other",
    name: p.title,
    purpose: p.problem,
    repo: p.repo,
    demo: p.demo,
    why,
  };
}

/** A repository of the owner's, with the first sentence of its README's "What it is", quoted. */
const readme = (
  name: string,
  repository: string,
  purpose: string,
  why: string,
  demo?: string,
  priv?: true,
): WorkEntry => ({
  kind: "repository",
  name,
  repository,
  purpose,
  why,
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
    id: "business-applications",
    title: "Business applications",
    description:
      "Build the tools your team uses to manage orders, products and customer requests.",
    entries: [
      {
        kind: "other",
        name: tokos.name,
        purpose: tokos.purpose,
        page: `/projects/${tokos.slug}`,
        period: tokos.context,
        why: "Store operators need a working interface for managing products and orders as part of their daily work.",
      },
      readme(
        "E-commerce platform (university project)",
        "toy_store",
        problem("ecommerce-platform"),
        "Customers need to complete a purchase even when part of the product catalog is temporarily unavailable.",
      ),
      readme(
        "cross-shop",
        "cross-shop",
        "cross-shop is a small cross-store product search over Amazon, eBay and Shein through SearchApi, a paid API that scrapes store search pages and returns them as JSON.",
        "Shoppers can search several stores from one place instead of running the same search repeatedly.",
      ),
      fromProjects(
        "rootkit",
        "The prototype explores how people can search for and reserve plants in Serbian or English through a catalog or assistant.",
      ),
    ],
  },
  {
    id: "scripting-data",
    title: "Scripting & data processing",
    description:
      "Collect information from different sources and turn it into something your team can work with.",
    entries: [
      readme(
        "Scout",
        "scout",
        "A local tool for selecting merged pull requests as candidates for software engineering tasks on micro1’s Helix platform.",
        "Task authors need to decide which merged changes could become useful, realistic exercises for training or evaluating models.",
      ),
      {
        kind: "project",
        name: "Insightify",
        repositories: ["Insightify", "website-scraper", "Message-Queue"],
        purpose: problem("insightify"),
        why: "A site owner can use a first-pass review to spot questions about the design, content and user experience worth investigating.",
      },
      readme(
        "PGPKeyTypeDetector",
        "PGPKeyTypeDetector",
        "PGPKeyTypeDetector is a Go-based tool designed to detect the type of PGP keys.",
        "Someone inspecting a key file needs to know what type of key it contains before deciding how to handle it.",
      ),
    ],
  },
  {
    id: "ai-automation",
    title: "AI & workflow automation",
    description:
      "Move repeatable work along and show people where to review the result.",
    entries: [
      ws(
        "doc-intake",
        "Staff who receive PDFs and scans need a way to review extracted data before it lands in an ERP record.",
      ),
      ws(
        "odoo-copilot",
        "People need answers from their ERP without giving an assistant unrestricted permission to change records.",
      ),
      ws(
        "evals",
        "Teams need to catch behavior regressions before deploying and see which examples passed or failed.",
      ),
      readme(
        "SnapSyncAi: AI image-editing SaaS",
        "SnapSyncAi",
        problem("snapsyncai"),
        "Users can try common photo edits from a browser without assembling several separate editing tools.",
        undefined,
        true,
      ),
    ],
  },
  {
    id: "infrastructure-security",
    title: "Infrastructure & privacy",
    description:
      "Run services, trace failures, and keep sensitive information under your control.",
    entries: [
      ws(
        "platform",
        "Separate demos would otherwise repeat deployment, model access, usage limits and telemetry.",
      ),
      ws(
        "incident-agent",
        "During an incident, the useful clue may be split across logs, traces and metrics. The project explores bringing that evidence together.",
      ),
      readme(
        "HTTP-Proxy",
        "HTTP-Proxy",
        "A C++ learning project that sends HTTP traffic through a chain of proxy hops.",
        "Understanding multi-hop routing is easier when you can observe the responsibilities of each hop in a small program.",
      ),
      readme(
        "micro-http-server",
        "micro-http-server",
        "Small C programs for hostname lookup, TCP communication and handling multiple connections.",
        "The exercises make socket lifecycle and concurrent connection handling visible without a web framework.",
      ),
      readme(
        "Server-Client-Communication",
        "Server-Client-Communication",
        "A turn-taking text chat between a C server and client over TCP.",
        "A small two-party program makes the basics of TCP communication easier to study.",
      ),
      readme(
        "Password-Manager",
        "Password-Manager",
        "A terminal password manager written in C++20.",
        "The project explores how a terminal user can manage credentials through a local tool.",
      ),
      readme(
        "MindLockr",
        "MindLockr",
        "MindLockr is a desktop app for keeping secrets encrypted in a folder on your own disk.",
        "People need a place to keep sensitive notes and credentials that stays on their own machine.",
      ),
    ],
  },
  {
    id: "web-experiences",
    title: "Web experiences & prototypes",
    description:
      "Present complex work clearly or try an interactive idea in a browser.",
    entries: [
      ws(
        "site",
        "Visitors need one place to try a demo, see project status and trace a claim back to the underlying documents.",
      ),
      readme(
        "Arena (fp-arena)",
        "fp-arena",
        "Arena is an exam project for the Functional Programming course (Singidunum University): a small entity-component-system (ECS) engine written in functional-style JavaScript, and a top-down arena shooter built on it.",
        "The game provides a way to test how immutable game state supports predictable replay and rewinding.",
        getProject("arena")?.demo,
      ),
    ],
  },
];

export function workspaceProjectContext(project: string) {
  return work
    .flatMap((category) => category.entries)
    .find((entry) => entry.kind === "workspace" && entry.project === project);
}

export function repositoryProjectContext(repository: string) {
  return work
    .flatMap((category) => category.entries)
    .find(
      (entry): entry is WorkEntry & (RepositoryEntry | ProjectEntry) =>
        (entry.kind === "repository" && entry.repository === repository) ||
        (entry.kind === "project" && entry.repositories.includes(repository)),
    );
}
