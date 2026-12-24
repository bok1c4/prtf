import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { pageMetadata } from "@/lib/seo";

const language = "sr";
export const metadata: Metadata = pageMetadata({
  title: "Blog o poslovnom softveru i AI-ju",
  description: "Praktični tekstovi o poslovnom softveru, privatnom AI-ju, naplati i infrastrukturi, sa primerima i dijagramima sistema.",
  path: "/blog",
  language,
});

export default function BlogPage() { return <BlogIndex language={language} />; }
