// The number of pages of a PDF, read from its page objects. Enough for the
// PDFs Chromium prints; used to hold each CV to one A4 page (R-079, S-17).

/** @param {Buffer | string} pdf */
export function pdfPages(pdf) {
  const text = typeof pdf === "string" ? pdf : pdf.toString("latin1");
  return text.match(/\/Type\s*\/Page(?![a-z])/g)?.length ?? 0;
}
