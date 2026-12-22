import { localizedPath, type Language } from "@/data/locale";
import { englishJournal } from "@/data/journal-en";
import BlogWorkstation from "@/components/workstation/BlogWorkstation";
import SmartLink from "@/components/ui/SmartLink";
import { journal } from "@/data/journal";

export default function BlogIndex({ language }: { language: Language }) {
  const sr = language === "sr";
  const articles = sr ? journal : englishJournal;
  const categories = [...new Set(articles.map((article) => article.category))];
  return (
    <div lang={sr ? "sr-Latn" : "en"} className="journal-shell journal-index">
      <header className="journal-intro">
        <p className="eyebrow">Boris Nikolić · Blog</p>
        <h1>{sr ? "Kako pravimo softver i uvodimo AI" : "How we build software and put AI to work"}</h1>
        <p>{sr ? "Poslovni softver, privatni AI i beleške iz prakse." : "Business software, private AI and notes from practice."}</p>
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
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </SmartLink>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
