// R-001 and R-079 as amendment S-17 changes it: the five CVs' PDFs, printed
// from the build by scripts/print-cvs.mjs (run before these tests), answer
// at their addresses, and /resume links each of them.
import { expect, test } from "@playwright/test";

const FILES = ["Boris_Nikolic_CV.pdf", "Boris_Nikolic_CV_Systems.pdf", "Boris_Nikolic_CV_Backend.pdf", "Boris_Nikolic_CV_Full_Stack.pdf", "Boris_Nikolic_CV_Web.pdf"];

for (const language of ["en", "sr"]) {
  test(`all five ${language} CV downloads answer`, async ({ page, request }) => {
    await page.goto(language === "sr" ? "/sr/resume" : "/resume");
    const files = language === "sr" ? FILES.map((file) => file.replace(/\.pdf$/, "_SR.pdf")) : FILES;
    const linked = await page.locator("[data-cv-pdf]").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    expect(linked).toEqual(files.map((file) => `/${file}`));
    for (const file of files) {
      const response = await request.get(`/${file}`);
      expect(response.status(), file).toBe(200);
      expect(response.headers()["content-type"], file).toContain("pdf");
      expect((await response.body()).subarray(0, 5).toString(), file).toBe("%PDF-");
    }
  });
}
