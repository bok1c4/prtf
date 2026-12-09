// The privacy note (R-022, changed by S-16). Copy approved by the owner; every
// sentence must stay true of what the site and ask-boris do (R-065, R-067;
// C-006 rules C006-12 and C006-15).

export const privacy = {
  title: "Privacy",
  lede: "What this site counts about a visit, and what is kept of a question you ask.",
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
      heading: "Questions to ask-boris",
      paragraphs: [
        "The service that answers keeps each question and its answer for 14 days, so Boris can check the answers are right, sometimes with the help of an AI assistant. It keeps the question as you typed it, the question rewritten for searching (which may repeat words of your earlier questions in the same conversation), the answer and its sources, and the hour, and nothing that identifies you: not your address, nor anything derived from it. After 14 days they are deleted. To have one deleted sooner, write through the contact page with roughly what you asked and when. The site itself sends your questions nowhere else.",
        "The conversation lives only in the open page in your browser. Reload or close the page and it is gone. It is never written to your browser's storage.",
      ],
      link: { href: "/#contact", label: "The contact page" },
    },
  ],
} as const;
