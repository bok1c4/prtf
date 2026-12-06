// Test support, not a requirement: the local server the tests use must
// answer addresses the way production does, or the other tests prove
// nothing.
import { mkdtemp, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { contentType, resolveRequest } from "../support/static-server.mjs";

let root: string;

beforeAll(async () => {
  root = await mkdtemp(join(tmpdir(), "static-"));
  await writeFile(join(root, "index.html"), "home");
  await writeFile(join(root, "resume.html"), "resume");
  await writeFile(join(root, "404.html"), "not found");
  await writeFile(join(root, "icon"), "png");
  await mkdir(join(root, "projects"));
  await writeFile(join(root, "projects", "index.html"), "projects");
});

describe("static server used by the tests", () => {
  it("serves a page without its .html", async () => {
    const found = await resolveRequest(root, "/resume");
    expect(found).toEqual({ file: join(root, "resume.html"), status: 200 });
  });

  it("serves a folder's index", async () => {
    expect((await resolveRequest(root, "/projects"))?.file).toBe(join(root, "projects", "index.html"));
    expect((await resolveRequest(root, "/"))?.file).toBe(join(root, "index.html"));
  });

  it("answers an unknown address with 404.html and status 404", async () => {
    expect(await resolveRequest(root, "/nothing")).toEqual({ file: join(root, "404.html"), status: 404 });
  });

  it("does not leave the folder", async () => {
    expect(await resolveRequest(root, "/../../etc/passwd")).toBeNull();
    expect(await resolveRequest(root, "/%2e%2e/%2e%2e/etc/passwd")).toBeNull();
  });

  it("gives the icon an image type", () => {
    expect(contentType(join(root, "icon"))).toBe("image/png");
    expect(contentType(join(root, "resume.html"))).toBe("text/html; charset=utf-8");
  });
});
