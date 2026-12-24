import type { Metadata } from "next";
import CvView from "@/components/cv/CvView";
import { serbianCvBySlug } from "@/data/cvs-sr";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Biografija",
  description: "CV Borisa Nikolića, osnivača studija i konsultanta za razvoj softvera. Iskustvo, projekti i pet verzija za preuzimanje u PDF-u.",
  path: "/resume",
  language: "sr",
});

export default function ResumePage() {
  return <CvView cv={serbianCvBySlug("ai")!} language="sr" />;
}
