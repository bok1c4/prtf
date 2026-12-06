import type { MetadataRoute } from "next";
import { SITE } from "@/data";

/** Made once at build time: the site is exported as static files (ADR-0001). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE.url, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE.url}/resume`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
