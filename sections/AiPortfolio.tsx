import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import Prompt from "@/components/ui/Prompt";
import { portfolio } from "@/data/portfolio";

/** The home page's first section: the AI portfolio, before the hero (R-002). */
export default function AiPortfolio() {
  return (
    <Container width="full" className="pt-6">
      <Pane title="portfolio" id="portfolio" labelledBy="portfolio-title">
        <Prompt path="~/workspace" command="cat README.md" />
        <h2 id="portfolio-title" className="mt-3 text-xl font-bold text-gb-yellow sm:text-2xl">
          <span aria-hidden="true" className="text-gb-bg4">
            #{" "}
          </span>
          {portfolio.heading}
        </h2>
        <p className="mt-3 max-w-[80ch] text-[15px] leading-relaxed text-ink-2">{portfolio.text}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {portfolio.links.map((link, i) => (
            <ButtonLink key={link.href} href={link.href} keyHint={link.keyHint} variant={i === 0 ? "primary" : undefined}>
              {link.label}
            </ButtonLink>
          ))}
        </div>
      </Pane>
    </Container>
  );
}
