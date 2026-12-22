import type { Metadata } from "next";
import ProfileLinks from "@/components/ProfileLinks";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", "sr-Latn": "/sr", "x-default": "/" } },
};

export default function Home() {
  return <ProfileLinks language="en" />;
}
