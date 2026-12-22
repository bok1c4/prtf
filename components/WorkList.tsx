import { projectEvidence } from "@/data/project-evidence";
import { history, VERDICT_WORDS, when } from "@/lib/workspace/evals";
import SmartLink from "@/components/ui/SmartLink";
import { work, type WorkEntry } from "@/data/work";
import { repositoryParts } from "@/lib/workspace/repository-page";
import {
  repositoryByName,
  repositoryText,
  repositoryUrl,
  siteData,
} from "@/lib/workspace/site-data";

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
    const pinned = entry.repositories
      .map((name) => repositoryByName(name))
      .filter((r) => r !== undefined);
    const lead = repositoryByName(entry.repositories[0]);
    const purpose =
      (lead && repositoryParts(repositoryText(lead, "README.md")).purpose) ??
      entry.purpose;
    return {
      key: entry.name,
      name: entry.name,
      purpose,
      parts: pinned.map((r) => ({ name: r.name, page: `/projects/${r.slug}` })),
    };
  }
  if (entry.kind === "repository") {
    const pinned = repositoryByName(entry.repository);
    if (!pinned) {
      // Not in the pin file: a card with the sentence written in data/work.ts
      // (S-5), and no repository link while the repository is private (S-11).
      const repo = entry.private
        ? undefined
        : `https://github.com/bok1c4/${entry.repository}`;
      return {
        key: entry.name,
        name: entry.name,
        purpose: entry.purpose,
        repo,
        demo: entry.demo,
      };
    }
    // Pinned: its page, and the sentence its page opens with (R-071, S-10).
    const purpose =
      repositoryParts(repositoryText(pinned, "README.md")).purpose ??
      entry.purpose;
    return {
      key: entry.name,
      name: entry.name,
      purpose,
      page: `/projects/${pinned.slug}`,
      repo: repositoryUrl(pinned),
      demo: entry.demo,
    };
  }
  return {
    key: entry.name,
    name: entry.name,
    purpose: entry.purpose,
    meta: entry.period,
    page: entry.page,
    repo: entry.repo,
    demo: entry.demo,
  };
}

/**
 * R-070, R-074: every pinned repository is shown, once. A pin with no
 * entry in data/work.ts fails the build rather than going unlisted.
 */
function checkEveryPinIsShown() {
  const listed = work.flatMap((c) =>
    c.entries.flatMap((e) =>
      e.kind === "repository"
        ? [e.repository]
        : e.kind === "project"
          ? e.repositories
          : [],
    ),
  );
  for (const repo of siteData().repositories) {
    const times = listed.filter((name) => name === repo.name).length;
    if (times !== 1)
      throw new Error(
        `${repo.repository} is pinned but listed ${times} times in data/work.ts`,
      );
  }
}

/**
 * Every project, once, under its category (S-4). A card holds the name,
 * one sentence, the phase or period, and links (R-078 rule 2).
 */
export default function WorkList({
  headingLevel = 3,
}: {
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const CardHeading = headingLevel === 2 ? "h3" : "h4";
  checkEveryPinIsShown();
  return (
    <div className="space-y-8" data-work>
      <nav aria-label="Project categories" className="flex flex-wrap gap-2">
        {work.map((category) => (
          <SmartLink
            key={category.id}
            href={`#cat-${category.id}`}
            className="editorial-secondary rounded-lg border border-line px-3 text-sm"
          >
            {category.title}
          </SmartLink>
        ))}
      </nav>
      {work.map((category) => (
        <section
          key={category.id}
          aria-labelledby={`cat-${category.id}`}
          data-category={category.id}
        >
          <H
            id={`cat-${category.id}`}
            className="scroll-mt-5 font-display text-2xl text-ink"
          >
            {category.title}
          </H>
          <p className="mt-1 text-sm text-muted">{category.description}</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {category.entries.map((entry) => {
              const c = cardOf(entry);
              const evidence = projectEvidence[c.key];
              if (!evidence)
                throw new Error(`Missing project evidence for ${c.key}`);
              const runs =
                entry.kind === "workspace" ? history(entry.project) : undefined;
              const latest =
                runs?.state === "ok"
                  ? [...runs.rows].sort((a, b) =>
                      b.ranAt.localeCompare(a.ranAt),
                    )[0]
                  : undefined;
              return (
                <li key={c.key} className="py-4" data-card={c.key}>
                  <CardHeading className="font-display text-lg font-bold text-accent">
                    {evidence.title}
                  </CardHeading>
                  <p data-why className="mt-1 max-w-[80ch] text-ink-2">
                    {entry.why}
                  </p>
                  <details className="project-disclosure mt-1">
                    <summary className="min-h-8 cursor-pointer text-sm font-semibold text-gb-aqua">
                      See how it was tackled
                      <span className="sr-only">: {evidence.title}</span>
                    </summary>
                    <div className="mb-1 border-l border-line pl-3">
                      <p className="text-sm font-bold text-ink">{c.name}</p>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        {c.page ? (
                          <SmartLink
                            href={c.page}
                            className="font-bold text-ink underline underline-offset-2"
                          >
                            Open case study
                            <span className="sr-only">: {c.name}</span>
                          </SmartLink>
                        ) : null}
                        {c.meta && (
                          <span className="text-[13px] text-muted">
                            {c.meta}
                          </span>
                        )}
                        {c.repo && (
                          <SmartLink
                            href={c.repo}
                            external
                            className="link-inline inline-block py-1 text-[13px]"
                          >
                            repository
                          </SmartLink>
                        )}
                        {c.demo &&
                          (c.demo.startsWith("/") ? (
                            // A demo on the site itself, today only ask-boris's "Ask" page (S-15).
                            <SmartLink
                              href={c.demo}
                              className="link-inline inline-block py-1 text-[13px]"
                              data-demo={c.demo}
                            >
                              ask a question
                            </SmartLink>
                          ) : (
                            <SmartLink
                              href={c.demo}
                              external
                              className="link-inline inline-block py-1 text-[13px]"
                            >
                              live demo
                            </SmartLink>
                          ))}
                        {c.parts?.map((part) => (
                          <SmartLink
                            key={part.page}
                            href={part.page}
                            className="link-inline inline-block py-1 text-[13px]"
                            data-part-page={part.name}
                          >
                            {part.name}
                          </SmartLink>
                        ))}
                      </div>
                      <p
                        data-purpose
                        className="mt-1 max-w-[80ch] text-sm leading-relaxed text-ink-2"
                      >
                        {c.purpose}
                      </p>
                      <dl className="mt-2 grid max-w-[100ch] gap-x-5 gap-y-2 text-sm text-ink-2 sm:grid-cols-2">
                        <div>
                          <dt className="font-bold text-ink">Approach</dt>
                          <dd>{evidence.approach}</dd>
                        </div>
                        <div>
                          <dt className="font-bold text-ink">What it showed</dt>
                          <dd data-outcome>{evidence.outcome}</dd>
                          {runs && c.page && (
                            <dd>
                              <SmartLink
                                className="link-inline"
                                href={`${c.page}/evals`}
                              >
                                {latest
                                  ? `Latest published run ${VERDICT_WORDS[latest.verdict]} · ${when(latest.ranAt)}`
                                  : "Evaluation results"}
                              </SmartLink>
                            </dd>
                          )}
                        </div>
                      </dl>
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
