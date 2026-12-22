export const portfolioRole = {
  en: "Founder & Software Engineering Consultant",
  sr: "Osnivač studija i konsultant za razvoj softvera",
} as const;

export const SITE = {
  url: "https://bok1c4.com",
  name: "Boris Nikolić",
  title: `Boris Nikolić — ${portfolioRole.en}`,
  description:
    "Boris Nikolić works with teams on software consulting, integrations and custom solutions. Explore the studio, engineering blog and CV.",
  repo: "https://github.com/bok1c4/prtf",
} as const;

export const kibnetUrl = process.env.NEXT_PUBLIC_KIBNET_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:4321" : null);

export function studioHome(language: "en" | "sr") {
  return kibnetUrl ? new URL(`/${language}/`, kibnetUrl).href : null;
}
