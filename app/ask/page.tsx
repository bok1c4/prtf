import type { Metadata } from "next";
import SmartLink from "@/components/ui/SmartLink";
import { studioHome } from "@/data/site";

export const metadata: Metadata = {
  title: "Studio assistant",
  robots: { index: false, follow: true },
};

export default function RetiredAskPage() {
  const destination = studioHome("en") ?? "/";
  return (
    <div className="journal-shell">
      <meta httpEquiv="refresh" content={`0;url=${destination}`} />
      <h1>Studio assistant</h1>
      <SmartLink className="editorial-secondary" href={destination}>{destination === "/" ? "Back to the portfolio" : "Visit the studio site"}</SmartLink>
    </div>
  );
}
