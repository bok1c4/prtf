import type { Metadata } from "next";
import Forward from "@/components/Forward";
import { retiredArticle } from "@/data/journal";
import { localizedPath } from "@/data/locale";

const article = localizedPath("en", `/blog/${retiredArticle}`);

export const metadata: Metadata = { title: "How far can free AI go?", alternates: { canonical: article }, robots: { index: false, follow: true } };

/** The article's address until 2026-12-23. */
export default function OldFreeAiArticle() {
  return <Forward to={article} title="How far can free AI go?" label="Read the article" />;
}
