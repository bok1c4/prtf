export const portfolioRole = {
  en: "Founder & Software Engineering Consultant",
  sr: "Osnivač studija i konsultant za razvoj softvera",
} as const;

export const SITE = {
  url: "https://bok1c4.com",
  name: "Boris Nikolić",
  title: `Boris Nikolić — ${portfolioRole.en}`,
  description:
    "Boris Nikolić works with teams on software consulting, integrations and custom solutions. Read the engineering blog and CV.",
  repo: "https://github.com/bok1c4/prtf",
} as const;

/** The studio site's address (https://kibnet.rs in the published build). A build without it shows the links as "Coming soon". */
export const kibnetUrl = process.env.NEXT_PUBLIC_KIBNET_URL || null;

export function studioHome(language: "en" | "sr") {
  return kibnetUrl ? new URL(`/${language}/`, kibnetUrl).href : null;
}
