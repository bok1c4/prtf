import { ImageResponse } from "next/og";
import ProfileMark from "@/components/ProfileMark";

/** Made once at build time: the site is exported as static files. */
export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<ProfileMark size={32} />, size);
}
