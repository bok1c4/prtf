"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { personal } from "@/data/personal";
import { localizedPath, type Language } from "@/data/locale";

export default function TopBar({ projectAlternates }: { projectAlternates: string[] }) {
  const path = usePathname();
  const sr = path === "/sr" || path.startsWith("/sr/");
  const language: Language = sr ? "sr" : "en";
  const current = sr ? path.slice(3) || "/" : path;
  const project = current.match(/^\/projects\/([^/]+)/)?.[1];
  const correspondingPath = project
    ? projectAlternates.includes(project) ? `/projects/${project}` : "/projects"
    : current.startsWith("/system/") ? "/system" : current;
  const translated = project || ["/", "/privacy", "/projects", "/system"].includes(correspondingPath) ||
    /^\/(blog|resume)(\/[^/]+)?$/.test(correspondingPath);
  const target = localizedPath(sr ? "en" : "sr", translated ? correspondingPath : "/");
  useEffect(() => { document.documentElement.lang = sr ? "sr-Latn" : "en"; }, [sr]);

  return (
    <header className="editorial-header print:hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-3 focus:py-1.5 focus:text-sm focus:font-bold focus:text-canvas">
        {sr ? "Pređi na sadržaj" : "Skip to content"}
      </a>
      <nav className="editorial-nav" aria-label={sr ? "Glavna navigacija" : "Primary"}>
        <Link className="editorial-brand" href={localizedPath(language, "/")}><span className="brand-handle">bok1c4</span><span className="sr-only"> · {personal.name}</span></Link>
        <ul>
          <li><Link href={localizedPath(language, "/blog")}>Blog</Link></li>
          <li><Link href={localizedPath(language, "/resume")}>CV</Link></li>
          <li><Link href={target} hrefLang={sr ? "en" : "sr-Latn"} lang={sr ? "en" : "sr-Latn"}>{sr ? "English" : "Srpski"}</Link></li>
        </ul>
      </nav>
    </header>
  );
}
