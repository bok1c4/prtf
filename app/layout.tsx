import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import TopBar from "@/components/TopBar";
import KeyboardNav from "@/components/KeyboardNav";
import Footer from "@/components/Footer";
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
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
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
    <html lang="en" suppressHydrationWarning className={mono.variable}>
      <body className="flex min-h-dvh flex-col antialiased print:min-h-0">
        <TopBar projectAlternates={projectAlternates} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <KeyboardNav />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
