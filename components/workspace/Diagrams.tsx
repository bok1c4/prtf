"use client";

import { useEffect } from "react";
import { openDiagram } from "./diagram-viewer";

/**
 * Draws the Mermaid blocks of the page it is on (R-012; ADR-0005). The
 * block's text is already on the page, so a reader without scripts gets
 * the text (R-019). Drawing replaces it with the picture and keeps the
 * text under a "Diagram source" toggle; a block that cannot be drawn stays
 * as text. The library is loaded only here, from the site itself. A drawn
 * diagram is a button that opens it full-window, to zoom and drag (R-080).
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
          const picture = document.createElement("button");
          picture.type = "button";
          picture.className = "diagram-open";
          picture.setAttribute("aria-label", "Open the diagram full size, to zoom and move it; its source follows");
          picture.innerHTML = svg;
          picture.addEventListener("click", () => {
            const drawing = picture.querySelector("svg");
            if (drawing) openDiagram(drawing, picture);
          });
          const hint = document.createElement("p");
          hint.className = "diagram-hint";
          hint.textContent = "Click the diagram to open it full size, zoom and drag.";
          const details = document.createElement("details");
          const summary = document.createElement("summary");
          summary.textContent = "Diagram source";
          details.append(summary, pre.cloneNode(true));
          figure.append(picture, hint, details);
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
