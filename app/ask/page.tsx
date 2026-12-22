import type { Metadata } from "next";
import Forward from "@/components/Forward";
import { studioHome } from "@/data/site";

export const metadata: Metadata = {
  title: "Studio assistant",
  robots: { index: false, follow: true },
};

export default function RetiredAskPage() {
  const destination = studioHome("en") ?? "/";
  return <Forward to={destination} title="Studio assistant" label={destination === "/" ? "Back to the portfolio" : "Visit the studio site"} />;
}
