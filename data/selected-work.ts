export const selectedWork = [
  {
    slug: "tokos-admin-panel",
    name: "Tokos admin panel",
    lead: "New orders reach the people preparing them as soon as the shop confirms them.",
    problem:
      "Shop staff needed a shared view of incoming orders without repeatedly refreshing the admin panel.",
    contribution:
      "I built the back-office screens and the notification service. Admins manage the catalog, while workers get the incoming order queue.",
    decision:
      "The shop sends an order reference. The notification service reads the confirmed order from the database before the panels update, so every open panel refreshes from the same source.",
    stack:
      "Next.js and TypeScript for the admin panel, Go and WebSockets for notifications, PostgreSQL for orders.",
    result: "Confirmed orders appear on open panels without a manual refresh.",
  },
  {
    slug: "doc-intake",
    name: "Doc Intake",
    lead: "Turn an invoice PDF into a draft someone can check before it enters the ERP.",
    problem:
      "Invoices and scans reach staff in different formats. Copying the fields by hand takes time and gives little visibility into mistakes.",
    contribution:
      "The project defines the extraction, the operator’s review and the handoff to a draft Odoo record as separate steps.",
    decision:
      "A model proposes field values. The review step keeps the source document visible so a person can correct the draft before it is accepted.",
    stack:
      "Document images and structured extraction, a review interface, and Odoo for draft records.",
    result:
      "The public project tracks extraction work, the review queue and the Odoo handoff separately.",
  },
  {
    slug: "platform",
    name: "Shared deployment platform",
    lead: "Give small applications one place to deploy, set usage limits and inspect failures.",
    problem:
      "When each demo has its own way to deploy and track usage, basic operational work repeats across projects.",
    contribution:
      "I put together the shared deployment path, model gateway, count store and telemetry contracts.",
    decision:
      "Request limits sit at a shared boundary, so a visitor moving between demos uses the same allowance. A sample service exercises deployment separately from model behavior.",
    stack:
      "Railway, Cloudflare Workers and D1, Neon PostgreSQL and OpenTelemetry.",
    result:
      "The published status documents a deployed sample service and which parts remain in development.",
  },
] as const;
