// Serves a folder of built static files the way the site is served in
// production and in the Docker image: `/resume` is `resume.html`, a folder
// answers with its `index.html`, and anything else is `404.html` with
// status 404. Used by the tests; it has no dependencies.
//
//   node tests/support/static-server.mjs [folder] [port]

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".json": "application/json",
  ".js": "text/javascript",
  ".css": "text/css",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

/** Files with no extension that are images: the icon and the sharing image. */
const EXTENSIONLESS = { icon: "image/png", "opengraph-image": "image/png" };

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

/**
 * Which file answers a request path, and with which status. Returns null
 * for a path that tries to leave the folder.
 */
export async function resolveRequest(root, urlPath) {
  const base = resolve(root);
  let path;
  try {
    path = decodeURIComponent(urlPath.split("?")[0]);
  } catch {
    return null;
  }
  const target = normalize(join(base, path));
  if (target !== base && !target.startsWith(base + sep)) return null;
  for (const candidate of [target, `${target}.html`, join(target, "index.html")]) {
    if (await isFile(candidate)) return { file: candidate, status: 200 };
  }
  return { file: join(base, "404.html"), status: 404 };
}

export function contentType(file) {
  const name = file.split(sep).pop() ?? "";
  return TYPES[extname(name)] ?? EXTENSIONLESS[name] ?? "application/octet-stream";
}

export function serve(root, port) {
  const server = createServer(async (request, response) => {
    const found = await resolveRequest(root, request.url ?? "/");
    if (!found) {
      response.writeHead(400).end();
      return;
    }
    try {
      const body = await readFile(found.file);
      response.writeHead(found.status, { "Content-Type": contentType(found.file) });
      response.end(body);
    } catch {
      response.writeHead(found.status).end();
    }
  });
  return new Promise((done) => server.listen(port, "127.0.0.1", () => done(server)));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const root = process.argv[2] ?? "out";
  const port = Number(process.argv[3] ?? 4173);
  await serve(root, port);
  console.log(`serving ${root} on http://127.0.0.1:${port}`);
}
