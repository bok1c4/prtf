import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { pageAlternates } from "@/data/locale";

const language = "sr";
export const metadata: Metadata = {
  title: "Blog o poslovnom softveru i AI-ju",
  description: "Poslovni softver, privatni AI i beleške iz prakse.",
  alternates: pageAlternates("/blog", language),
};

export default function BlogPage() { return <BlogIndex language={language} />; }
