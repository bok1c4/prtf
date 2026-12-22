import SmartLink from "@/components/ui/SmartLink";
import { retiredArticle } from "@/data/journal";
import { localizedPath, type Language } from "@/data/locale";

/** The one project shown as retired, not as a card (R-070 as S-20 changes it). */
export default function RetiredProject({ language }: { language: Language }) {
  const sr = language === "sr";
  return (
    <p className="mt-8 text-sm text-ink-2" data-retired="ask-boris">
      {sr ? "Povučeno: " : "Retired: "}
      <SmartLink href="/projects/ask-boris" hrefLang={sr ? "en" : undefined} className="link-inline">
        {sr ? "ask-boris, raniji asistent portfolija, i njegovi rezultati testiranja (na engleskom)" : "ask-boris, the former portfolio assistant, and its evaluation results"}
      </SmartLink>
      {" · "}
      <SmartLink href={localizedPath(language, `/blog/${retiredArticle}`)} className="link-inline">
        {sr ? "zašto smo ga povukli" : "why we retired it"}
      </SmartLink>
    </p>
  );
}
