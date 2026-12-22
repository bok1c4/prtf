"use client";

import { usePathname } from "next/navigation";
import { localizedPath } from "@/data/locale";
import Container from "@/components/ui/Container";
import SmartLink from "@/components/ui/SmartLink";
import { personal, SITE } from "@/data";

export default function Footer() {
  const sr = /^\/sr(?:\/|$)/.test(usePathname());
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line print:hidden">
      <Container
        width="full"
        className="flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© {year} {personal.name}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {personal.links.map((link) => (
            <li key={link.href}>
              <SmartLink href={link.href} external className="link-inline">
                {link.label.toLowerCase()}
              </SmartLink>
            </li>
          ))}
          <li>
            <a href={`mailto:${personal.email}`} className="link-inline">
              {sr ? "mejl" : "email"}
            </a>
          </li>
          <li>
            <SmartLink href={SITE.repo} external className="link-inline">
              {sr ? "izvorni kod" : "source"}
            </SmartLink>
          </li>
          <li>
            <SmartLink href={localizedPath(sr ? "sr" : "en", "/projects")} className="link-inline">
              {sr ? "projekti" : "projects"}
            </SmartLink>
          </li>
          <li>
            <SmartLink href={localizedPath(sr ? "sr" : "en", "/system")} className="link-inline">
              {sr ? "arhitektura" : "architecture"}
            </SmartLink>
          </li>
          <li>
            <SmartLink href={localizedPath(sr ? "sr" : "en", "/privacy")} className="link-inline">
              {sr ? "privatnost" : "privacy"}
            </SmartLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
