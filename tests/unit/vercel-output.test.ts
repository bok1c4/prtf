// R-001 (existing addresses answer) and R-024 (what is deployed is what was
// tested): the built folder is packed for Vercel with every page at its
// address without ".html", the images as PNG, and unknown addresses as 404.
import { describe, expect, it } from "vitest";
import { outputConfig } from "@/scripts/vercel-output.mjs";

const config = outputConfig(["index.html", "resume.html", "404.html", "projects.html", "projects/evals.html", "projects/evals/docs/brief.html", "icon", "opengraph-image", "Boris_Nikolic_CV.pdf", "_next/static/x.js"]);

describe("packing for Vercel", () => {
  it("r001_pages_answer_without_html", () => {
    expect(config.overrides["resume.html"]).toEqual({ path: "resume", contentType: "text/html; charset=utf-8" });
    expect(config.overrides["projects/evals/docs/brief.html"].path).toBe("projects/evals/docs/brief");
    expect(config.overrides["index.html"]).toBeUndefined();
  });

  it("r001_images_are_png", () => {
    expect(config.overrides.icon).toEqual({ contentType: "image/png" });
    expect(config.overrides["opengraph-image"]).toEqual({ contentType: "image/png" });
  });

  it("r001_unknown_address_is_the_404_page_with_404", () => {
    expect(config.overrides["404.html"].path).toBe("404");
    expect(config.routes).toEqual([{ handle: "filesystem" }, { src: "/(.*)", dest: "/404", status: 404 }]);
  });

  it("r024_other_files_are_served_as_they_are", () => {
    expect(config.overrides["Boris_Nikolic_CV.pdf"]).toBeUndefined();
    expect(config.overrides["_next/static/x.js"]).toBeUndefined();
  });
});
