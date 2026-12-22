import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageAlternates } from "@/data/locale";
import CvView from "@/components/cv/CvView";
import { cvBySlug, cvs } from "@/data/cvs";

export const dynamicParams = false;

/** S-17: the four other CVs, each a page its PDF is printed from. */
export function generateStaticParams() {
  return cvs.filter((cv) => cv.slug !== "ai").map((cv) => ({ variant: cv.slug }));
}

type Props = { params: Promise<{ variant: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cv = cvBySlug((await params).variant);
  return cv ? { title: `Resume · ${cv.label}`, alternates: pageAlternates(cv.path, "en") } : {};
}

export default async function CvVariantPage({ params }: Props) {
  const cv = cvBySlug((await params).variant);
  if (!cv || cv.slug === "ai") notFound();
  return <CvView cv={cv} />;
}
