import type { Metadata } from "next";
import PrivacyNotice from "@/components/PrivacyNotice";
import { privacy } from "@/data/privacy";
import { pageAlternates } from "@/data/locale";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.lede,
  alternates: pageAlternates("/privacy", "en"),
};
export default function PrivacyPage() { return <PrivacyNotice language="en" />; }
