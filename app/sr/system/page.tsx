import type { Metadata } from "next";
import Forward from "@/components/Forward";
import { systemArticle } from "@/data/journal";
import { localizedPath } from "@/data/locale";

const article = localizedPath("sr", `/blog/${systemArticle}`);

export const metadata: Metadata = { title: "Kako moji projekti rade zajedno", alternates: { canonical: article }, robots: { index: false, follow: true } };

/** R-015 (S-21, proposed): the old address of the system page leads to the article that explains it. */
export default function SystemPage() {
  return <Forward to={article} title="Kako moji projekti rade zajedno" label="Pročitajte članak" />;
}
