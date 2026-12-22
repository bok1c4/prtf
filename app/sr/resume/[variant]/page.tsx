import { notFound } from "next/navigation";
import CvView from "@/components/cv/CvView";
import { serbianCvBySlug, serbianCvs } from "@/data/cvs-sr";
import { pageAlternates } from "@/data/locale";

export const dynamicParams = false;
export function generateStaticParams() {
  return serbianCvs.filter(({ slug }) => slug !== "ai").map(({ slug }) => ({ variant: slug }));
}

type Props = { params: Promise<{ variant: string }> };

export async function generateMetadata({ params }: Props) {
  const variant = (await params).variant;
  const cv = serbianCvBySlug(variant);
  return cv ? { title: `Biografija · ${cv.label}`, alternates: pageAlternates(`/resume/${variant}`, "sr") } : {};
}

export default async function ResumePage({ params }: Props) {
  const cv = serbianCvBySlug((await params).variant);
  if (!cv || cv.slug === "ai") notFound();
  return <CvView cv={cv} language="sr" />;
}
