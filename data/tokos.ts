// The Tokos admin panel page (R-073 as amended by S-3). The text and the
// diagram are the owner's, approved on 2026-12-07; their origin is in
// CONTENT_REVIEW.md. Change them only with the owner's approval. Never add
// a client, partner, person or account name, a repository link, code,
// data, a schema, an address or a key.

export const tokos = {
  slug: "tokos-admin-panel",
  name: "Tokos admin panel",
  context: "Freelance, 2024",
  purpose: "An online shop's back office, with real-time order notifications.",
  what: `An online shop's back office. The shop's staff manage the catalogue and handle orders in a web admin panel. When a customer's order is confirmed, it appears on every open panel within moments, with no refresh. I built the admin panel (Next.js and TypeScript) and the notification service (Go).`,
  architecture: `\`\`\`mermaid
flowchart LR
    shop["Shop<br/>(customer orders)"]
    ws["Notification service<br/>Go, WebSockets"]
    panel["Admin and worker panels<br/>Next.js, TypeScript"]
    db[("PostgreSQL")]
    files[("Image storage<br/>Firebase")]

    shop -->|"order confirmed: event over WebSocket"| ws
    ws -->|"looks up the order"| db
    ws -->|"broadcasts new order"| panel
    panel -->|"Prisma"| db
    panel -->|"product images"| files
\`\`\``,
  how: `- **Admin panel, Next.js 14 with the App Router and TypeScript:**
  - Data changes go through server actions and Prisma to PostgreSQL.
  - The browser side uses React Query, forms use react-hook-form with Zod validation, and the interface uses Tailwind with Radix-based components.
- **Two roles:**
  - The head admin manages products, categories and subcategories, ingredients, users, orders and order history.
  - Workers see incoming orders, accept them, and see their own history.
- **Sign-in:** NextAuth with email and password (bcrypt hashes). New accounts confirm their email address through a link before they can sign in.
- **Product images:** compressed in the browser before upload, and stored in Firebase Storage.
- **Notification service:** a small Go service.
  - A panel opens a WebSocket connection to it and stays registered.
  - When the shop reports a confirmed order, the service reads that order from the same PostgreSQL database and broadcasts it to every connected panel. It sends product changes the same way.
  - In the panel, a new-order event refreshes the order list and shows an alert. If the connection drops, the panel reconnects.`,
  decisions: `- **A separate Go service for real-time updates.** It keeps long-lived connections out of the Next.js app, which runs as request and response. Go handles many open connections cheaply, with one goroutine per connection and a single broadcast loop.
- **An event names the order, rather than carrying it.** The service looks the order up in the database itself, so a panel only ever shows an order that exists and is confirmed.
- **The panels refresh rather than patch.** On an event, a panel reloads its order list instead of merging the message in, so what it shows always matches the database.
- **Separate admin and worker panels,** so each role sees only what it needs.`,
} as const;
