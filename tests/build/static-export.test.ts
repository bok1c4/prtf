// R-001 (existing pages stay) and R-060 (the site runs no server code),
// checked on the built folder `out/`. Run `npm run build` first; CI does.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "@/next.config";
import { resolveRequest } from "../support/static-server.mjs";

const OUT = join(process.cwd(), "out");

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

describe("the built site", () => {
  it("exists: run `npm run build` before these tests", () => {
    expect(existsSync(OUT)).toBe(true);
  });

  it("r060_site_is_exported_as_static_files", () => {
    expect(nextConfig.output).toBe("export");
  });

  it("r060_build_output_holds_no_server_code", () => {
    const scripts = filesUnder(OUT)
      .map((file) => relative(OUT, file))
      .filter((file) => /\.(c|m)?js$/.test(file));
    // Scripts may exist only as browser bundles under _next/static.
    expect(scripts.filter((file) => !file.startsWith("_next/static/"))).toEqual([]);
    expect(existsSync(join(OUT, "api"))).toBe(false);
  });

  it.each([
    ["/", "index.html"],
    ["/resume", "resume.html"],
    ["/Boris_Nikolic_CV.pdf", "Boris_Nikolic_CV.pdf"],
    ["/robots.txt", "robots.txt"],
    ["/sitemap.xml", "sitemap.xml"],
    ["/icon", "icon"],
    ["/opengraph-image", "opengraph-image"],
  ])("r001_existing_address_answers %s", async (address, file) => {
    const found = await resolveRequest(OUT, address);
    expect(found).toEqual({ file: join(OUT, file), status: 200 });
  });

  it("r001_home_keeps_its_sections_and_drops_the_three_removed", () => {
    const home = readFileSync(join(OUT, "index.html"), "utf8");
    for (const id of ["work", "experience", "about", "contact"]) {
      expect(home, `section #${id}`).toContain(`id="${id}"`);
    }
    for (const id of ["capabilities", "ai", "homelab", "portfolio"]) {
      expect(home, `section #${id}`).not.toContain(`id="${id}"`);
    }
    // The introduction: the hero with the shell.
    expect(home).toContain('id="terminal-input"');
  });

  it("r001_icon_and_sharing_image_are_made_at_build", () => {
    for (const name of ["icon", "opengraph-image"]) {
      const head = readFileSync(join(OUT, name)).subarray(0, 8);
      expect(head.toString("hex"), name).toBe("89504e470d0a1a0a"); // PNG signature
    }
  });
});

describe("hosting settings", () => {
  it("r001_icon_and_sharing_image_are_served_as_png", () => {
    // The two files have no extension; vercel.json gives them their type,
    // as nginx.conf does for the Docker image.
    const config = JSON.parse(readFileSync(join(process.cwd(), "vercel.json"), "utf8"));
    for (const source of ["/icon", "/opengraph-image"]) {
      const rule = config.headers.find((h: { source: string }) => h.source === source);
      expect(rule?.headers).toContainEqual({ key: "Content-Type", value: "image/png" });
    }
  });
});
