import type { Project } from "@/types";

/** In CV order, then site-only projects (`siteOnly`, left off `/resume`).
 *  Problem statements come from each repository's README, the owner's
 *  description, or the project's brief; highlights are the CV's or the brief's. */
export const projects: Project[] = [
  {
    slug: "rust-store",
    title: "E-commerce store with crypto payments",
    problem:
      "An online store written in Rust that takes cryptocurrency payments, deployed and run on my own server.",
    stack: ["Rust", "Forgejo", "CI/CD"],
    highlights: [
      "Deployed to my own server through a CI/CD pipeline on self-hosted Forgejo.",
    ],
    note: "Self-hosted on Forgejo",
  },
  {
    slug: "snapsyncai",
    title: "SnapSyncAi: AI image-editing SaaS",
    problem:
      "An image-editing SaaS: sign in, buy credits, and edit photos with AI transformations.",
    stack: ["Next.js 14", "TypeScript", "MongoDB", "Cloudinary AI", "Clerk", "Stripe"],
    highlights: [
      "Photo restore, generative fill, object removal and recolor by text prompt, and background removal through Cloudinary's AI transformations; Clerk auth with webhooks syncing users to MongoDB; Stripe-paid credit packages.",
    ],
  },
  {
    slug: "ecommerce-platform",
    title: "E-commerce platform (university project)",
    problem:
      "A complete shop with real authentication, real payments, and an external product catalog that has to stay fast and keep working when the cache is down.",
    stack: ["Go", "Gin", "Next.js", "PostgreSQL", "Redis", "Stripe", "Nginx", "Docker Compose"],
    highlights: [
      "Go (Gin) API gateway in front of an external product API: the browser never calls it directly; caching, error fallbacks, and dual-token JWT auth with revocable refresh tokens sit in one place.",
      "Two-step Stripe PaymentIntent checkout, order line-item snapshots, and an admin dashboard.",
      "Cache-aside Redis catalog that degrades gracefully; Nginx reverse proxy with rate limiting; Docker Compose.",
    ],
    repo: "https://github.com/bok1c4/toy_store",
  },
  {
    slug: "insightify",
    title: "Insightify: website analysis tool",
    problem:
      "Submit a website URL and get an analysis of its design, content, and user experience.",
    stack: ["Go", "chi", "chromedp", "OpenAI API", "OpenAI GPT-4o", "Redis", "WebSockets", "Next.js"],
    highlights: [
      "Go (chi) service scrapes a submitted site with chromedp and passes the content to OpenAI's GPT-4o (first direct API calls, later the Assistants API) for an analysis of design, content, and UX; Next.js frontend.",
    ],
    repo: "https://github.com/bok1c4/website-scraper",
  },
  {
    slug: "arena",
    title: "Arena: browser game on a custom-built ECS engine",
    problem:
      "A top-down arena shooter in one HTML file, on a small entity-component-system engine written in functional-style JavaScript with no libraries.",
    stack: ["JavaScript", "HTML", "CSS", "Canvas 2D"],
    highlights: [
      "The whole game state is one immutable value and every system is a pure function; each frame produces a new world, so time rewind is a list of past worlds.",
      "Randomness comes from a seed stored in the world, so the same seed replays the same game; an autopilot produces the same command object as the keyboard.",
      "73 browser tests cover the pure logic, including determinism and rewind-then-replay.",
    ],
    repo: "https://github.com/bok1c4/fp-arena",
    demo: "https://bok1c4.github.io/fp-arena/",
    siteOnly: true,
  },
  {
    slug: "rootkit",
    title: "Rootkit: bilingual plant shop prototype with a text agent",
    problem:
      "A high-fidelity UI prototype of an online plant shop for people who sit at a computer: every plant is presented like a hardware component, and a text agent called sudo finds and reserves it in Serbian or English.",
    stack: ["React 19", "TypeScript", "React Router", "Vite", "Vitest"],
    highlights: [
      "Runs entirely in the browser with no server: the plants are local data in two languages, and accounts, reservations and ratings live in localStorage; the catalogue searches by seven criteria, alone or combined, and keeps the search in the address.",
      "The agent works in two steps: a recognizer turns a message into an intent (keyword rules by default, optionally Ollama with a fallback to the rules), and a pure function decides what sudo says next.",
      "Custom CSS and SVG plant drawings with no UI library; text contrast of at least 4.5:1 and full keyboard use; 220 tests cover the pure logic.",
    ],
    repo: "https://github.com/bok1c4/rootkit",
    demo: "https://bok1c4.github.io/rootkit/",
    siteOnly: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
