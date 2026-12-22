"use client";

import { useEffect } from "react";
import { buttonClasses } from "@/components/ui/ButtonLink";

export default function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  // The CV font is used only in print, so the browser would not fetch it
  // until the print dialog opens, and the first print would fall back to a
  // system font with different line breaks. Load it up front instead.
  useEffect(() => {
    const cv = document.querySelector<HTMLElement>(".resume");
    if (!cv || !document.fonts) return;
    const family = getComputedStyle(cv).getPropertyValue("--font-cv").trim();
    if (!family) return;
    const text = cv.textContent ?? "";
    for (const weight of [400, 700]) {
      document.fonts.load(`${weight} 1em ${family}`, text).catch(() => {});
    }
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={buttonClasses("primary", "sm")}
    >
      {label}
    </button>
  );
}
