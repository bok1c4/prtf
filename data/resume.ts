import type { ResumeData } from "@/types";
import { tokos } from "./tokos";

const github = (repo: string) => `https://github.com/bok1c4/${repo}`;

/** The downloadable CV in public/ is printed from /resume, which renders
 *  the site data (command in README.md). One A4 page, in the order of
 *  R-079 (workspace site/SPEC.md, amendments S-2 and S-5); sources in
 *  CONTENT_REVIEW.md. */
export const resume: ResumeData = {
  url: "/Boris_Nikolic_CV.pdf",
  label: "Download CV",
  updated: "December 2026",
  summary:
    "Software engineer for systems, networking and backends: C++ and C for sockets, proxies and encryption; Go, Python and PostgreSQL for services, in production at Fairphone since 2025. I run my own hardened Linux servers, including services over Tor and I2P, take features from requirements to deployment, and build daily with AI coding agents (Claude Code, Codex), verifying every change myself.",
  // S-5: Password-Manager, HTTP-Proxy, platform and ask-boris, in that
  // order, then at most one other. A workspace project shows its phase.
  selected: [
    {
      name: "Password-Manager",
      meta: "C++20, OpenSSL, GnuPG (gpgme), PostgreSQL (libpqxx)",
      purpose:
        "Terminal password manager: each password sealed with AES-256-GCM under its own key, that key encrypted with GnuPG to every device allowed to read it, so the database holds only ciphertext; devices share one database over TLS or a Tor onion service.",
      href: github("Password-Manager"),
    },
    {
      name: "HTTP-Proxy",
      meta: "C++17, POSIX sockets, OpenSSL",
      purpose:
        "Learning project: HTTP through a chain of one to five proxy hops, one thread each, relaying with poll() and adding or removing a layer of AES-256-GCM per hop in the style of Tor's onion routing; the key exchange is not built yet.",
      href: github("HTTP-Proxy"),
    },
    { project: "platform" },
    { project: "ask-boris" },
    {
      name: tokos.name,
      meta: tokos.context,
      purpose: tokos.purpose,
      href: `/projects/${tokos.slug}`,
    },
  ],
};
