import type { Metadata } from "next";
import ProfileLinks from "@/components/ProfileLinks";
import { portfolioRole } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const description = "Boris Nikolić · konsultacije, integracije i softver po meri. Blog i CV.";

export const metadata: Metadata = pageMetadata({
  title: portfolioRole.sr, description, path: "/", language: "sr", shareTitle: `Boris Nikolić — ${portfolioRole.sr}`,
});

export default function SerbianHome() {
  return <ProfileLinks language="sr" />;
}
