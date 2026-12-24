import { localizedPath, type Language } from "@/data/locale";
import { englishJournal } from "@/data/journal-en";
import BlogWorkstation from "@/components/workstation/BlogWorkstation";
import SmartLink from "@/components/ui/SmartLink";
import { journal } from "@/data/journal";
import { readingMinutes } from "@/lib/reading";
import { personal, SITE } from "@/data";

export default function BlogIndex({ language }: { language: Language }) {
  const sr = language === "sr";
  const articles = sr ? journal : englishJournal;
  const categories = [...new Set(articles.map((article) => article.category))];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: sr ? "Blog o poslovnom softveru i AI-ju" : "Business Software and AI Blog",
    url: `${SITE.url}${localizedPath(language, "/blog")}`,
    inLanguage: sr ? "sr-Latn" : "en",
    author: { "@type": "Person", name: personal.name, url: SITE.url },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      url: `${SITE.url}${localizedPath(language, `/blog/${article.slug}`)}`,
      articleSection: article.category,
    })),
  };
  return (
    <div lang={sr ? "sr-Latn" : "en"} className="journal-shell journal-index">
      <header className="journal-intro">
        <p className="eyebrow">{personal.name} · Blog</p>
        <h1>{sr ? "Kako pravimo softver i uvodimo AI" : "How we build software and put AI to work"}</h1>
        <p>{sr
          ? "Tekstovi iz prakse o poslovnom softveru, privatnom AI-ju, naplati i infrastrukturi, uz primere koje možete da isprobate i dijagrame sistema."
          : "Articles from practice on business software, private AI, payments and infrastructure, with examples you can try and system diagrams."}</p>
      </header>
      <BlogWorkstation language={language} />
      <nav className="journal-categories" aria-label={sr ? "Teme bloga" : "Blog topics"}>
        {categories.map((category, i) => (
          <SmartLink key={category} href={`#tema-${i}`}>
            {category}
          </SmartLink>
        ))}
      </nav>
      {categories.map((category, i) => (
        <section
          key={category}
          className="editorial-section journal-topic"
          id={`tema-${i}`}
          aria-labelledby={`naslov-${i}`}
        >
          <div className="editorial-section-head">
            <h2 id={`naslov-${i}`}>{category}</h2>
          </div>
          <div className="editorial-grid">
            {articles
              .filter((article) => article.category === category)
              .map((article) => (
                <SmartLink
                  className="editorial-card article-card"
                  key={article.slug}
                  href={localizedPath(language, `/blog/${article.slug}`)}
                >
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <p className="card-meta">{sr ? `${readingMinutes(article)} min čitanja` : `${readingMinutes(article)} min read`}</p>
                  <span className="card-arrow" aria-hidden="true">
                    →
                  </span>
                </SmartLink>
              ))}
          </div>
        </section>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </div>
  );
}
