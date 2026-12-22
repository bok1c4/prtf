import { ImageResponse } from "next/og";
import { personal, SITE } from "@/data";
import { portfolioRole } from "@/data/site";

export const dynamic = "force-static";
export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center",
        width: "100%", height: "100%", padding: 86, background: "#110b1c", color: "#f3e9ff" }}>
        <div style={{ display: "flex", color: "#76e9ec", fontSize: 30 }}>{portfolioRole.en}</div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, margin: "16px 0 8px" }}>{personal.name}</div>
        <div style={{ display: "flex", fontSize: 36 }}>Consulting, integrations and custom software</div>
      </div>
    ),
    size,
  );
}
