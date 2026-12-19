// R-079 as amendments S-17 and S-18 change it: five CVs, the owner's accepted
// text of 2026-12-09, the AI and forward deployed one at /resume, the
// workspace's projects named and the workspace only their link (S-18); R-002 (S-17): the
// hero follows its headline; R-070: the crypto store is on no CV. The PDFs'
// one-page fit is checked where they are printed (scripts/print-cvs.mjs) and
// their addresses in tests/browser/cvs.spec.ts.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { positioning } from "@/data";
import { cvs } from "@/data/cvs";
import { page } from "../support/built-page";

const decode = (s: string) => s.replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&");
const headings = (html: string) => [...html.matchAll(/<h2 id="cv-[a-z-]+"[^>]*>([^<]+)<\/h2>/g)].map((m) => decode(m[1]));
const textOf = (html: string, attr: string) => decode(html.match(new RegExp(`<p[^>]*${attr}[^>]*>([\\s\\S]*?)</p>`))?.[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() ?? "");
const SECTIONS = ["Summary", "Skills", "Experience", "Projects", "Education", "Languages"];

describe("the five CVs (S-17)", () => {
  it("s17_resume_is_the_ai_cv_sections_in_order", async () => {
    const { html } = await page("/resume");
    expect(textOf(html, "data-headline")).toBe("Software Engineer · AI Engineer · Forward Deployed Engineer");
    expect(headings(html)).toEqual(SECTIONS);
  });

  it.each(cvs.filter((cv) => cv.slug !== "ai").map((cv) => [cv.path, cv.headline]))("s17_each_other_cv_has_its_page %s", async (path, headline) => {
    const { status, html } = await page(path);
    expect(status).toBe(200);
    expect(textOf(html, "data-headline")).toBe(headline);
    expect(headings(html)).toEqual(SECTIONS);
  });

  it("s17_every_cv_page_links_all_five_pdfs", async () => {
    for (const cv of cvs) {
      const files = [...(await page(cv.path)).html.matchAll(/data-cv-pdf="([^"]+)"/g)].map((m) => m[1]);
      expect(files, cv.path).toEqual(cvs.map((v) => v.file));
    }
  });

  it("s18_the_projects_are_the_owners_lists_in_order", () => {
    const titles = Object.fromEntries(cvs.map((cv) => [cv.slug, cv.projects.map((p) => p.title.split(":")[0])]));
    expect(titles).toEqual({
      ai: ["ask-boris", "evals and platform", "odoo-copilot", "Insightify"],
      systems: ["HTTP-Proxy", "Password-Manager", "Socket programming in C", "MindLockr", "platform"],
      backend: ["ask-boris", "platform", "odoo-copilot", "Insightify backend services"],
      "full-stack": ["The Ask feature, both sides", "odoo-copilot", "Insightify"],
      web: ["bok1c4.com", "odoo-copilot", "Insightify", "MindLockr"],
    });
    expect(cvs.find((cv) => cv.slug === "backend")?.also).toMatch(/^Password-Manager .* sales-report-system /);
    expect(cvs.find((cv) => cv.slug === "full-stack")?.also).toMatch(/^MindLockr /);
  });

  it("s19_no_cv_names_cross_shop", async () => {
    for (const cv of cvs) expect((await page(cv.path)).text, cv.path).not.toMatch(/cross-shop|SearchApi/i);
  });

  it("s19_odoo_copilot_is_marked_in_build_and_the_ai_cv_names_what_comes_next", async () => {
    for (const cv of cvs.filter((v) => v.slug !== "systems")) {
      const entry = cv.projects.find((p) => p.title.startsWith("odoo-copilot"));
      expect(entry?.rest, cv.slug).toContain("· In build ·");
    }
    const { html } = await page("/resume");
    const next = html.indexOf("Next in the same workspace:");
    expect(next).toBeGreaterThan(html.indexOf('data-cv-project="odoo-copilot'));
    expect(next).toBeLessThan(html.indexOf('data-cv-project="Insightify'));
    expect(html.slice(next, next + 600)).toMatch(/doc-intake[\s\S]*brief approved[\s\S]*incident-agent[\s\S]*brief in draft/);
  });

  it("s19_every_cv_names_the_hosting_used_and_aws_only_as_what_it_runs_under", () => {
    for (const cv of cvs) {
      const skills = cv.skills.map(([, v]) => v).join(" ");
      for (const provider of ["Azure (university)", "Railway", "Cloudflare"]) expect(skills, cv.slug).toContain(provider);
      // The owner has not used AWS directly ("We have not used AWS directly"): it appears only as where a platform runs.
      expect(skills.replace(/\((all )?on AWS\)/g, ""), cv.slug).not.toContain("AWS");
    }
  });

  it("s19_the_ai_full_stack_and_backend_summaries_say_the_owner_sets_up_hosting", () => {
    for (const slug of ["ai", "full-stack", "backend"]) {
      expect(cvs.find((cv) => cv.slug === slug)?.summary, slug).toContain("I set up my projects' hosting, databases and tracing myself");
    }
  });

  it("s18_no_workspace_entry_no_counts_and_none_of_the_four", async () => {
    for (const cv of cvs) {
      const { text } = await page(cv.path);
      expect(text, cv.path).not.toMatch(/portfolio-workspace: seven projects|\{counts\}|\d[\d,]* merged pull requests/);
      const listed = [...cv.projects.map((p) => `${p.title} ${p.rest}`), cv.also ?? ""].join(" ");
      expect(listed, cv.slug).not.toMatch(/toy_store|rpg-campaign-manager|rootkit|fp-arena/i);
    }
  });

  it("s17_fairphone_states_nothing_beyond_todays_experience", () => {
    const today = readFileSync("data/experience.ts", "utf8").toLowerCase();
    // About how the owner works, not about Fairphone's systems (S-17).
    const howHeWorks = new Set(["non-technical", "odoo-copilot"]);
    const terms = (line: string) =>
      (line.replace(/^\S+\s/, " ").match(/\d[\d.]*(?:\s?(?:µg|s|g))?|\b[A-Za-z]*[A-Z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*\b|\b[a-z]+-[a-z-]+\b|kgCO₂e/g) ?? []);
    const beyond: string[] = [];
    for (const cv of cvs) {
      for (const role of cv.experience.filter((r) => r.heading.includes("Fairphone"))) {
        for (const line of [role.meta ?? "", ...role.bullets]) {
          for (const term of terms(line)) if (!today.includes(term.toLowerCase()) && !howHeWorks.has(term)) beyond.push(`${cv.slug}: ${term}`);
        }
      }
    }
    expect(beyond).toEqual([]);
  });

  it("s17_snapsyncai_on_no_cv_and_insightify_marked_private", async () => {
    for (const cv of cvs) {
      const { text } = await page(cv.path);
      expect(text, cv.path).not.toMatch(/SnapSyncAi/i);
      if (/Insightify/.test(text)) expect(text, cv.path).toMatch(/Insightify[^.]*\(app private/);
    }
  });

  it("r070_no_crypto_store_on_any_cv", async () => {
    // "Cryptography" and libcrypto are skills, not the store (R-070).
    for (const cv of cvs) expect((await page(cv.path)).text, cv.path).not.toMatch(/crypto[- ]?(store|payments)|rust-store/i);
  });
});

describe("the hero follows the AI CV (R-002 as S-17 changes it)", () => {
  it("s17_the_heros_tagline_is_resumes_headline", async () => {
    const home = (await page("/")).text;
    expect(`${positioning.taglineLead} · ${positioning.taglineFocus}`).toBe("Software Engineer · AI Engineer · Forward Deployed Engineer");
    expect(home).toContain("AI Engineer · Forward Deployed Engineer");
    expect(home).toContain("For AI engineer and forward deployed engineer roles · also systems, backend and full-stack");
  });
});

// The owner's request of 2026-12-19, relayed: micro1 is the newest role, on
// the site's Experience and on every CV (naming micro1 approved 2026-12-18,
// workspace site P-023). Nothing claims a task was accepted.
describe("the micro1 role", () => {
  it("micro1_is_the_newest_role_in_experience", async () => {
    const { roles } = await import("@/data/experience");
    expect(roles[0].company).toBe("micro1");
    expect(roles[1].company).toBe("Fairphone");
    expect((await page("/")).text).toContain("Software Engineering Task Author, AI training (contract)");
  });

  it.each(cvs.map((cv) => [cv.slug, cv]))("micro1_is_the_first_role_on_the_%s_cv", async (_slug, cv) => {
    expect(cv.experience[0].heading).toBe("Software Engineering Task Author, AI training (contract) · micro1");
    expect(cv.experience[1].heading).toContain("Fairphone");
    expect((await page(cv.path)).text).toContain("· micro1");
  });

  it("the_tasks_projects_are_named_without_status", async () => {
    const { roles } = await import("@/data/experience");
    const line = "Built tasks from pull requests in Scalar (two), Lexical, JupyterLab, Cytoscape Web, Storyblok Monoblok, Jodit, Mozilla pdf.js, Apache Superset, Apache Airflow and react-jsonschema-form.";
    expect(roles[0].highlights[1]).toBe(line);
    for (const cv of cvs) expect(cv.experience[0].bullets[1]).toBe(line);
  });

  it("no_claim_that_a_task_was_accepted", async () => {
    const { roles } = await import("@/data/experience");
    const text = [...roles[0].highlights, ...cvs.flatMap((cv) => cv.experience[0].bullets)].join(" ");
    expect(text).not.toMatch(/accepted|approved|submitted|dropped|shipped tasks|\d+ tasks|#\d+/i);
  });
});
