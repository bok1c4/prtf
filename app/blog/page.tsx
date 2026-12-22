import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { pageAlternates } from "@/data/locale";

const language = "en";
export const metadata: Metadata = {
  title: "Business Software and AI Blog",
  description: "Business software, private AI and notes from practice.",
  alternates: pageAlternates("/blog", language),
};

export default function BlogPage() { return <BlogIndex language={language} />; }
