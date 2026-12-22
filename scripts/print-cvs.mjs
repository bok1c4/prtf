// Prints the five CVs to PDF from the built site, as a visitor's browser
// prints them, and fails if any is not exactly one A4 page (R-079 as
// amendment S-17 changes it). Run after `npm run build`, with Chromium
// installed (`npx playwright install chromium`):
//
//   node scripts/print-cvs.mjs out
//
// Each PDF is written into the built folder at the site's root, so the
// counts on the CV are the build's own.

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { pdfPages } from "../lib/build/pdf-pages.mjs";
import { serve } from "../tests/support/static-server.mjs";

// The same list as data/cvs.ts, kept here so this script needs no build step.
const ENGLISH_CVS = [
  { path: "/resume", file: "Boris_Nikolic_CV.pdf" },
  { path: "/resume/systems", file: "Boris_Nikolic_CV_Systems.pdf" },
  { path: "/resume/backend", file: "Boris_Nikolic_CV_Backend.pdf" },
  { path: "/resume/full-stack", file: "Boris_Nikolic_CV_Full_Stack.pdf" },
  { path: "/resume/web", file: "Boris_Nikolic_CV_Web.pdf" },
];

export const CVS = [...ENGLISH_CVS, ...ENGLISH_CVS.map(({ path, file }) => ({
  path: `/sr${path}`,
  file: file.replace(/\.pdf$/, "_SR.pdf"),
}))];

async function main(out = "out") {
  const server = await serve(out, 0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const failed = [];
  try {
    const page = await browser.newPage();
    for (const cv of CVS) {
      await page.goto(base + cv.path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const pdf = await page.pdf({ preferCSSPageSize: true, format: "A4" });
      writeFileSync(join(out, cv.file), pdf);
      const pages = pdfPages(pdf);
      console.log(`${cv.file}: ${pages} page${pages === 1 ? "" : "s"}`);
      if (pages !== 1) failed.push(`${cv.path} printed on ${pages} pages`);
    }
  } finally {
    await browser.close();
    server.close();
  }
  if (failed.length > 0) {
    console.error(`Each CV must fit one A4 page: ${failed.join("; ")}`);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) await main(process.argv[2]);
