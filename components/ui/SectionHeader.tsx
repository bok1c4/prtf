import { cn } from "@/lib/utils";

/** The heading of a page's first pane, which is the page's main heading, and its lede. */
export default function SectionHeader({
  id,
  title,
  lede,
  className,
}: {
  id: string;
  path?: string;
  command: string;
  title: string;
  lede?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-6 max-w-[72ch]", className)}>
      <h1 id={id} className="font-display text-3xl text-ink">
        {title}
      </h1>
      {lede && <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{lede}</p>}
    </div>
  );
}
