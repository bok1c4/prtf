import type { Metadata } from "next";
import BlogIndex from "@/components/BlogIndex";
import { pageMetadata } from "@/lib/seo";

const language = "en";
export const metadata: Metadata = pageMetadata({
  title: "Business Software and AI Blog",
  description: "Practical articles on business software, private AI, payments and infrastructure, with worked examples and system diagrams.",
  path: "/blog",
  language,
});

export default function BlogPage() { return <BlogIndex language={language} />; }
