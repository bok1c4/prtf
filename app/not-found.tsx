"use client";

import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import ProjectHint from "@/components/workspace/ProjectHint";
import { localizedPath } from "@/data/locale";

export default function NotFound() {
  const sr = /^\/sr(?:\/|$)/.test(usePathname());
  const language = sr ? "sr" : "en";
  return (
    <Container className="py-16 sm:py-24">
      <div className="pane max-w-[60ch]" lang={sr ? "sr-Latn" : "en"}>
        <span className="pane-title" aria-hidden="true">404</span>
        <h1 className="mt-4 text-xl font-bold text-accent">{sr ? "Stranica nije pronađena." : "This page does not exist."}</h1>
        <p className="mt-2 text-[14px] text-ink-2">{sr ? "Adresa je možda promenjena ili pogrešno uneta." : "The link may be old or mistyped."}</p>
        {!sr && <ProjectHint />}
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href={localizedPath(language, "/")} variant="primary" keyHint="h">
            {sr ? "Početna" : "Home"}
          </ButtonLink>
          <ButtonLink href={localizedPath(language, "/projects")} keyHint="p">
            {sr ? "Projekti" : "Projects"}
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}
