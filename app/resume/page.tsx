import type { Metadata } from "next";
import CvView from "@/components/cv/CvView";
import { cvBySlug } from "@/data/cvs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description: "Boris Nikolić's CV: founder and software engineering consultant. Experience, projects and five versions to download as PDF.",
  path: "/resume",
  language: "en",
});

/** Main consulting CV, with all five variants offered as PDFs. */
export default function ResumePage() {
  return <CvView cv={cvBySlug("ai")!} />;
}
