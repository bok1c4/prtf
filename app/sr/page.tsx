import type { Metadata } from "next";
import ProfileLinks from "@/components/ProfileLinks";
import { portfolioRole } from "@/data/site";

const description = "Boris Nikolić · konsultacije, integracije i softver po meri. Sajt studija, blog i CV.";

export const metadata: Metadata = {
  title: portfolioRole.sr,
  description,
  alternates: { canonical: "/sr", languages: { en: "/", "sr-Latn": "/sr", "x-default": "/" } },
  openGraph: { title: `Boris Nikolić — ${portfolioRole.sr}`, description, locale: "sr_RS", url: "/sr" },
  twitter: { title: `Boris Nikolić — ${portfolioRole.sr}`, description },
};

export default function SerbianHome() {
  return <ProfileLinks language="sr" />;
}
