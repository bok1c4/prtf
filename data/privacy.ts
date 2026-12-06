// The privacy note (R-022). Copy for the owner to approve; every sentence
// must stay true of what the site does (R-065, R-067).

export const privacy = {
  title: "Privacy",
  lede: "What this site counts about a visit, and what it does not keep.",
  sections: [
    {
      heading: "Page views",
      paragraphs: [
        "The site is hosted by Vercel, which counts page views with its Web Analytics: which page was opened, the page you came from, your approximate location, and your browser, operating system and kind of device. It sets no cookie. Vercel says the counts are not tied to a person or an IP address, and that a visit is recognised for at most 24 hours. That is the only counting the site does.",
        "Every page and script is served by the site itself. A page sends requests only to the site, to that page-view counter, and, on the Ask page, to the service that answers questions.",
      ],
      link: { href: "https://vercel.com/docs/analytics/privacy-policy", label: "Vercel's description of Web Analytics" },
    },
    {
      heading: "Questions on the Ask page",
      paragraphs: [
        "A question you ask and the answer you get are not stored, by this site or by the service that answers them, in any form: not in a database, a log, or the page-view counts.",
        "The conversation lives only in the open page in your browser. Reload or close the page and it is gone. It is never written to your browser's storage.",
      ],
    },
  ],
} as const;
