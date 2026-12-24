import type { Metadata } from "next";
import PrivacyNotice, { serbianPrivacy } from "@/components/PrivacyNotice";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: serbianPrivacy.title, description: serbianPrivacy.lede, path: "/privacy", language: "sr" });
export default function PrivacyPage() { return <PrivacyNotice language="sr" />; }
