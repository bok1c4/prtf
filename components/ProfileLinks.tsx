import { localizedPath } from "@/data/locale";
import ProfileMark from "@/components/ProfileMark";
import TechnologyLogos, { portfolioTechnologies } from "@/components/TechnologyLogos";
import SmartLink from "@/components/ui/SmartLink";
import { personal } from "@/data";
import { portfolioRole, studioHome } from "@/data/site";

const copy = {
  en: {
    about: "I work with teams to understand how they work today and where they lose time. At the studio, we connect the systems they already use and build custom software when a task calls for it.",
    assistant: "Before a consultation, the assistant on the studio site can help you describe the project you have in mind.",
    links: "Links",
    studio: "Visit the studio",
    soon: "Coming soon",
    blog: "Read the blog",
    cv: "View my CV",
    email: "Email me",
  },
  sr: {
    about: "Sa timovima prolazim kroz to kako danas rade i gde gube vreme. U studiju povezujemo sisteme koje već koriste i pravimo softver po meri kad zadatak to traži.",
    assistant: "Pre konsultacije, asistent na sajtu studija može da vam pomogne da opišete šta vam treba.",
    links: "Linkovi",
    studio: "Sajt studija",
    soon: "Uskoro",
    blog: "Čitajte blog",
    cv: "Pogledajte moj CV",
    email: "Pišite mi",
  },
} as const;

const icons = {
  studio: "M3 7h7l2 2h9v11H3z M3 7V4h7l2 3",
  blog: "M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5",
  cv: "M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6",
  GitHub: "M9 18l-3 2v-4a7 7 0 0 1-2-5l1-5 4 2a9 9 0 0 1 6 0l4-2 1 5a7 7 0 0 1-2 5v4l-3-2 M9 18h6",
  LinkedIn: "M4 4h16v16H4z M8 10v6 M8 8h.01 M12 16v-6 M12 13a2 2 0 0 1 4 0v3",
  email: "M3 6h18v12H3z M3 7l9 6 9-6",
} as const;

export default function ProfileLinks({ language }: { language: keyof typeof copy }) {
  const content = copy[language];
  const studio = studioHome(language);
  const links: { label: string; href: string | null; icon: keyof typeof icons; id?: string }[] = [
    { label: content.studio, href: studio, icon: "studio" },
    { label: content.blog, href: localizedPath(language, "/blog"), icon: "blog" },
    { label: content.cv, href: localizedPath(language, "/resume"), icon: "cv" },
    ...personal.links.map(({ label, href }) => ({
      label, href, icon: label === "GitHub" ? "GitHub" as const : "LinkedIn" as const,
    })),
    { label: content.email, href: `mailto:${personal.email}`, icon: "email", id: "contact" },
  ];
  return (
    <div className="profile-links" lang={language === "sr" ? "sr-Latn" : "en"}>
      <div className="profile-grid">
        <header className="profile-intro">
          <div className="profile-mark"><ProfileMark /></div>
          <h1 id="home-title">{personal.name}</h1>
          <p className="profile-role">{portfolioRole[language]}</p>
          <p className="profile-about">{content.about}</p>
          {studio && <p className="profile-about">{content.assistant}</p>}
        </header>
        <nav aria-label={content.links}>
          <ul className="profile-list">
            {links.map(({ label, href, icon, id }) => {
              const face = (
                <>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icons[icon]} />
                  </svg>
                  <span>{label}</span>
                </>
              );
              return (
                <li key={label} id={id} tabIndex={id ? -1 : undefined}>
                  {href === null ? (
                    <div className="profile-soon">{face}<span>{content.soon}</span></div>
                  ) : (
                    <SmartLink className={icon === "studio" ? "profile-studio" : undefined} href={href}>
                      {face}
                      <span className="profile-arrow" aria-hidden="true">{href.startsWith("/") ? "→" : "↗"}</span>
                    </SmartLink>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <TechnologyLogos language={language} ids={portfolioTechnologies} marquee />
    </div>
  );
}
