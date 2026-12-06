import type { MetadataRoute } from "next";
import { SITE } from "@/data";

/** Made once at build time: the site is exported as static files (ADR-0001). */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
