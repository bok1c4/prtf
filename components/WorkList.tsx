import SmartLink from "@/components/ui/SmartLink";
import { work, type WorkEntry } from "@/data/work";
import { siteData } from "@/lib/workspace/site-data";

type Card = { key: string; name: string; purpose: string; meta?: string; page?: string; repo?: string; demo?: string };

function cardOf(entry: WorkEntry): Card {
  if (entry.kind === "workspace") {
    const { purposes, statuses } = siteData();
    const p = entry.project as keyof typeof purposes;
    return {
      key: entry.project,
      name: entry.project,
      purpose: purposes[p] ?? "Purpose could not be read.",
      meta: statuses[p]?.phase ? `phase: ${statuses[p].phase}` : undefined,
      page: `/projects/${entry.project}`,
    };
  }
  return { key: entry.name, name: entry.name, purpose: entry.purpose, meta: entry.period, page: entry.page, repo: entry.repo, demo: entry.demo };
}

/**
 * Every project, once, under its category (S-4). A card holds the name,
 * one sentence, the phase or period, and links (R-078 rule 2).
 */
export default function WorkList({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="space-y-8" data-work>
      {work.map((category) => (
        <section key={category.id} aria-labelledby={`cat-${category.id}`} data-category={category.id}>
          <H id={`cat-${category.id}`} className="text-[15px] font-bold text-gb-aqua">
            {category.title}
          </H>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {category.entries.map((entry) => {
              const c = cardOf(entry);
              return (
                <li key={c.key} className="py-3" data-card={c.key}>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {c.page ? (
                      <SmartLink href={c.page} className="font-bold text-ink underline underline-offset-2">{c.name}</SmartLink>
                    ) : (
                      <span className="font-bold text-ink">{c.name}</span>
                    )}
                    {c.meta && <span className="text-[13px] text-muted">{c.meta}</span>}
                    {c.repo && (
                      <SmartLink href={c.repo} external className="link-inline inline-block py-1 text-[13px]">repository</SmartLink>
                    )}
                    {c.demo && (
                      <SmartLink href={c.demo} external className="link-inline inline-block py-1 text-[13px]">live demo</SmartLink>
                    )}
                  </div>
                  <p className="mt-1 max-w-[80ch] text-[14px] leading-relaxed text-ink-2">{c.purpose}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
