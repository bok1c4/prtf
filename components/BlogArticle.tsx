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
import NotesFilter from "@/components/architecture/NotesFilter";
import SystemDiagram from "@/components/architecture/SystemDiagram";
import TechnologyLogos, { articleTechnologies } from "@/components/TechnologyLogos";
import { englishArchitecture } from "@/data/architecture/en";
import { paymentArchitecture } from "@/data/architecture/payments";
import { reliabilityArchitecture } from "@/data/architecture/reliability";
import { serbianArchitecture } from "@/data/architecture/sr";
import SmartLink from "@/components/ui/SmartLink";
import { englishJournal } from "@/data/journal-en";
import { localizedPath, type Language } from "@/data/locale";
import { journal, journalPublished, journalUpdated } from "@/data/journal";
import { personal, SITE } from "@/data";
import { readingMinutes, sectionId } from "@/lib/reading";
import { pageMetadata } from "@/lib/seo";

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  sr: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
};

/** The date of the last change, written out in the page's language. */
function writtenDate(language: Language) {
  const [year, month, day] = journalUpdated.split("-").map(Number);
  return language === "sr" ? `${day}. ${MONTHS.sr[month - 1]} ${year}.` : `${MONTHS.en[month - 1]} ${day}, ${year}`;
}

function articleFor(slug: string, language: Language) {
  const article = (language === "sr" ? journal : englishJournal).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export function blogArticleMetadata(slug: string, language: Language): Metadata {
  const article = articleFor(slug, language);
  return {
    ...pageMetadata({
      title: article.title, description: article.description, path: `/blog/${slug}`, language,
      article: { published: journalPublished, modified: journalUpdated, section: article.category },
    }),
    authors: [{ name: personal.name, url: SITE.url }],
  };
}

export default function BlogArticle({ slug, language }: { slug: string; language: Language }) {
  const article = articleFor(slug, language);
  const sr = language === "sr";
  const all = sr ? journal : englishJournal;
  const at = all.indexOf(article);
  const around = [all[at - 1], all[at + 1]].filter(Boolean);
  const minutes = readingMinutes(article);
  const address = `${SITE.url}${localizedPath(language, `/blog/${slug}`)}`;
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
    datePublished: journalPublished,
    dateModified: journalUpdated,
    inLanguage: sr ? "sr-Latn" : "en",
    url: address,
    mainEntityOfPage: address,
    image: `${SITE.url}/opengraph-image`,
    articleSection: article.category,
    timeRequired: `PT${minutes}M`,
    author: { "@type": "Person", name: personal.name, url: SITE.url },
    publisher: { "@type": "Person", name: personal.name, url: SITE.url },
  };
  const trail = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: personal.name, item: `${SITE.url}${sr ? "/sr" : ""}` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}${localizedPath(language, "/blog")}` },
      { "@type": "ListItem", position: 3, name: article.title, item: address },
    ],
  };
  return (
    <article lang={sr ? "sr-Latn" : "en"} className="journal-shell journal-article">
      <SmartLink className="editorial-secondary" href={localizedPath(language, "/blog")}>{sr ? "Svi tekstovi" : "All articles"}</SmartLink>
      <header className="journal-intro">
        <p className="eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="journal-lead">{article.description}</p>
        <p className="journal-meta">
          <span>{personal.name}</span>
          <time dateTime={journalUpdated}>{writtenDate(language)}</time>
          <span>{sr ? `${minutes} min čitanja` : `${minutes} min read`}</span>
        </p>
        {tools && <TechnologyLogos language={language} ids={tools} />}
      </header>
      <div className="article-grid">
      <nav className="article-toc" aria-label={sr ? "U ovom tekstu" : "In this article"}>
        <p aria-hidden="true">{sr ? "U ovom tekstu" : "In this article"}</p>
        <ol>
          {article.sections.map((section) => <li key={section.title}><a href={`#${sectionId(section)}`}>{section.title}</a></li>)}
        </ol>
      </nav>
      <div className="journal-body">
        {article.sections.map((section) => (
          <section key={section.title} id={sectionId(section)}>
            <h2>{section.title}</h2>
            {section.flow && !section.architecture && (
              <figure className="journal-flow">
                <figcaption>{sr ? "Kako izgleda u radu" : "How it works"}</figcaption>
                <ol>
                  {section.flow.map((step, i) => <li key={step} style={{ ["--i" as string]: i }}>{step}</li>)}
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
            {section.notesFilter && <NotesFilter language={language} />}
            {section.systems?.map((id) => <SystemDiagram key={id} id={id} language={language} />)}
            {section.relatedArticle && (
              <SmartLink className="editorial-secondary" href={localizedPath(language, `/blog/${section.relatedArticle.slug}`)}>
                {section.relatedArticle.label}
              </SmartLink>
            )}
          </section>
        ))}
        {article.sources && (
          <section className="journal-sources" id={sr ? "izvori" : "sources"}>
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
        {around.length > 0 && (
          <nav className="article-next" aria-label={sr ? "Sledeći tekstovi" : "More articles"}>
            {around.map((other) => (
              <SmartLink key={other.slug} className="editorial-card article-card" href={localizedPath(language, `/blog/${other.slug}`)}>
                <p className="eyebrow">{other.category}</p>
                <h3>{other.title}</h3>
                <span className="card-arrow" aria-hidden="true">→</span>
              </SmartLink>
            ))}
          </nav>
        )}
      </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, trail]).replace(/</g, "\\u003c") }} />
    </article>
  );
}
