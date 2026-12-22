import { selectedWork } from "@/data/selected-work";

export default function CaseNotes({ slug }: { slug: string }) {
  const item = selectedWork.find((project) => project.slug === slug);
  if (!item) return null;

  return (
    <section
      className="rounded-lg border border-line bg-surface p-5 sm:p-6"
      aria-labelledby="case-notes-title"
    >
      <h2
        id="case-notes-title"
        className="mb-3 font-display text-lg text-accent"
      >
        Project walkthrough
      </h2>
      <p className="mb-4 max-w-[72ch] text-ink-2">{item.problem}</p>
      <dl className="case-facts">
        <div>
          <dt>My part</dt>
          <dd>{item.contribution}</dd>
        </div>
        <div>
          <dt>How it works</dt>
          <dd>{item.decision}</dd>
        </div>
        <div>
          <dt>What it showed</dt>
          <dd>{item.result}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-muted">{item.stack}</p>
    </section>
  );
}
