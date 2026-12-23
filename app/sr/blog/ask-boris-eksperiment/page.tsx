import type { Metadata } from "next";
import Forward from "@/components/Forward";
import { retiredArticle } from "@/data/journal";
import { localizedPath } from "@/data/locale";

const article = localizedPath("sr", `/blog/${retiredArticle}`);

export const metadata: Metadata = { title: "Koliko daleko može besplatan AI?", alternates: { canonical: article }, robots: { index: false, follow: true } };

/** The article's address until 2026-12-23. */
export default function OldFreeAiArticle() {
  return <Forward to={article} title="Koliko daleko može besplatan AI?" label="Otvori članak" />;
}
