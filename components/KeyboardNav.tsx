"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { localizedPath } from "@/data/locale";
import { resume } from "@/data";

const chords: Record<string, { target: string; label: string }> = {
  h: { target: "/", label: "home" },
  w: { target: "/projects", label: "projects" },
  e: { target: "/resume#cv-experience", label: "experience" },
  c: { target: "/#contact", label: "contact" },
  p: { target: "/projects", label: "all projects and their documents" },
  r: { target: "/resume", label: "resume" },
  b: { target: "/blog", label: "blog" },
  d: { target: resume.url, label: resume.label.toLowerCase() },
};

const serbianLabels: Record<string, string> = {
  h: "početna", w: "projekti", e: "iskustvo", c: "kontakt", p: "svi projekti",
  r: "biografija", b: "blog", d: "preuzmi CV",
};

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    el.isContentEditable
  );
}

/** Triggers a file download the way a click on an <a download> would. */
function downloadFile(href: string) {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = "";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

/** Page shortcuts and their help dialog. Ignored while typing. */
export default function KeyboardNav() {
  const router = useRouter();
  const sr = /^\/sr(?:\/|$)/.test(usePathname());
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pending = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isTyping(event.target)) return;
      const dialog = dialogRef.current;
      if (!dialog?.open && document.querySelector("dialog[open]:modal")) return;

      if (event.key === "Escape" && dialog?.open) {
        dialog.close();
        return;
      }
      if (event.key === "?") {
        event.preventDefault();
        if (dialog?.open) dialog.close();
        else dialog?.showModal();
        return;
      }
      if (pending.current !== null) {
        window.clearTimeout(pending.current);
        pending.current = null;
        const chord = chords[event.key];
        if (chord) {
          event.preventDefault();
          const locale = sr ? "sr" : "en";
          const home = localizedPath(locale, "/");
          const target = chord.target === "/#contact" ? `${home}#contact` : localizedPath(locale, chord.target);
          if (chord.target === resume.url) {
            downloadFile(sr ? resume.url.replace(/\.pdf$/, "_SR.pdf") : resume.url);
          } else if (target === `${home}#contact` && window.location.pathname === home) {
            const contact = document.getElementById("contact");
            contact?.scrollIntoView({ block: "start", behavior: "instant" });
            contact?.focus({ preventScroll: true });
          } else if (target === home && window.location.pathname === home) {
            window.scrollTo({ top: 0, behavior: "instant" });
          } else {
            router.push(target);
          }
        }
        return;
      }
      if (event.key === "g") {
        pending.current = window.setTimeout(() => {
          pending.current = null;
        }, 900);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, sr]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="help-title"
      className="m-auto w-[min(92vw,34rem)] rounded-sm border border-line-strong bg-canvas p-0 text-ink backdrop:bg-black/60"
    >
      <div className="p-5 text-sm">
        <h2 id="help-title" className="font-bold text-gb-yellow">
          {sr ? "Tastatura" : "Keyboard"}
        </h2>
        <dl className="mt-3 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-1.5">
          {Object.entries(chords).map(([key, chord]) => (
            <div key={key} className="contents">
              <dt className="text-gb-green">g {key}</dt>
              <dd className="text-ink-2">{sr ? serbianLabels[key] : chord.label}</dd>
            </div>
          ))}
          <dt className="text-gb-green">?</dt>
          <dd className="text-ink-2">{sr ? "prikaži ili sakrij pomoć" : "toggle this help"}</dd>
          <dt className="text-gb-green">Esc</dt>
          <dd className="text-ink-2">{sr ? "zatvori" : "close"}</dd>
        </dl>
        <p className="mt-4 text-xs text-muted">
          {sr ? "Prečice su isključene dok kucate u polju." : "Shortcuts are ignored while typing in a field."}
        </p>
        <form method="dialog" className="mt-4">
          <button
            type="submit"
            className="rounded-sm border border-line-strong px-3 py-1 text-sm text-ink hover:border-accent hover:text-accent"
          >
            {sr ? "Zatvori" : "close"}
          </button>
        </form>
      </div>
    </dialog>
  );
}
