import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import TopBar from "@/components/TopBar";
import KeyboardNav from "@/components/KeyboardNav";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { personal, SITE } from "@/data";
import { localizedProjects } from "@/data/projects-sr";
import { PROJECTS, repositoryBySlug } from "@/lib/workspace/site-data";

// JetBrains Mono, kept in the repository (app/fonts/README.md), so a build
// fetches no font.
const mono = localFont({
  src: "./fonts/JetBrainsMono-wght.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
});

// Hanken Grotesk for running text, as two files the way Google Fonts cuts
// it: Latin, and the extended set with the Serbian letters. Loaded with the
// page, so text does not change width after it is first shown. No adjusted
// fallback: it would sit between the two files and hide the second.
const sans = localFont({
  src: "./fonts/HankenGrotesk-latin-wght.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
  adjustFontFallback: false,
});
const sansExtended = localFont({
  src: "./fonts/HankenGrotesk-latin-ext-wght.woff2",
  weight: "100 900",
  variable: "--font-hanken-ext",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
  },
  // No title here: a page's own title and description fill the card.
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#110b1c",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.title,
  email: `mailto:${personal.email}`,
  url: SITE.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Belgrade",
    addressCountry: "RS",
  },
  sameAs: personal.links.map((link) => link.href),
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: ["en", "sr-Latn"],
  author: { "@type": "Person", name: personal.name, url: SITE.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const projectAlternates = localizedProjects.map(([slug]) => slug).filter((slug) =>
    slug === "tokos-admin-panel" || (PROJECTS as readonly string[]).includes(slug) || repositoryBySlug(slug),
  );
  return (
    // The build declares the Serbian pages' own language (scripts/serbian-lang.mjs).
    <html lang="en" suppressHydrationWarning className={`${mono.variable} ${sans.variable} ${sansExtended.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased print:min-h-0">
        <TopBar projectAlternates={projectAlternates} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <KeyboardNav />
        <Motion />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, siteSchema]).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
