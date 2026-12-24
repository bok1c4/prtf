import { notFound } from "next/navigation";
import CvView from "@/components/cv/CvView";
import { serbianCvBySlug, serbianCvs } from "@/data/cvs-sr";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return serbianCvs.filter(({ slug }) => slug !== "ai").map(({ slug }) => ({ variant: slug }));
}

type Props = { params: Promise<{ variant: string }> };

export async function generateMetadata({ params }: Props) {
  const variant = (await params).variant;
  const cv = serbianCvBySlug(variant);
  return cv ? pageMetadata({ title: `Biografija · ${cv.label}`, description: "CV Borisa Nikolića, osnivača studija i konsultanta za razvoj softvera. Iskustvo, projekti i pet verzija za preuzimanje u PDF-u.", path: `/resume/${variant}`, language: "sr" }) : {};
}

export default async function ResumePage({ params }: Props) {
  const cv = serbianCvBySlug((await params).variant);
  if (!cv || cv.slug === "ai") notFound();
  return <CvView cv={cv} language="sr" />;
}
