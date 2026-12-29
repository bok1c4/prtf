# Project Architecture Notes

What may be said about each system on the site and where it comes from. Client work is licensed and under agreement; the owner confirmed on 2026-11-07 that the agreement allows the level of detail below, and nothing beyond it.

## Fairphone (since September 2025, B2B contract via KIBNET)

Odoo 16, Python, PostgreSQL, OWL, GitLab; the owner is responsible for the EU-side sustainability modules (FairMaterials and GHG, both in production) and works the full cycle (requirements with stakeholders, GitLab merge-request review, deployment to production on Odoo.sh / Dooba). The details added on 2026-11-07 for the resume (tungsten, 1 µg rounding, the collectors, the job mechanics, the reporting stack, and the dashboard load time) are the owner's own resume text.

- **FairMaterials**: critical-material traceability, written from scratch (an earlier prototype was not used), in production since August 2026. Reads received purchase lines, converts units to grams of each focus material (gold, cobalt, tin, and tungsten) through time-versioned product recipes, and splits quantities across fair-sourcing programs (for example Fairtrade, recycled) with an allocation engine using largest-remainder rounding at 1 µg. Posts to a signed per-program material ledger. Dashboard load cut from 2.8 s to 0.55 s. Depends only on purchase, stock, product, and uom; no accounting.
- **GHG (carbon accounting)**: backport of Odoo's ESG module from v19 to v16. Emissions across GHG Protocol scopes 1–3 from purchase, supply, and accounting data. A finance activity mapping assigns each account an activity type, an amount basis (balance, debit, or credit), and a sign rule; spend is converted with the period's currency rates and multiplied by the matching emission factor. Finance and supply collectors turn journal items and received purchase lines into kgCO₂e with rule-matched emission factors.
- **Background jobs (both modules)**: resumable, chunked rebuilds under PostgreSQL advisory locks; an atomic `UPDATE … RETURNING` job claim; idempotent replays; new rows are swapped in one step, so a failed run never leaves a period empty.
- **Reporting (both modules)**: OWL dashboards on JSON routes, backed by materialized SQL views refreshed in dependency order.
- **Data volume (both modules together)**: roughly 12–15 million accounting, purchasing and stock records, including 5+ million posted journal lines for 2025. The owner confirmed on 2026-12-22 that the agreement allows publishing these figures. The modules run monthly, quarterly or yearly (the owner's LinkedIn text, 2026-12-28).
- **CDC (prototype, not in production)**: change data capture API for external systems such as data warehouses. Cursor-based batches; client acknowledgements enforced in order so no records are skipped. Pull-based today; server push over WebSockets is planned, not built, so the site does not mention it.

Never on the site: the customer-facing web shop on top of Odoo (another team's project), client data, figures, or code, and links to the private client repositories.

## E-commerce store with crypto payments (self-hosted repository, no public link)

From the owner: written in Rust, takes cryptocurrency payments, deployed to the owner's own server through a CI/CD pipeline on self-hosted Forgejo. The stack, the gateway, and the payment flow are not yet recorded; add them here before they go on the site.

## SnapSyncAi (private repository, no public link)

From the owner: an AI image-editing SaaS on Next.js 14 and TypeScript. Photo restore, generative fill, object removal and recolor by text prompt, and background removal through Cloudinary's AI transformations; Clerk auth with webhooks syncing users to MongoDB; Stripe-paid credit packages.

## E-commerce platform (university project, public repository: toy_store)

From the owner: the Go backend is an API gateway in front of the external product API, so the browser never calls that API directly, and caching, error fallbacks, and auth sit in one place. From the CV: Go (Gin) backend with dual-token JWT auth and revocable refresh tokens, two-step Stripe PaymentIntent checkout, order line-item snapshots, admin dashboard, cache-aside Redis catalog that degrades gracefully, Nginx and Docker Compose. From the README: the product catalog comes from an external API and is cached in Redis (5-minute TTL); when Redis is down the request continues without caching; Next.js 14 App Router frontend; PostgreSQL 16 with golang-migrate; Nginx rate limiting; health-checked Docker Compose startup order.

## Systems & networking in C/C++ (public repositories: HTTP-Proxy, micro-http-server, Password-Manager; not on the site since 2026-11-07)

From the CV: a multi-client HTTP server built from POSIX sockets up, a multi-hop HTTP forward proxy with layered encryption (in progress), and a terminal password manager with per-secret hybrid encryption (AES-256-GCM, GPG). From the READMEs: the proxy has single-hop forwarding and multi-hop chain routing working, with AES and RSA layered encryption between hops in progress; the password manager stores secrets in PostgreSQL, each under a fresh AES-256 key that is GPG-encrypted to the user's key fingerprint (C++20, CMake, Docker Compose for the database).

## Insightify (2024; public repository: website-scraper, app repository private)

From the owner: a website analysis tool; a Go scraper collects site content and an LLM produces the analysis. From the code: the Go service (`bok1c4/website-scraper`) uses the chi router, chromedp, Redis, and WebSockets, with an OpenAI client in `internal/analyze/openai/`; the model is GPT-4o, called directly at first and later through the Assistants API (owner's statement, 2026-11-07); the app (`bok1c4/Insightify`, private) is Next.js 14 with the `openai` SDK. The README describes the analysis as covering design, content, and user experience.

## RPG campaign manager (university project, public repository: rpg-campaign-manager; not on the site since 2026-11-07)

Final project for the Internet Software Architecture course: Java 21, Spring Boot 3 REST API with JWT access and refresh tokens and role-based authorization, Spring Data JPA over PostgreSQL, a React single-page frontend, Docker Compose, a Postman collection for the API. Game masters run campaigns, sessions, and item catalogs; players manage characters and inventories.

## Home lab

Forgejo git forge on a self-hosted server, hardened Linux servers, Prometheus and Grafana monitoring; free-time projects on top: IRC chats hosted over Tor onion services and I2P garlic routing, and Rust implementations for systems work. Everything else the owner runs privately stays off the site.

## Knowledge notes (local folder, not public; on the blog since 2026-12-29)

The owner's notes on the projects, the studio and client calls: Markdown files in one local folder, opened with Obsidian. One note per project with the same properties (category, type, status, repository visibility, technologies) and the list of files it was written from; a larger project has a section of notes (what it looks like, architecture, what was taken away). Notes for topics and tools list where each appears, made by a script from the links. A lesson has five fields: what happened, what was learned, topic, source, and whether it may be public. A rules file in the folder holds for the owner and for the AI assistant that reads the files and proposes changes: no passwords or keys, call notes are never changed, internal notes stay out of public content without the owner's yes, nothing is written into the repositories. Git keeps the history on one computer with a commit every hour; Syncthing moves the files between the owner's devices; there is no remote. Call notes are written only by the call tool (public repository `second-brain`). The work history in the notes is copied from the CV in this repository and the studio's notes from the studio site's repository, each named as the source. The assistant has short commands: one prepares a client call on one page with the note beside each claim; one, after a call, reads the call note and proposes an update to the client's note, which stays short and ends with a next step, and writes it only after the owner confirms. One note collects blog ideas from the lesson notes, each linked to its lessons, and none is published without the owner's review. The site describes the method and says nothing of the notes' contents; since 2026-12-29 the article's diagram is marked as a drawing of this system.

## Call note-taker (public repository `second-brain`; on the blog since 2026-12-29)

A panel on the owner's own Linux machine for Google Meet calls. A visible bot (Vexa, run locally in Docker) joins the call under the name "Beležnik"; Whisper `large-v3` on the machine's graphics card (RTX 4060, 8 GB) turns the sound into a live transcript; a button sends part of the transcript, the notes folder and the client's brief to Claude and shows the answer, which starts with the client's quotes and marks anything from elsewhere as PROVERITI. After the call the recording is processed once more into the final transcript, with a second copy of the model stored in 8 bits because full precision does not fit in the card's memory beside the live unit; the summary, the architecture proposal and the follow-up email are written from it. Sound stays on the machine and the recording is deleted after 30 days; text goes to the model only on a button. One call at a time, one user, no sign-in, reachable only from the machine and the owner's private network. What was measured and what was not is in that repository's `docs/spikes.md`; the site states no number beyond it.
