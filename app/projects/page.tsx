import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SmartLink from "@/components/ui/SmartLink";
import WorkList from "@/components/WorkList";
import RetiredProject from "@/components/RetiredProject";
import { pageAlternates } from "@/data/locale";
import { systemArticle } from "@/data/journal";
import { kibnetUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore projects by the problems they solve, from document intake and reliable AI to privacy and digital products.",
  alternates: pageAlternates("/projects", "en"),
};

/** R-003: every project, its purpose in one sentence and its phase. */
export default function ProjectsPage() {
  return (
    <Container width="full" className="py-8">
      <header className="mb-7 space-y-2">
        <h1 className="font-display text-5xl">Projects</h1>
        <p className="max-w-[65ch] text-ink-2">
          Notes on what I built, the problems behind each project and what it produced.
        </p>
        <SmartLink className="link-inline" href={`/blog/${systemArticle}`}>How several of them work together, on one invoice</SmartLink>
      </header>
      <WorkList headingLevel={2} />
      <RetiredProject language="en" />
      {kibnetUrl && (
        <div className="editorial-actions border-t border-line pt-5">
          <SmartLink className="editorial-secondary" href={kibnetUrl}>Visit Kibnet for new projects</SmartLink>
        </div>
      )}
    </Container>
  );
}
