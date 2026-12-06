// Test support, not a requirement: reads a page of the built site as the
// server would answer its address, and its text without tags.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { resolveRequest } from "./static-server.mjs";

export const OUT = join(process.cwd(), "out");

export async function page(address: string): Promise<{ status: number; html: string; text: string }> {
  const found = await resolveRequest(OUT, address);
  if (!found) throw new Error(`bad address ${address}`);
  const html = readFileSync(found.file, "utf8");
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const text = body.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;|&#x3C;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ");
  return { status: found.status, html, text };
}
