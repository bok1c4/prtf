import type { Metadata } from "next";
import CvView from "@/components/cv/CvView";
import { SITE } from "@/data";
import { cvBySlug } from "@/data/cvs";

export const metadata: Metadata = {
  title: "Resume",
  description: SITE.description,
  alternates: { canonical: "/resume" },
};

/** R-079 as amendment S-17 changes it: the AI and forward deployed CV, with all five offered as PDFs. */
export default function ResumePage() {
  return <CvView cv={cvBySlug("ai")!} />;
}
