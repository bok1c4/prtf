import SmartLink from "@/components/ui/SmartLink";
import { work, type WorkEntry } from "@/data/work";
import { repositoryParts } from "@/lib/workspace/repository-page";
import { repositoryByName, repositoryText, repositoryUrl, siteData } from "@/lib/workspace/site-data";

type Card = {
  key: string;
  name: string;
  purpose: string;
  meta?: string;
  page?: string;
  repo?: string;
  demo?: string;
  /** For a project of several repositories: the page of each that is pinned (S-11). */
  parts?: { name: string; page: string }[];
};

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
      demo: entry.demo,
    };
  }
  if (entry.kind === "project") {
    // One card for a project of several repositories, linking each pinned one's page (S-11).
    const pinned = entry.repositories.map((name) => repositoryByName(name)).filter((r) => r !== undefined);
    const lead = repositoryByName(entry.repositories[0]);
    const purpose = (lead && repositoryParts(repositoryText(lead, "README.md")).purpose) ?? entry.purpose;
    return { key: entry.name, name: entry.name, purpose, parts: pinned.map((r) => ({ name: r.name, page: `/projects/${r.slug}` })) };
  }
  if (entry.kind === "repository") {
    const pinned = repositoryByName(entry.repository);
    if (!pinned) {
      // Not in the pin file: a card with the sentence written in data/work.ts
      // (S-5), and no repository link while the repository is private (S-11).
      const repo = entry.private ? undefined : `https://github.com/bok1c4/${entry.repository}`;
      return { key: entry.name, name: entry.name, purpose: entry.purpose, repo, demo: entry.demo };
    }
    // Pinned: its page, and the sentence its page opens with (R-071, S-10).
    const purpose = repositoryParts(repositoryText(pinned, "README.md")).purpose ?? entry.purpose;
    return { key: entry.name, name: entry.name, purpose, page: `/projects/${pinned.slug}`, repo: repositoryUrl(pinned), demo: entry.demo };
  }
  return { key: entry.name, name: entry.name, purpose: entry.purpose, meta: entry.period, page: entry.page, repo: entry.repo, demo: entry.demo };
}

/**
 * R-070, R-074: every pinned repository is shown, once. A pin with no
 * entry in data/work.ts fails the build rather than going unlisted.
 */
function checkEveryPinIsShown() {
  const listed = work.flatMap((c) => c.entries.flatMap((e) => (e.kind === "repository" ? [e.repository] : e.kind === "project" ? e.repositories : [])));
  for (const repo of siteData().repositories) {
    const times = listed.filter((name) => name === repo.name).length;
    if (times !== 1) throw new Error(`${repo.repository} is pinned but listed ${times} times in data/work.ts`);
  }
}

/**
 * Every project, once, under its category (S-4). A card holds the name,
 * one sentence, the phase or period, and links (R-078 rule 2).
 */
export default function WorkList({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  checkEveryPinIsShown();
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
                    {c.demo &&
                      (c.demo.startsWith("/") ? (
                        // A demo on the site itself, today only ask-boris's "Ask" page (S-15).
                        <SmartLink href={c.demo} className="link-inline inline-block py-1 text-[13px]" data-demo={c.demo}>ask a question</SmartLink>
                      ) : (
                        <SmartLink href={c.demo} external className="link-inline inline-block py-1 text-[13px]">live demo</SmartLink>
                      ))}
                    {c.parts?.map((part) => (
                      <SmartLink key={part.page} href={part.page} className="link-inline inline-block py-1 text-[13px]" data-part-page={part.name}>{part.name}</SmartLink>
                    ))}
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
