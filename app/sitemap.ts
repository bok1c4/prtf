import type { MetadataRoute } from "next";
import { SITE } from "@/data";
import { repositoryAddress } from "@/lib/workspace/repositories";
import { PROJECTS, siteData } from "@/lib/workspace/site-data";
import { tokos } from "@/data/tokos";
import { localizedProjects } from "@/data/projects-sr";
import { localizedPath } from "@/data/locale";
import { journal } from "@/data/journal";
import { history, projectsWithEvals } from "@/lib/workspace/evals";

/** Made once at build time: the site is exported as static files (ADR-0001). */
export const dynamic = "force-static";

/** Every page the build made (R-018). */
export function sitemapAddresses(): string[] {
  return [
    "/",
    ...["/", "/blog", "/privacy", "/resume", "/resume/systems", "/resume/backend", "/resume/full-stack", "/resume/web", "/projects", "/system",
      ...journal.map(({ slug }) => `/blog/${slug}`),
      ...localizedProjects.map(([slug]) => `/projects/${slug}`),
    ].map((path) => localizedPath("sr", path)),
    "/resume",
    // S-17: the four other CVs.
    "/resume/systems",
    "/resume/backend",
    "/resume/full-stack",
    "/resume/web",
    "/projects",
    ...PROJECTS.map((project) => `/projects/${project}`),
    "/privacy",
    "/blog",
    ...journal.map(({ slug }) => `/blog/${slug}`),
    `/projects/${tokos.slug}`,
    ...siteData().documents.map((doc) => doc.address),
    // The other repositories' pages and their files (R-018 as changed by S-2).
    ...siteData().repositories.flatMap((r) => [`/projects/${r.slug}`, ...r.files.map((f) => repositoryAddress(r.slug, f))]),
    ...projectsWithEvals().flatMap((project) => {
      const found = history(project);
      const runs = found?.state === "ok" ? found.rows.filter((row) => row.hasPage).map((row) => `/projects/${project}/evals/${row.id}`) : [];
      return [`/projects/${project}/evals`, ...runs];
    }),
  ].filter((address) => address !== "/projects/ask-boris" && !address.startsWith("/projects/ask-boris/"));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteData().manifest.built_at);
  return sitemapAddresses().map((address) => ({
    url: address === "/" ? SITE.url : `${SITE.url}${address}`,
    lastModified,
    changeFrequency: "weekly",
    priority: address === "/" ? 1 : 0.6,
  }));
}
