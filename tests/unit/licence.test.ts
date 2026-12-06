// R-023: the site's repository carries the MIT licence for its code, and
// says that the owner's texts, CV and images are not covered.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const licence = readFileSync(join(process.cwd(), "LICENSE"), "utf8");

describe("licence", () => {
  it("r023_licence_is_mit", () => {
    expect(licence.startsWith("MIT License\n")).toBe(true);
    expect(licence).toContain('THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND');
  });

  it("r023_licence_leaves_out_the_owners_content", () => {
    const tail = licence.split("SOFTWARE.\n").pop() ?? "";
    expect(tail).toContain("does not cover");
    expect(tail).toContain("texts, CV and images");
  });
});
