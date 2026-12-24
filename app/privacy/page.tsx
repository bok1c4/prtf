import type { Metadata } from "next";
import PrivacyNotice from "@/components/PrivacyNotice";
import { privacy } from "@/data/privacy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: privacy.title, description: privacy.lede, path: "/privacy", language: "en" });
export default function PrivacyPage() { return <PrivacyNotice language="en" />; }
