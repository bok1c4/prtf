import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { kibnetUrl } from "@/data/site";
import ArchitectureExample from "@/components/architecture/ArchitectureExample";
import ArchitectureComparison from "@/components/architecture/ArchitectureComparison";
import AutomationComparison from "@/components/architecture/AutomationComparison";
import PrivateAiComparison from "@/components/architecture/PrivateAiComparison";
import BudgetComparison from "@/components/architecture/BudgetComparison";
import DesignWorkflow from "@/components/architecture/DesignWorkflow";
import PrivacyRoute from "@/components/architecture/PrivacyRoute";
import MoneroWorkflow from "@/components/architecture/MoneroWorkflow";
import MessagingComparison from "@/components/architecture/MessagingComparison";
import GrapheneProfiles from "@/components/architecture/GrapheneProfiles";
import SupplierWorkflow from "@/components/architecture/SupplierWorkflow";
import InvoiceWorkflow from "@/components/architecture/InvoiceWorkflow";
import CalendarReminderWorkflow from "@/components/architecture/CalendarReminderWorkflow";
import InventoryIntegration from "@/components/architecture/InventoryIntegration";
import PullRequestReview from "@/components/architecture/PullRequestReview";
import TechnologyLogos, { articleTechnologies } from "@/components/TechnologyLogos";
import { englishArchitecture } from "@/data/architecture/en";
import { paymentArchitecture } from "@/data/architecture/payments";
import { reliabilityArchitecture } from "@/data/architecture/reliability";
import { serbianArchitecture } from "@/data/architecture/sr";
import SmartLink from "@/components/ui/SmartLink";
import { englishJournal } from "@/data/journal-en";
import { localizedPath, pageAlternates, type Language } from "@/data/locale";
import { journal, journalUpdated } from "@/data/journal";
import { personal, SITE } from "@/data";

function articleFor(slug: string, language: Language) {
  const article = (language === "sr" ? journal : englishJournal).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export function blogArticleMetadata(slug: string, language: Language): Metadata {
  const article = articleFor(slug, language);
  const path = `/blog/${slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: pageAlternates(path, language),
    openGraph: { type: "article", url: localizedPath(language, path), title: article.title, description: article.description,
      authors: [SITE.url], locale: language === "sr" ? "sr_RS" : "en_US", publishedTime: journalUpdated },
  };
}

export default function BlogArticle({ slug, language }: { slug: string; language: Language }) {
  const article = articleFor(slug, language);
  const sr = language === "sr";
  const tools = articleTechnologies[slug];
  const architecture = {
    ...(sr ? serbianArchitecture : englishArchitecture),
    ...paymentArchitecture(language),
    reliability: reliabilityArchitecture(language),
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: journalUpdated,
    inLanguage: sr ? "sr-Latn" : "en",
    mainEntityOfPage: `${SITE.url}${localizedPath(language, `/blog/${slug}`)}`,
    author: { "@type": "Person", name: personal.name, url: SITE.url },
  };
  return (
    <article lang={sr ? "sr-Latn" : "en"} className="journal-shell journal-article">
      <SmartLink className="editorial-secondary" href={localizedPath(language, "/blog")}>{sr ? "Svi tekstovi" : "All articles"}</SmartLink>
      <header className="journal-intro">
        <p className="eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <p className="journal-aside">{personal.name} · <time dateTime={journalUpdated}>{sr ? "22. decembar 2026." : "December 22, 2026"}</time></p>
        {tools && <TechnologyLogos language={language} ids={tools} />}
      </header>
      <div className="journal-body">
        {article.sections.map((section) => (
          <section key={section.title} id={section.architectureComparison ? "architecture-comparison" : section.architecture ? `architecture-${section.architecture}` : undefined}>
            <h2>{section.title}</h2>
            {section.flow && !section.architecture && (
              <figure className="journal-flow">
                <figcaption>{sr ? "Kako izgleda u radu" : "How it works"}</figcaption>
                <ol>
                  {section.flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </figure>
            )}
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.solutions && (
              <ul className="automation-options">
                {section.solutions.map(({ title, detail, anchor, href = anchor && `#${anchor}` }) => (
                  <li key={title}>{href ? <SmartLink href={href}>{title}</SmartLink> : <strong>{title}</strong>} · {detail}</li>
                ))}
              </ul>
            )}
            {section.architecture === "ai" && <AutomationComparison language={language} />}
            {section.architecture === "privacy" && <PrivacyRoute language={language} />}
            {section.architecture && <ArchitectureExample scenario={architecture[section.architecture]} language={language} />}
            {section.architectureComparison && <ArchitectureComparison language={language} />}
            {section.privateAiComparison && <PrivateAiComparison language={language} />}
            {section.budgetComparison && <BudgetComparison language={language} />}
            {section.designWorkflow && <DesignWorkflow language={language} />}
            {section.moneroWorkflow && <MoneroWorkflow language={language} />}
            {section.grapheneProfiles && <GrapheneProfiles language={language} />}
            {section.messagingComparison && <MessagingComparison language={language} />}
            {section.supplierWorkflow && <SupplierWorkflow language={language} />}
            {section.invoiceWorkflow && <InvoiceWorkflow language={language} />}
            {section.calendarReminderWorkflow && <CalendarReminderWorkflow language={language} />}
            {section.inventoryIntegration && <InventoryIntegration language={language} />}
            {section.pullRequestReview && <PullRequestReview language={language} />}
            {section.relatedArticle && (
              <SmartLink className="editorial-secondary" href={localizedPath(language, `/blog/${section.relatedArticle.slug}`)}>
                {section.relatedArticle.label}
              </SmartLink>
            )}
          </section>
        ))}
        {article.sources && (
          <section>
            <h2>{sr ? "Izvori" : "Sources"}</h2>
            <ul>{article.sources.map((source) => (
              <li key={source.url}><SmartLink href={source.url} external>{source.label}</SmartLink></li>
            ))}</ul>
          </section>
        )}
        {article.project && <SmartLink className="editorial-secondary" href={article.project.href}>{article.project.label}{sr ? " (na engleskom)" : ""}</SmartLink>}
        {kibnetUrl && (
          <aside className="journal-cta">
            <h2>{sr ? "Imate sličan problem?" : "Working on something similar?"}</h2>
            <SmartLink className="editorial-button" href={new URL(sr ? "/sr/book/" : "/en/book/", kibnetUrl).href}>{sr ? "Zakažite razgovor sa studiom" : "Book a call with the studio"}</SmartLink>
          </aside>
        )}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </article>
  );
}
