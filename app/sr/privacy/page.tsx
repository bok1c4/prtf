import type { Metadata } from "next";
import PrivacyNotice, { serbianPrivacy } from "@/components/PrivacyNotice";
import { pageAlternates } from "@/data/locale";

export const metadata: Metadata = {
  title: serbianPrivacy.title, description: serbianPrivacy.lede, alternates: pageAlternates("/privacy", "sr"),
};
export default function PrivacyPage() { return <PrivacyNotice language="sr" />; }
