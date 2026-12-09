// R-002 (S-2, S-4): the home page opens with the hero, then Work with every
// project once under its category; R-078 rule 1: exactly these sections.
import { describe, expect, it } from "vitest";
import { work } from "@/data/work";
import { page } from "../support/built-page";

const sectionIds = (html: string) => [...html.matchAll(/<section[^>]*\sid="([a-z]+)"/g)].map((m) => m[1]);

describe("home page", () => {
  it("r002_hero_comes_first_then_work", async () => {
    const main = (await page("/")).html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
    expect(main.indexOf('id="terminal-input"')).toBeGreaterThan(0);
    expect(main.indexOf('id="terminal-input"')).toBeLessThan(main.indexOf('id="work"'));
  });

  it("r078_home_has_exactly_these_sections_in_order", async () => {
    expect(sectionIds((await page("/")).html)).toEqual(["work", "experience", "about", "contact"]);
  });

  it("s4_work_has_the_four_categories_in_order", async () => {
    const { html } = await page("/");
    expect([...html.matchAll(/data-category="([a-z-]+)"/g)].map((m) => m[1])).toEqual(["systems", "backend", "web", "ai-systems"]);
  });

  it("s4_every_project_appears_once", async () => {
    const { html } = await page("/");
    const cards = [...html.matchAll(/data-card="([^"]+)"/g)].map((m) => m[1]);
    const expected = work.flatMap((c) => c.entries.map((e) => (e.kind === "workspace" ? e.project : e.name)));
    expect(cards).toEqual(expected);
    expect(new Set(cards).size).toBe(cards.length);
    for (const p of ["platform", "evals", "site", "ask-boris", "odoo-copilot", "doc-intake", "incident-agent"]) expect(cards).toContain(p);
  });

  it("s5_systems_first_with_the_c_and_cpp_repositories", async () => {
    const { html } = await page("/");
    const systems = html.slice(html.indexOf('data-category="systems"'), html.indexOf('data-category="backend"'));
    for (const repo of ["HTTP-Proxy", "Password-Manager", "micro-http-server", "Server-Client-Communication"]) {
      expect(systems).toContain(`data-card="${repo}"`);
      expect(systems).toContain(`href="https://github.com/bok1c4/${repo}"`);
    }
  });

  it("s4_tokos_is_under_web_and_links_its_page", async () => {
    const { html } = await page("/");
    const web = html.slice(html.indexOf('data-category="web"'), html.indexOf('data-category="ai-systems"'));
    expect(web).toContain('data-card="Tokos admin panel"');
    expect(web).toContain('href="/projects/tokos-admin-panel"');
  });

  it("r070_crypto_store_is_not_shown", async () => {
    const { text } = await page("/");
    expect(text.toLowerCase()).not.toContain("crypto payments");
  });

  it("s4_projects_page_shows_the_same_categories", async () => {
    const { html } = await page("/projects");
    expect([...html.matchAll(/data-category="([a-z-]+)"/g)].map((m) => m[1])).toEqual(["systems", "backend", "web", "ai-systems"]);
  });
});

describe("the agent, told on the home page (S-15, its line changed by S-16)", () => {
  it("s16_the_hero_says_the_agent_exists_and_links_to_ask", async () => {
    const { html, text } = await page("/");
    const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
    const hero = main.slice(0, main.indexOf('id="work"'));
    expect(text).toContain("Ask an agent about my work: it answers from my public repositories and documents, with citations. In English, 10 questions a day.");
    expect(text).not.toContain("nothing is kept");
    expect(hero).toContain("data-ask-line");
    expect(hero).toMatch(/href="\/ask"[^>]*data-ask-link|data-ask-link[^>]*href="\/ask"/);
  });

  it("s15_ask_boris_card_links_to_ask_and_no_other_card_does", async () => {
    const { html } = await page("/");
    const cards = [...html.matchAll(/<li[^>]*data-card="([^"]+)"[\s\S]*?<\/li>/g)];
    const withDemo = cards.filter((m) => m[0].includes('data-demo="/ask"')).map((m) => m[1]);
    expect(withDemo).toEqual(["ask-boris"]);
  });
});

// The owner's approved wording of 2026-12-09: About and Contact follow the AI
// CV (S-17's "Hero follows the AI CV"); the site no longer says backend focus.
describe("About and Contact follow the AI CV", () => {
  it("about_opens_with_the_ai_cv_summary", async () => {
    const about = (await page("/")).html.match(/<section[^>]*id="about"[\s\S]*?<\/section>/)?.[0] ?? (await page("/")).html;
    const text = about.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ");
    expect(text).toContain("Software engineer building LLM applications and production backends in Python, Go, TypeScript and PostgreSQL, building for the web since 2022.");
    expect(text).toContain("I set up my projects' hosting, databases and tracing myself");
    expect((await page("/")).text).not.toContain("with a backend focus");
  });

  it("how_i_work_starts_with_spec_and_evals", async () => {
    const { text } = await page("/");
    expect(text).toMatch(/Spec before code[\s\S]*Evaluate before shipping[\s\S]*Model the domain before the endpoints/);
    expect(text).not.toContain("Measure the database");
    expect(text).not.toContain("Keep boundaries clear");
  });

  it("hero_first_highlight_is_the_ai_work_and_no_rust", async () => {
    const { positioning } = await import("@/data");
    expect(positioning.highlights[0]).toBe("LLM applications in production: a RAG agent with citations and a CI-gated eval set, live on this site, and the platform under it (model gateway, usage limits, tracing)");
    expect(positioning.highlights.join(" ")).not.toContain("Rust");
    expect((await page("/")).text).not.toMatch(/C\+\+ or Rust/);
  });

  it("contact_lede_names_ai_and_forward_deployed_roles_first", async () => {
    expect((await page("/")).text).toContain("Looking for AI engineer and forward deployed engineer roles, and also systems, backend and full-stack roles,");
  });
});
