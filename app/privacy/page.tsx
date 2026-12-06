import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { privacy } from "@/data/privacy";

export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.lede,
  alternates: { canonical: "/privacy" },
};

/** R-022: what the site counts, and that questions and conversations are not kept. */
export default function PrivacyPage() {
  return (
    <Container width="wide" className="py-8">
      <Pane title="privacy" labelledBy="privacy-title">
        <SectionHeader id="privacy-title" path="~" command="cat privacy.md" title={privacy.title} lede={privacy.lede} />
        <div className="doc">
          {privacy.sections.map((section) => (
            <section key={section.heading} data-privacy-section>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {"link" in section && (
                <p>
                  <SmartLink href={section.link.href}>{section.link.label}</SmartLink>
                </p>
              )}
            </section>
          ))}
        </div>
      </Pane>
    </Container>
  );
}
