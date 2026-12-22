import type { Metadata } from "next";
import { pageAlternates } from "@/data/locale";
import CvView from "@/components/cv/CvView";
import { SITE } from "@/data";
import { cvBySlug } from "@/data/cvs";

export const metadata: Metadata = {
  title: "Resume",
  description: SITE.description,
  alternates: pageAlternates("/resume", "en"),
};

/** Main consulting CV, with all five variants offered as PDFs. */
export default function ResumePage() {
  return <CvView cv={cvBySlug("ai")!} />;
}
