import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { privacy } from "@/data/privacy";
import type { Language } from "@/data/locale";

export const serbianPrivacy = {
  title: "Privatnost",
  lede: "Podaci o poseti portfoliju i kontakt za pitanja postavljena bivšem asistentu.",
  sections: [
    { heading: "Posete stranicama", paragraphs: [
      "Portfolio je na Vercelu. Njegova usluga Web Analytics broji posete i beleži otvorenu stranicu, prethodnu stranicu, približnu lokaciju, pregledač, operativni sistem i vrstu uređaja. Ne postavlja kolačiće. Prema Vercelu, podaci se ne vezuju za osobu ili IP adresu, a jedna poseta se prepoznaje najduže 24 sata.",
      "Stranice i skripte učitavaju se sa portfolija. Stranica šalje zahteve svom sajtu i brojaču poseta.",
    ], link: { href: "https://vercel.com/docs/analytics/privacy-policy", label: "Vercelov opis privatnosti za Web Analytics" } },
    { heading: "Pitanja bivšem asistentu portfolija", paragraphs: [
      "Originalna i preformulisana pitanja, odgovori, izvori i sat slanja čuvali su se 14 dana. Za ranije brisanje pitanje možete opisati Borisu mejlom, uz približno vreme kada ste ga postavili.",
      "Istorija razgovora bila je u otvorenoj stranici i brisala se pri zatvaranju ili ponovnom učitavanju.",
    ], link: { href: "/sr#contact", label: "Kontakt" } },
  ],
} as const;

export default function PrivacyNotice({ language }: { language: Language }) {
  const notice = language === "sr" ? serbianPrivacy : privacy;
  return (
    <Container width="wide" className="py-8">
      <Pane title={notice.title} labelledBy="privacy-title">
        <SectionHeader id="privacy-title" command="cat privacy.md" title={notice.title} lede={notice.lede} />
        <div className="doc">
          {notice.sections.map((section) => (
            <section key={section.heading} data-privacy-section>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p><SmartLink href={section.link.href}>{section.link.label}</SmartLink></p>
            </section>
          ))}
        </div>
      </Pane>
    </Container>
  );
}
