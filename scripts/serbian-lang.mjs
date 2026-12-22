// Runs after every build (`postbuild`): declares the Serbian pages' language
// in the files themselves, so a reader without scripts gets it (R-083). The
// root layout is shared by both languages and writes lang="en".
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const files = [
  join(out, "sr.html"),
  ...(existsSync(join(out, "sr")) ? readdirSync(join(out, "sr"), { recursive: true }) : [])
    .filter((name) => name.endsWith(".html"))
    .map((name) => join(out, "sr", name)),
];
for (const file of files) {
  const html = readFileSync(file, "utf8");
  const changed = html.replace(/<html lang="en"/, '<html lang="sr-Latn"');
  if (changed === html && !html.includes('<html lang="sr-Latn"')) throw new Error(`${file}: no language to change`);
  writeFileSync(file, changed);
}
console.log(`Serbian pages: ${files.length} declared sr-Latn`);
