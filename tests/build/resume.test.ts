// R-079 (S-2): the CV is one A4 page, in this order: the name and the
// hero's role line, a summary, Experience, Selected projects, skills,
// Education. R-070: the crypto store is on no page.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { positioning } from "@/data";
import { page } from "../support/built-page";

const decode = (s: string) => s.replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&");
const headings = (html: string) => [...html.matchAll(/<h2 id="resume-[a-z-]+"[^>]*>([^<]+)<\/h2>/g)].map((m) => decode(m[1]));
const textOf = (html: string, attr: string) => decode(html.match(new RegExp(`<p[^>]*${attr}[^>]*>([\\s\\S]*?)</p>`))?.[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() ?? "");

describe("the CV", () => {
  it("r079_sections_in_order", async () => {
    expect(headings((await page("/resume")).html)).toEqual(["Summary", "Experience", "Selected projects", "Skills", "Education & languages"]);
  });

  it("r079_headline_is_the_heros_role_line", async () => {
    const cv = (await page("/resume")).html;
    const home = (await page("/")).html;
    expect(textOf(cv, "data-role-line")).toBe(positioning.roleLine);
    expect(textOf(cv, "data-role-line")).toBe(textOf(home, "data-role-line"));
    expect(textOf(cv, "data-headline")).toBe(`${positioning.taglineLead} · ${positioning.taglineFocus}`);
  });

  it("r079_selected_projects_start_with_ask_boris_evals_platform", async () => {
    const names = [...(await page("/resume")).html.matchAll(/data-cv-project="([^"]+)"/g)].map((m) => m[1]);
    expect(names.slice(0, 3)).toEqual(["ask-boris", "evals", "platform"]);
    expect(names.length).toBeGreaterThanOrEqual(4);
    expect(names.length).toBeLessThanOrEqual(5);
  });

  it.each(["ask-boris", "evals", "platform"])("r079_phase_is_the_phase_on_the_project_page %s", async (project) => {
    const cv = (await page("/resume")).html;
    const onCv = cv.match(new RegExp(`data-cv-project="${project}" data-phase="([^"]*)"`))?.[1];
    const onPage = (await page(`/projects/${project}`)).html.match(/data-phase[^>]*>[\s\S]*?<strong[^>]*>([^<]+)<\/strong>/)?.[1];
    // A STATUS.md without a phase (the fixture's ask-boris) reads as such on both.
    expect(onCv).toBe(onPage ?? "");
    if (!onPage) expect(cv).toMatch(new RegExp(`data-cv-project="${project}"[^>]*>[\\s\\S]*?phase could not be read`));
  });

  it("r070_no_crypto_store_on_the_cv", async () => {
    const { text } = await page("/resume");
    expect(text).not.toMatch(/crypto|rust-store/i);
  });

  it("r079_the_pdf_is_one_page", () => {
    const pdf = readFileSync(join(process.cwd(), "public", "Boris_Nikolic_CV.pdf"), "latin1");
    expect(pdf.match(/\/Type\s*\/Page(?![a-z])/g)?.length).toBe(1);
  });
});
