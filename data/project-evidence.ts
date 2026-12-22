type Evidence = { title: string; approach: string; outcome: string };

export const projectEvidence: Readonly<Record<string, Evidence>> = {
  "doc-intake": {
    title: "Move invoice data out of PDFs",
    approach:
      "Extract a structured draft from each PDF or scan and give a human a review queue before anything is written to Odoo.",
    outcome:
      "The workflow is in development. Published runs, when available, show how the extractor performed on evaluation documents.",
  },
  "odoo-copilot": {
    title: "Get answers from your ERP safely",
    approach:
      "Use an MCP service to give the assistant a restricted set of Odoo tools. Keep queries read-only by default and request approval before writes.",
    outcome:
      "The recorded build is an early implementation for a demo Odoo instance. Production use and time savings have yet to be demonstrated.",
  },
  "Tokos admin panel": {
    title: "See new orders as they arrive",
    approach:
      "Use separate admin and worker views, with a Go service broadcasting confirmed orders to open panels over WebSockets.",
    outcome:
      "The implemented panel shows incoming confirmed orders without a manual page refresh. The public case study describes the flow.",
  },
  site: {
    title: "Make technical work easy to verify",
    approach:
      "Build a public static site from the project documents and evaluation records, so each claim can link back to its source.",
    outcome:
      "The portfolio publishes source documents, project status and available evaluation histories. Its site project also carries measured page scores.",
  },
  "ask-boris": {
    title: "Find answers across scattered documents",
    approach:
      "Retrieve passages from the portfolio's public sources, then produce an answer with citations the reader can follow.",
    outcome:
      "Published evaluations let readers inspect answers on the cases that were run and see where the assistant passed or fell short.",
  },
  evals: {
    title: "Catch changes in assistant behavior",
    approach:
      "Run versioned test cases in CI and publish outcome records that distinguish successful, failed and incomplete runs.",
    outcome:
      "The archive exposes evaluation evidence by project and run. A passing run applies to the cases in that run.",
  },
  Scout: {
    title: "Turn real code changes into evaluation tasks",
    approach:
      "Review merged pull requests as candidate tasks, using realistic changes as the starting point for a training or evaluation exercise.",
    outcome:
      "The public repository describes the tool and its role in selecting candidates. It does not publish a comparison of selection quality.",
  },
  platform: {
    title: "Run multiple services from one setup",
    approach:
      "Share deployment configuration and centralize model access, request limits and telemetry behind common contracts.",
    outcome:
      "The recorded build includes substantial first-stage infrastructure and a sample service. The status page tracks the remaining deployment work.",
  },
  "incident-agent": {
    title: "Trace a failure across services",
    approach:
      "Use injected faults so there is a known cause, then check whether an investigation can connect it to supporting logs, metrics and traces.",
    outcome:
      "This is an initialized design in the published workspace. There is no demonstrated diagnosis result yet.",
  },
  "HTTP-Proxy": {
    title: "Understand how traffic moves between relays",
    approach:
      "Build a small multi-hop proxy experiment in C++ so each relay's role can be studied directly.",
    outcome:
      "The repository documents the learning implementation. Deployment as a production privacy service has not been demonstrated.",
  },
  "micro-http-server": {
    title: "Handle several connections in one server",
    approach:
      "Use individual POSIX socket programs and compare two ways to write a multi-client server using poll and select.",
    outcome:
      "The examples demonstrate the networking primitives at exercise scale.",
  },
  "Server-Client-Communication": {
    title: "Exchange messages between two programs",
    approach:
      "Reduce the exercise to a C server and client that exchange one text line at a time over TCP.",
    outcome:
      "The repository demonstrates a turn-taking conversation and its exit condition.",
  },
  "Password-Manager": {
    title: "Manage credentials from a terminal",
    approach:
      "Use a C++ terminal interface to explore managing credentials in a local tool.",
    outcome:
      "The repository shows the local implementation. Its public documentation does not establish an independent security review.",
  },
  MindLockr: {
    title: "Keep sensitive information on your own device",
    approach:
      "Keep storage on the user's own disk and provide a desktop interface for working with the encrypted folder.",
    outcome:
      "The repository documents a local vault application. Its public documentation does not establish an independent security review.",
  },
  PGPKeyTypeDetector: {
    title: "Identify an unfamiliar key file",
    approach:
      "Use a focused Go utility to inspect the kind of key supplied to it.",
    outcome:
      "The public repository documents key classification as the tool's result.",
  },
  "E-commerce platform (university project)": {
    title: "Keep shopping usable when the catalog cache fails",
    approach:
      "Put a Go API between the browser and the external catalog, with cache fallback and a separate checkout flow.",
    outcome:
      "The university project demonstrates a catalog and checkout with a fallback design. There is no published adoption or uptime result.",
  },
  "cross-shop": {
    title: "Compare products across stores in one search",
    approach:
      "Send one query to a search API covering several marketplaces and present the returned products in one view.",
    outcome:
      "The repository demonstrates a single cross-store search flow. Coverage depends on the sources supported by the search API.",
  },
  "Rootkit: bilingual plant shop prototype with a text agent": {
    title: "Let customers find and reserve a product in their language",
    approach:
      "Keep the catalog and reservation flow in the browser and offer the same search task through a bilingual text assistant.",
    outcome:
      "The interactive prototype demonstrates search and local reservations. It uses browser-local data.",
  },
  Insightify: {
    title: "Collect website evidence for a review",
    approach:
      "Separate website retrieval and background processing from the interface that presents the AI review.",
    outcome:
      "The project demonstrates an automated first-pass review. There is no public measure of whether visitors improved their sites from its suggestions.",
  },
  "SnapSyncAi: AI image-editing SaaS": {
    title: "Make routine photo edits in a browser",
    approach:
      "Use existing image transformation services behind a browser editor with sign-in and a credit-based checkout.",
    outcome:
      "The portfolio documents implemented image transformations and the purchase flow. It does not publish customer usage data.",
  },
  "Arena (fp-arena)": {
    title: "Replay and inspect an interactive session",
    approach:
      "Use immutable game state and a seeded simulation so old states can be replayed and rewound.",
    outcome:
      "The playable university project demonstrates rewind and replay, with browser tests for deterministic behavior.",
  },
};
