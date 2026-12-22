import type { Metadata } from "next";
import CvView from "@/components/cv/CvView";
import { serbianCvBySlug } from "@/data/cvs-sr";
import { pageAlternates } from "@/data/locale";

export const metadata: Metadata = { title: "Biografija", alternates: pageAlternates("/resume", "sr") };

export default function ResumePage() {
  return <CvView cv={serbianCvBySlug("ai")!} language="sr" />;
}
