// The privacy note (R-022, changed by S-16). Copy approved by the owner; every
// sentence must stay true of what the site and ask-boris do (R-065, R-067;
// C-006 rules C006-12 and C006-15).

export const privacy = {
  title: "Privacy",
  lede: "What this portfolio counts about a visit and how to contact Boris about past questions.",
  sections: [
    {
      heading: "Page views",
      paragraphs: [
        "The site is hosted by Vercel, which counts page views with its Web Analytics: which page was opened, the page you came from, your approximate location, and your browser, operating system and kind of device. It sets no cookie. Vercel says the counts are not tied to a person or an IP address, and that a visit is recognised for at most 24 hours. That is the only counting the site does.",
        "Every page and script is served by the site itself. A page sends requests to the site and its page-view counter.",
      ],
      link: { href: "https://vercel.com/docs/analytics/privacy-policy", label: "Vercel's description of Web Analytics" },
    },
    {
      heading: "Past questions to the former portfolio assistant",
      paragraphs: [
        "The former assistant used a 14-day retention period for the original and rewritten questions, answers, sources and hour of the request. To request earlier deletion of a past question, email Boris with roughly what you asked and when.",
        "The conversation history lived in the open page and was cleared when the page closed or reloaded.",
      ],
      link: { href: "/#contact", label: "The contact page" },
    },
  ],
} as const;
