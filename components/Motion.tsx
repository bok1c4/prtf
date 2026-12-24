"use client";

// Pointer and scroll effects. Extras only: every page reads the same without
// this file (R-019), and none of it runs for a visitor who asked for less motion.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** What arrives as the reader scrolls to it, when it starts below the first screen. */
const REVEALED = [
  ".journal-body > section",
  ".journal-topic .editorial-section-head",
  ".editorial-grid > *",
  ".journal-flow",
  ".sysd",
  ".article-next > *",
  ".journal-cta",
];
const LIT = ".editorial-card";

export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const done: (() => void)[] = [];
    const watching = "IntersectionObserver" in window;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // An article's contents mark the section being read.
    const links = new Map<string, HTMLAnchorElement>();
    for (const link of document.querySelectorAll<HTMLAnchorElement>(".article-toc a")) links.set(link.hash.slice(1), link);
    if (watching && links.size) {
      const reading = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            for (const link of links.values()) link.removeAttribute("aria-current");
            links.get(entry.target.id)?.setAttribute("aria-current", "true");
          }
        },
        { rootMargin: "-22% 0px -58% 0px" },
      );
      for (const id of links.keys()) {
        const section = document.getElementById(id);
        if (section) reading.observe(section);
      }
      done.push(() => reading.disconnect());
    }

    if (!calm && watching) {
      const seen = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            // In view, or already passed by a jump to a heading further down.
            if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
            entry.target.classList.add("in");
            seen.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      const fold = window.innerHeight * 0.92;
      for (const selector of REVEALED) {
        const row = new Map<Element | null, number>();
        for (const el of document.querySelectorAll<HTMLElement>(selector)) {
          // Already on screen, or not laid out: leave it as it is.
          if (el.classList.contains("rv") || el.offsetParent === null || el.getBoundingClientRect().top < fold) continue;
          const i = row.get(el.parentElement) ?? 0;
          row.set(el.parentElement, i + 1);
          el.style.setProperty("--rv-i", String(Math.min(i, 5)));
          el.classList.add("rv");
          seen.observe(el);
        }
      }
      done.push(() => seen.disconnect());
    }

    if (!calm && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const home = document.querySelector(".profile-links")?.closest<HTMLElement>("main");
      let frame = 0;
      const move = (e: PointerEvent) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          // Home: the light in the background leans toward the pointer.
          if (home) {
            const box = home.getBoundingClientRect();
            home.style.setProperty("--gx", `${(8 + ((e.clientX - box.left) / box.width) * 30).toFixed(1)}%`);
            home.style.setProperty("--gy", `${(10 + ((e.clientY - box.top) / box.height) * 34).toFixed(1)}%`);
          }
          const card = (e.target as Element | null)?.closest<HTMLElement>(LIT);
          if (!card) return;
          const box = card.getBoundingClientRect();
          card.style.setProperty("--sx", `${e.clientX - box.left}px`);
          card.style.setProperty("--sy", `${e.clientY - box.top}px`);
        });
      };
      document.addEventListener("pointermove", move);
      done.push(() => {
        document.removeEventListener("pointermove", move);
        cancelAnimationFrame(frame);
        home?.style.removeProperty("--gx");
        home?.style.removeProperty("--gy");
      });
    }
    return () => done.forEach((stop) => stop());
  }, [path]);
  return null;
}
