// The home page's first block (R-002). Wording approved by the owner in
// chat on 2026-12-06 (site OQ-028 in the portfolio workspace); recorded in
// CONTENT_REVIEW.md. Every statement must stay true of the workspace.

export const portfolio = {
  heading: "AI portfolio",
  text: "Seven AI engineering projects, built in public and spec-first: a retrieval agent that answers questions about my work with a citation for every claim, an eval harness that gates every deploy and publishes its results as measured, the platform they run on, and this site. Every brief, spec, design and decision is readable here, with the phase each project is really in.",
  links: [
    { href: "/projects", label: "projects", keyHint: "p" },
    { href: "/system", label: "how they fit together", keyHint: "y" },
  ],
} as const;
