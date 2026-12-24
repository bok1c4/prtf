// Test support, not a requirement: one page of each kind, built from the
// fixture workspace, for the browser checks that go page by page (R-025,
// R-061, R-067).

export const PAGE_KINDS: Record<string, string> = {
  home: "/",
  resume: "/resume",
  projects: "/projects",
  project: "/projects/platform",
  "project with page scores": "/projects/site",
  "tokos page": "/projects/tokos-admin-panel",
  "other repository": "/projects/cross-shop",
  "other repository's readme": "/projects/cross-shop/docs/readme",
  "project with unreadable status": "/projects/ask-boris",
  document: "/projects/ask-boris/docs/docs/markdown-cases",
  "eval history": "/projects/ask-boris/evals",
  "eval list that cannot be read": "/projects/platform/evals",
  "failed run": "/projects/ask-boris/evals/20261210T200000Z-fa11ed0",
  "run that did not finish": "/projects/ask-boris/evals/20261209T070000Z-2345678",
  "judge measurement": "/projects/evals/evals/20261209T090000Z-89abcde",
  "shared document": "/system/docs/decisions",
  privacy: "/privacy",
  "Serbian home": "/sr",
  blog: "/blog",
  article: "/blog/ai-u-svakodnevnom-radu",
  "article with system diagrams": "/sr/blog/od-koda-do-produkcije",
  "not found": "/nothing-here",
};
