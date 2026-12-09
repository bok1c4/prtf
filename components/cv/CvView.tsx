import localFont from "next/font/local";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Prompt from "@/components/ui/Prompt";
import SmartLink from "@/components/ui/SmartLink";
import PrintButton from "@/components/PrintButton";
import { personal, SITE } from "@/data";
import { cvHeader, cvs, type Cv } from "@/data/cvs";

// Carlito, cut down and renamed "Resume Sans" as its licence asks
// (app/fonts/README.md). A system font differs per OS in width, so the same
// text wraps differently and the one-page fit holds on one machine only.
const cvFont = localFont({
  src: [
    { path: "../../app/fonts/ResumeSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../app/fonts/ResumeSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cv",
});

const bareUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * One of the five CVs (R-079 as amendment S-17 changes it), in the owner's
 * accepted text of 2026-12-09, one A4 page when printed. The PDF of each is
 * printed from its page by scripts/print-cvs.mjs at every build.
 */
export default function CvView({ cv }: { cv: Cv }) {
  const own = cv.slug === "ai";
  return (
    <Container width="prose" className="py-6 sm:py-8 print:max-w-none print:px-0 print:py-0">
      <div className="mb-4 space-y-3 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Prompt command={`cat ${own ? "resume" : `resume-${cv.slug}`}.txt`} />
            <p className="mt-1 text-xs text-muted">
              {own ? "The CV for AI engineer and forward deployed engineer roles." : `The ${cv.label.toLowerCase()} CV.`} One page, printable.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={`/${cv.file}`} download size="sm" data-cv-download={cv.file}>
              download pdf
            </ButtonLink>
            <PrintButton />
          </div>
        </div>
        <nav aria-label="All five CVs" className="text-[13px] text-muted" data-cv-versions>
          Five versions, each as a PDF:{" "}
          {cvs.map((v, i) => (
            <span key={v.slug}>
              {i > 0 && " · "}
              <a href={`/${v.file}`} download className="text-gb-aqua underline underline-offset-2" data-cv-pdf={v.file}>
                {v.label}
              </a>
              {v.slug !== cv.slug && (
                <>
                  {" "}
                  (<SmartLink href={v.path} className="underline underline-offset-2">page</SmartLink>)
                </>
              )}
            </span>
          ))}
        </nav>
      </div>

      <article className={`resume ${cvFont.variable} rounded-[3px] border border-line-strong bg-canvas px-5 py-6 text-ink sm:px-8 sm:py-8 print:rounded-none print:border-0 print:p-0`} data-cv={cv.slug}>
        <header>
          <h1 className="text-2xl leading-tight font-bold">{personal.name}</h1>
          <p className="mt-1 text-[15px] text-ink-2" data-headline>
            {cv.headline}
          </p>
          <p className="mt-1 text-[13.5px] text-ink-2">{cvHeader.where}</p>
          <p className="mt-1 text-[13.5px] text-ink-2">
            <a href={`mailto:${personal.email}`}>{personal.email}</a> · <a href={SITE.url}>{bareUrl(SITE.url)}</a>
            {personal.links.map((link) => (
              <span key={link.href}>
                {" "}
                · <a href={link.href}>{bareUrl(link.href)}</a>
              </span>
            ))}
          </p>
        </header>

        <section aria-labelledby="cv-summary">
          <h2 id="cv-summary">Summary</h2>
          <p className="text-[14px] leading-relaxed text-ink-2">{cv.summary}</p>
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills">Skills</h2>
          <ul className="text-[14px] leading-relaxed text-ink-2">
            {cv.skills.map(([label, text]) => (
              <li key={label}>
                <strong className="font-bold text-ink">{label}:</strong> {text}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-experience">
          <h2 id="cv-experience">Experience</h2>
          {cv.experience.map((role) => (
            <article key={role.heading} className="mt-3" data-cv-role={role.heading}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3>{role.heading}</h3>
                <p className="text-[13px] text-muted">{role.period}</p>
              </div>
              {role.meta && <p className="text-[13px] text-muted">{role.meta}</p>}
              <ul className="text-[14px] leading-relaxed text-ink-2">
                {role.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
          {cv.earlier && (
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
              <strong className="font-bold text-ink">Earlier:</strong> {cv.earlier}
            </p>
          )}
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects">Projects</h2>
          {cv.projects.map((p) => (
            <div key={p.title} className="mt-2" data-cv-project={p.title}>
              <p className="text-[14px] leading-relaxed text-ink-2">
                <strong className="font-bold text-ink">{p.title}</strong> {p.rest}
              </p>
              {p.bullets.length > 0 && (
                <ul className="text-[14px] leading-relaxed text-ink-2">
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {p.after && (
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2" data-cv-after>
                  <strong className="font-bold text-ink">{p.after.label}</strong> {p.after.text}
                </p>
              )}
            </div>
          ))}
          {cv.also && (
            <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
              <strong className="font-bold text-ink">Also on GitHub:</strong> {cv.also}
            </p>
          )}
        </section>

        <section aria-labelledby="cv-education">
          <h2 id="cv-education">Education</h2>
          <p className="text-[14px] leading-relaxed text-ink-2">{cvHeader.education}</p>
        </section>

        <section aria-labelledby="cv-languages">
          <h2 id="cv-languages">Languages</h2>
          <p className="text-[14px] leading-relaxed text-ink-2">{cvHeader.languages}</p>
        </section>
      </article>
    </Container>
  );
}
