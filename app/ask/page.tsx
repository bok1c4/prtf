import type { Metadata } from "next";
import AskClient from "@/components/ask/AskClient";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { readExamples } from "@/lib/ask/examples";
import { siteData } from "@/lib/workspace/site-data";

export const metadata: Metadata = {
  title: "Ask",
  description: "Ask a question about Boris's work; ask-boris answers from his documents, with citations.",
  alternates: { canonical: "/ask" },
};

/**
 * R-042, R-043 (what is kept, changed by S-16): the "Ask" page. What a visitor should know is static text,
 * there without scripts; the conversation is the client component's (T-25).
 */
export default function AskPage() {
  return (
    <Container width="wide" className="py-8">
      <Pane title="ask" labelledBy="ask-title">
        <SectionHeader
          id="ask-title"
          path="~"
          command="ask-boris"
          title="Ask about Boris's work"
          lede="ask-boris answers from Boris's own documents and repositories, and cites what it used."
        />
        <ul className="mb-6 max-w-[72ch] list-disc space-y-1 pl-5 text-[14px] text-ink-2" data-before-asking>
          <li>10 questions a day, shared with every demo on the site. A follow-up counts as a question. The count starts again at 00:00 UTC.</li>
          <li>It answers in English, and only about Boris&apos;s work.</li>
          <li data-kept>
            Questions and answers are kept for 14 days so Boris can check the answers are right, sometimes with the help
            of an AI assistant. Your address is not kept. Please don&apos;t include personal details. To have a question
            deleted, write through the{" "}
            <SmartLink href="/#contact" className="text-gb-aqua underline underline-offset-2">
              contact page
            </SmartLink>{" "}
            with roughly what you asked and when. (
            <SmartLink href="/privacy" className="text-gb-aqua underline underline-offset-2">
              privacy
            </SmartLink>
            )
          </li>
          <li>
            How well it answers is measured and published:{" "}
            <SmartLink href="/projects/ask-boris/evals" className="text-gb-aqua underline underline-offset-2">
              its eval results
            </SmartLink>
            .
          </li>
        </ul>
        <AskClient examples={readExamples(siteData().root)} />
      </Pane>
    </Container>
  );
}
