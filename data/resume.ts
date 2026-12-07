import type { ResumeData } from "@/types";
import { getProject } from "./projects";
import { tokos } from "./tokos";

const ecommerce = getProject("ecommerce-platform");
if (!ecommerce?.repo) throw new Error("data/projects.ts has no ecommerce-platform with a repository");

/** The downloadable CV in public/ is printed from /resume, which renders
 *  the site data (command in README.md). One A4 page, in the order of
 *  R-079 (workspace site/SPEC.md, amendment S-2); sources in CONTENT_REVIEW.md. */
export const resume: ResumeData = {
  url: "/Boris_Nikolic_CV.pdf",
  label: "Download CV",
  updated: "December 2026",
  summary:
    "Software engineer building AI systems, web applications and backends in Python, Go, TypeScript and PostgreSQL; in production at Fairphone since 2025, building for the web since 2022. I take features from requirements to deployment and build daily with AI coding agents (Claude Code, Codex), verifying every change myself. My portfolio is built spec-first, with every decision public.",
  workspace: ["ask-boris", "evals", "platform"],
  others: [
    {
      name: tokos.name,
      meta: tokos.context,
      purpose: tokos.purpose,
      href: `/projects/${tokos.slug}`,
    },
    {
      name: ecommerce.title,
      meta: "Go, Next.js, PostgreSQL, Redis, Stripe",
      purpose: ecommerce.problem,
      href: ecommerce.repo,
    },
  ],
};
