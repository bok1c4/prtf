// R-084 as S-23 adds to it: a system diagram in an article is the same
// drawing in both languages, and everything it draws is also given as text.
// S-24: a diagram is a made-up example or a drawing of a real system, and says which.
import { describe, expect, it } from "vitest";
import { systems, type SystemDiagram } from "@/data/architecture/systems";
import { journal } from "@/data/journal";
import { englishJournal } from "@/data/journal-en";
import { page } from "../support/built-page";

const all = Object.entries(systems) as [string, SystemDiagram][];

describe("system diagrams in articles", () => {
  it("r084_an_article_has_the_same_diagrams_in_both_languages", () => {
    const used = new Set<string>();
    journal.forEach((article, i) => {
      const english = englishJournal[i];
      article.sections.forEach((section, n) => {
        expect(english.sections[n].systems ?? [], `${article.slug} section ${n + 1}`).toEqual(section.systems ?? []);
        section.systems?.forEach((id) => used.add(id));
      });
    });
    expect([...used].sort()).toEqual(all.map(([id]) => id).sort());
  });

  it.each(all)("r084_diagram_%s_is_complete_in_both_languages", (_id, system) => {
    const ids = new Set(system.nodes.map((node) => node.id));
    expect(ids.size).toBe(system.nodes.length);
    for (const edge of system.edges) {
      expect(ids.has(edge.from), edge.from).toBe(true);
      expect(ids.has(edge.to), edge.to).toBe(true);
    }
    // Every numbered box has its step, in order, in both languages.
    const numbered = system.nodes.map((node) => node.step).filter((step): step is number => step !== undefined).sort((a, b) => a - b);
    expect(numbered).toEqual(system.steps.sr.map((_, i) => i + 1));
    expect(system.steps.en).toHaveLength(system.steps.sr.length);
    const steps = system.steps.sr.map((step, i) => ({ sr: step, en: system.steps.en[i] }));
    // A name that is the same in both languages is written once.
    const texts = [system.title, system.summary, ...steps, ...system.nodes.map((node) => node.label), ...(system.zones ?? []).map((zone) => zone.label)]
      .map((text) => (typeof text === "string" ? { sr: text, en: text } : text));
    for (const text of texts) {
      expect(text.sr.trim()).not.toBe("");
      expect(text.en.trim()).not.toBe("");
      expect(`${text.sr}${text.en}`).not.toContain("—");
    }
  });

  it.each([["/sr/blog/od-koda-do-produkcije", "Izmišljen primer"], ["/blog/od-koda-do-produkcije", "Made-up example"]])(
    "r084_a_diagram_says_it_is_made_up_and_lists_its_steps %s",
    async (address, note) => {
      const { html, text } = await page(address);
      expect(html.match(/<figure[^>]*\bsysd\b/g)?.length).toBe(3);
      expect(text).toContain(note);
      const language = address.startsWith("/sr") ? "sr" : "en";
      for (const id of ["monolith", "microservices", "canary"] as const) for (const step of systems[id].steps[language]) expect(text).toContain(step);
    },
  );

  // S-24: a drawing of a real system says that it is real, in place of "made-up example".
  it.each([
    ["/sr/blog/beleznik-za-google-meet", "callNotetaker", "Stvaran sistem", "Izmišljen primer"],
    ["/blog/beleznik-za-google-meet", "callNotetaker", "A real system", "Made-up example"],
    ["/sr/blog/baza-znanja-u-beleskama", "knowledgeNotes", "Stvaran sistem", "Izmišljen primer"],
    ["/blog/baza-znanja-u-beleskama", "knowledgeNotes", "A real system", "Made-up example"],
  ] as const)(
    "r084_a_diagram_of_a_real_system_says_so_and_lists_its_steps %s",
    async (address, id, note, madeUp) => {
      const { html, text } = await page(address);
      // The page has one diagram. Its caption is read on its own, since an example on the same page may say that it is made up.
      const figures = html.match(/<figure[^>]*\bsysd\b[\s\S]*?<\/figcaption>/g) ?? [];
      expect(figures).toHaveLength(1);
      expect(figures[0]).toContain(note);
      expect(figures[0]).not.toContain(madeUp);
      for (const step of systems[id].steps[address.startsWith("/sr") ? "sr" : "en"]) expect(text).toContain(step);
    },
  );

  // S-24: only a diagram whose source CONTENT_REVIEW.md records is marked as real.
  it("r084_only_the_recorded_diagrams_are_marked_as_real", () => {
    expect(all.filter(([, system]) => system.real).map(([id]) => id).sort()).toEqual(["callNotetaker", "knowledgeNotes"]);
  });
});
