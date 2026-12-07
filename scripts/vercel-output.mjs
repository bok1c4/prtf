// Packs the built folder `out/` into Vercel's Build Output format
// (`.vercel/output/`), so the workflow uploads exactly what was tested and
// Vercel builds nothing itself (ADR-0004 and ADR-0006 of the site's design;
// D-033). The overrides give every page its address without ".html" and
// the two images their type, as nginx.conf and the test server do (R-001).
//
//   node scripts/vercel-output.mjs [out] [.vercel/output]

import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

/** Files with no extension that are images. */
export const IMAGES = ["icon", "opengraph-image"];

function filesUnder(root, dir = root) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(root, path) : [relative(root, path).split(sep).join("/")];
  });
}

/**
 * The Build Output API configuration for a list of built files.
 * @param {string[]} files
 * @returns {{ version: number, routes: object[], overrides: Record<string, { path?: string, contentType?: string }> }}
 */
export function outputConfig(files) {
  /** @type {Record<string, { path?: string, contentType?: string }>} */
  const overrides = {};
  for (const file of files) {
    if (file.endsWith(".html") && file !== "index.html") {
      overrides[file] = { path: file.replace(/\.html$/, "").replace(/\/index$/, ""), contentType: "text/html; charset=utf-8" };
    }
    if (IMAGES.includes(file)) overrides[file] = { contentType: "image/png" };
  }
  return {
    version: 3,
    routes: [{ handle: "filesystem" }, { src: "/(.*)", dest: "/404", status: 404 }],
    overrides,
  };
}

export function pack(out = "out", target = join(".vercel", "output")) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(out, join(target, "static"), { recursive: true });
  const config = outputConfig(filesUnder(out));
  writeFileSync(join(target, "config.json"), JSON.stringify(config, null, 2) + "\n");
  return config;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const config = pack(process.argv[2], process.argv[3]);
  console.log(`packed ${Object.keys(config.overrides).length} overrides`);
}
