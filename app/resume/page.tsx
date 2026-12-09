import type { Metadata } from "next";
import localFont from "next/font/local";
import Container from "@/components/ui/Container";
import ButtonLink from "@/components/ui/ButtonLink";
import Prompt from "@/components/ui/Prompt";
import PrintButton from "@/components/PrintButton";
import {
  education,
  languages,
  personal,
  positioning,
  resume,
  roles,
  SITE,
  skillGroups,
} from "@/data";
import { siteData, type Project } from "@/lib/workspace/site-data";

export const metadata: Metadata = {
  title: "Resume",
  description: SITE.description,
  alternates: { canonical: "/resume" },
};

/** The print font. A system font differs per OS in width, so the same text
    wraps differently and the one-page fit holds on one machine only. */
// Carlito, cut down and renamed "Resume Sans" as its licence asks
// (app/fonts/README.md).
const cvFont = localFont({
  src: [
    { path: "../fonts/ResumeSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ResumeSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cv",
});

const bareUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** "a, b, c; working knowledge of d, e" (or "a, b; usage"), straight from the site's groups. */
function skillLine(group: (typeof skillGroups)[number]) {
  const primary = group.primary.map((item) => item.name).join(", ");
  const secondary = (group.secondary ?? []).map((item) => item.name).join(", ");
  const line = secondary ? `${primary}; working knowledge of ${secondary}` : primary;
  return group.usage ? `${line}; ${group.usage}` : line;
}

/** A site address in full, so the link works in the PDF too. */
const absolute = (href: string) => (href.startsWith("/") ? `${SITE.url}${href}` : href);

/** R-079 (S-5): the CV's projects in order; a workspace project with its
    phase from the workspace (the phase on its project page). */
function selectedProjects() {
  const { purposes, statuses } = siteData();
  return resume.selected.map((entry) => {
    if (!("project" in entry)) return { ...entry, phase: undefined, href: absolute(entry.href) };
    const p = entry.project as Project;
    return {
      name: entry.project,
      meta: statuses[p]?.phase ? `phase: ${statuses[p].phase}` : "phase could not be read",
      phase: statuses[p]?.phase ?? "",
      purpose: purposes[p] ?? "Purpose could not be read.",
      href: absolute(`/projects/${entry.project}`),
    };
  });
}

export default function ResumePage() {
  return (
    <Container width="prose" className="py-6 sm:py-8 print:max-w-none print:px-0 print:py-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <Prompt command="cat resume.txt" />
          <p className="mt-1 text-xs text-muted">
            The same content as the site, printable. Updated {resume.updated}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={resume.url} download size="sm">
            {resume.label.toLowerCase()}
          </ButtonLink>
          <PrintButton />
        </div>
      </div>

      <article className={`resume ${cvFont.variable} rounded-[3px] border border-line-strong bg-canvas px-5 py-6 text-ink sm:px-8 sm:py-8 print:rounded-none print:border-0 print:p-0`}>
        <header>
          <h1 className="text-2xl leading-tight font-bold">{personal.name}</h1>
          <p className="mt-1 text-[15px] text-ink-2" data-headline>
            {positioning.taglineLead} · {positioning.taglineFocus}
          </p>
          <p className="mt-1 text-[13.5px] text-ink-2" data-role-line>{positioning.roleLine}</p>
          <p className="mt-1 text-[13.5px] text-ink-2">{positioning.subline}</p>
          <p className="mt-1 text-[13.5px] text-ink-2">
            <a href={`mailto:${personal.email}`}>{personal.email}</a> ·{" "}
            <a href={SITE.url}>{bareUrl(SITE.url)}</a>
            {personal.links.map((link) => (
              <span key={link.href}>
                {" "}
                · <a href={link.href}>{bareUrl(link.href)}</a>
              </span>
            ))}
          </p>
        </header>

        <section aria-labelledby="resume-summary">
          <h2 id="resume-summary">Summary</h2>
          <p className="text-[14px] leading-relaxed text-ink-2">{resume.summary}</p>
        </section>

        <section aria-labelledby="resume-experience">
          <h2 id="resume-experience">Experience</h2>
          {roles.map((role) => (
            <article key={`${role.period}-${role.title}`} className="mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3>
                  {role.title} · {role.company}
                  {/* Without a summary, the place fits on the title line. */}
                  {role.meta && !role.summary && (
                    <span className="font-normal"> · {role.meta}</span>
                  )}
                </h3>
                <p className="text-[13px] text-muted">{role.period}</p>
              </div>
              {role.summary && (
                <p className="text-[13px] text-muted">
                  {[role.meta, role.summary].filter(Boolean).join(" · ")}
                </p>
              )}
              <ul className="text-[14px] leading-relaxed text-ink-2">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected projects</h2>
          <ul className="text-[14px] leading-relaxed text-ink-2">
            {selectedProjects().map((project) => (
              <li key={project.name} data-cv-project={project.name} data-phase={project.phase}>
                <strong className="font-bold text-ink">{project.name}</strong>
                <span className="text-muted"> · {project.meta}</span> · {project.purpose}{" "}
                <a href={project.href} className="underline underline-offset-2 print:no-underline">{bareUrl(project.href)}</a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resume-skills">
          <h2 id="resume-skills">Skills</h2>
          <ul className="text-[14px] leading-relaxed text-ink-2">
            {skillGroups.map((group) => (
              <li key={group.category}>
                <strong className="font-bold text-ink">{group.category}:</strong>{" "}
                {skillLine(group)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resume-education">
          <h2 id="resume-education">Education &amp; languages</h2>
          <p className="text-[14px] leading-relaxed text-ink-2">
            <strong className="font-bold text-ink">{education.degree}</strong> · {education.institution}
          </p>
          <p className="text-[14px] leading-relaxed text-ink-2">{languages.join(" · ")}</p>
        </section>
      </article>

      <div className="statusline mt-2 rounded-[3px] print:hidden" aria-hidden="true">
        <span className="seg-mode">NORMAL</span>
        <span className="seg-strong hidden sm:inline">main</span>
        <span className="min-w-0 flex-1 truncate">~/prtf/resume.txt</span>
        <span className="hidden text-muted sm:inline">text</span>
        <span className="seg-strong">utf-8</span>
      </div>
    </Container>
  );
}
