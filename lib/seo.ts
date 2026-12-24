// Proves no requirement on its own: what a page says about itself to search
// engines and to a site that shows a link's preview. A page that sets its own
// Open Graph block replaces the layout's whole block, share image included,
// so every page builds its block here.
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { localizedPath, pageAlternates, type Language } from "@/data/locale";

/** The share image (app/opengraph-image.tsx). */
export const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE.title };

type Page = {
  title: string;
  description?: string;
  /** The page's address without the language. */
  path: string;
  language: Language;
  /** False when the page exists in this language only. */
  translated?: boolean;
  /** The title a link's preview shows, when it differs from the tab's. */
  shareTitle?: string;
  article?: { published: string; modified: string; section: string };
};

export function pageMetadata({ title, description, path, language, translated = true, shareTitle = title, article }: Page): Metadata {
  const url = localizedPath(language, path);
  return {
    title,
    // Left out when there is none, so the page keeps the site's description.
    ...(description ? { description } : {}),
    alternates: translated ? pageAlternates(path, language) : { canonical: url },
    openGraph: {
      ...(article
        ? { type: "article", publishedTime: article.published, modifiedTime: article.modified, section: article.section, authors: [SITE.url] }
        : { type: "website" }),
      url,
      siteName: SITE.name,
      title: shareTitle,
      description: description ?? SITE.description,
      locale: language === "sr" ? "sr_RS" : "en_US",
      ...(translated ? { alternateLocale: language === "sr" ? "en_US" : "sr_RS" } : {}),
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description: description ?? SITE.description, images: [shareImage.url] },
  };
}
