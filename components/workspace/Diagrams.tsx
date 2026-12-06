"use client";

import { useEffect } from "react";

/**
 * Draws the Mermaid blocks of the page it is on (R-012; ADR-0005). The
 * block's text is already on the page, so a reader without scripts gets
 * the text (R-019). Drawing replaces it with the picture and keeps the
 * text under a "Diagram source" toggle; a block that cannot be drawn stays
 * as text. The library is loaded only here, from the site itself.
 */
export default function Diagrams() {
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>(".doc pre > code.language-mermaid"));
    if (blocks.length === 0) return;
    let cancelled = false;
    (async () => {
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "dark" });
      for (const [i, code] of blocks.entries()) {
        const source = code.textContent ?? "";
        const pre = code.parentElement;
        if (!pre || cancelled) continue;
        try {
          const { svg } = await mermaid.render(`diagram-${i}`, source);
          const figure = document.createElement("figure");
          figure.className = "diagram";
          figure.dataset.diagram = "drawn";
          const picture = document.createElement("div");
          picture.setAttribute("role", "img");
          picture.setAttribute("aria-label", "Diagram; its source follows");
          picture.innerHTML = svg;
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = "Diagram source";
          details.append(summary, pre.cloneNode(true));
          figure.append(picture, details);
          pre.replaceWith(figure);
        } catch {
          pre.dataset.diagram = "not-drawn";
          document.getElementById(`ddiagram-${i}`)?.remove(); // the library leaves an error drawing behind
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
