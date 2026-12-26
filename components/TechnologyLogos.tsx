import type { CSSProperties } from "react";
import type { Language } from "@/data/locale";
import styles from "./TechnologyLogos.module.css";

const names = {
  astro: "Astro", react: "React", nextdotjs: "Next.js", expo: "Expo", typescript: "TypeScript",
  python: "Python", go: "Go", odoo: "Odoo", sap: "SAP", postgresql: "PostgreSQL", sqlite: "SQLite",
  git: "Git", docker: "Docker", kubernetes: "Kubernetes", linux: "Linux", n8n: "n8n",
  ollama: "Ollama", nvidia: "NVIDIA", stripe: "Stripe",
  torproject: "Tor", grapheneos: "GrapheneOS", monero: "Monero", owasp: "OWASP",
  figma: "Figma", davinciresolve: "DaVinci Resolve", simplex: "SimpleX", xmpp: "XMPP",
} as const;

type Technology = keyof typeof names;

export const portfolioTechnologies: Technology[] = [
  "odoo", "python", "typescript", "react", "nextdotjs", "postgresql", "n8n", "docker", "git", "kubernetes", "linux",
];

export const articleTechnologies: Partial<Record<string, Technology[]>> = {
  "web-ili-mobilna-aplikacija": ["astro", "react", "nextdotjs", "postgresql", "expo", "sqlite"],
  "erp-banka-distributeri-logistika": ["sap", "odoo"],
  "privatni-ai": ["ollama", "nvidia"],
  "online-naplata": ["stripe"],
  "digitalna-privatnost": ["grapheneos", "torproject", "simplex", "xmpp", "monero"],
  "vpn-provera-prekida": ["linux", "torproject"],
  "prenos-podataka-bez-rupa": ["postgresql", "python", "odoo"],
  "monolit-ili-mikroservisi": ["postgresql"],
  "od-koda-do-produkcije": ["docker", "linux", "postgresql"],
  "nadzor-i-oporavak-servisa": ["linux", "docker", "postgresql"],
  "kako-prepoznati-napad": ["owasp", "linux"],
  "provera-pre-produkcije": ["owasp", "postgresql"],
  "od-brenda-do-objave": ["figma", "davinciresolve"],
  "n8n-ai-workflow": ["n8n", "go", "python"],
  "github-pr-analiza": ["python", "sqlite", "docker"],
};

export default function TechnologyLogos({ language, ids, marquee = false }: {
  language: Language;
  ids: readonly Technology[];
  marquee?: boolean;
}) {
  const sr = language === "sr";
  const label = sr ? "Tehnologije" : "Technologies";

  function logo(id: Technology) {
    return (
      <li key={id} className={styles.item}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          <use href={`/technology-logos.svg#si-${id}`} />
        </svg>
        <span>{names[id]}</span>
      </li>
    );
  }

  if (!marquee) {
    return <ul className={styles.chips} aria-label={label}>{ids.map(logo)}</ul>;
  }

  return (
    <section className={styles.marquee} aria-label={label}>
      <div className={styles.viewport}>
        <div className={styles.track} style={{ "--duration": `${ids.length * 3.6}s` } as CSSProperties}>
          <ul className={styles.row}>{ids.map(logo)}</ul>
          <ul className={styles.row} aria-hidden="true">{ids.map(logo)}</ul>
        </div>
      </div>
    </section>
  );
}
