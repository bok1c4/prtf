// Turns a workspace document into page content (R-010 to R-014, R-064).
//
// - The whole file is shown; raw HTML in it is shown as its characters and
//   never passed through, so nothing in a document can run (R-010, R-064).
// - Headings get GitHub-style anchors, so `file.md#heading` links work.
// - A link to another file of the workspace leads to that file's page when
//   it is a document, and to the file on GitHub at the built commit when it
//   is not (R-013). A link with any scheme but http, https or mailto is
//   shown as text. An image is shown as a link to it, so a page loads
//   nothing from another host (R-067).
// - `D-NNN` and `C-NNN` in running text link to their row on the decisions
//   or contracts page, when the register has that row (R-014).
// - A Mermaid block stays a code block marked `language-mermaid`; it is
//   drawn in the browser (R-012; ADR-0005).

import type { Element, Root as HastRoot, Text as HastText } from "hast";
import type { Link, Parent, PhrasingContent, Root, RootContent, Text } from "mdast";
import { posix } from "node:path";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit, SKIP } from "unist-util-visit";

export const REPOSITORY_URL = "https://github.com/bok1c4/portfolio-workspace";
const ID = /\b([DC])-(\d{3})\b/g;
const SAFE_SCHEMES = ["http:", "https:", "mailto:"];

export type RenderContext = {
  /** Path of the file being rendered, from the workspace's root. */
  file: string;
  /** The built commit, for links to GitHub. */
  commit: string;
  /** Address of each document, by its path from the workspace's root. */
  addresses: Map<string, string>;
  /** Decision and contract IDs that have a row in their register, e.g. "D-047". */
  knownIds: Set<string>;
  /** Paths of files and folders that exist in the workspace. */
  exists: (path: string) => boolean;
  /** The repository on GitHub the file is in, when it is not the workspace. */
  repositoryUrl?: string;
};

/** The ID of a register row's anchor on its page: "D-047" becomes "d-047". */
export function idAnchor(id: string): string {
  return id.toLowerCase();
}

/** The address an ID links to: its row on the decisions or contracts page. */
export function idAddress(id: string): string {
  return `/system/docs/${id.startsWith("D") ? "decisions" : "contracts"}#${idAnchor(id)}`;
}

/** Where a link in a document leads, or null when it must be shown as text. */
export function rewriteUrl(url: string, context: RenderContext): string | null {
  if (url.startsWith("#")) return url;
  const scheme = url.match(/^([a-z][a-z0-9+.-]*:)/i)?.[1]?.toLowerCase();
  if (scheme) return SAFE_SCHEMES.includes(scheme) ? url : null;
  if (url.startsWith("//")) return null;
  const [pathPart, anchor] = url.split("#", 2);
  const fromRoot = pathPart.startsWith("/")
    ? posix.normalize(pathPart.slice(1))
    : posix.normalize(posix.join(posix.dirname(context.file), decodeURI(pathPart)));
  if (fromRoot.startsWith("..")) return null;
  const hash = anchor ? `#${anchor}` : "";
  const target = fromRoot.replace(/\/$/, "");
  const page = context.addresses.get(target);
  if (page) return page + hash;
  const kind = target === "." || !context.exists(target) || !/\.[a-z0-9]+$/i.test(target) ? "tree" : "blob";
  const path = target === "." ? "" : `/${target}`;
  return `${context.repositoryUrl ?? REPOSITORY_URL}/${kind}/${context.commit}${path}${hash}`;
}

function linkIds(text: string, context: RenderContext): PhrasingContent[] {
  const parts: PhrasingContent[] = [];
  let last = 0;
  for (const match of text.matchAll(ID)) {
    const id = match[0];
    if (!context.knownIds.has(id)) continue;
    if (match.index > last) parts.push({ type: "text", value: text.slice(last, match.index) });
    parts.push({ type: "link", url: idAddress(id), children: [{ type: "text", value: id }] });
    last = match.index + id.length;
  }
  if (parts.length === 0) return [{ type: "text", value: text }];
  if (last < text.length) parts.push({ type: "text", value: text.slice(last) });
  return parts;
}

function remarkWorkspace(context: RenderContext) {
  return (tree: Root) => {
    // Raw HTML becomes text: shown, never run.
    visit(tree, "html", (node, index, parent) => {
      if (!parent || index === undefined) return;
      const text: Text = { type: "text", value: node.value };
      const inline = parent.type === "paragraph" || parent.type === "heading" || parent.type === "tableCell" || parent.type === "link" || parent.type === "emphasis" || parent.type === "strong" || parent.type === "delete";
      (parent.children as RootContent[])[index] = inline ? text : { type: "paragraph", children: [text] };
    });
    // Images become links to the image; an image that is already a link's
    // text, such as a badge, becomes its alt text, since a link inside a
    // link would leave the outer one empty (R-025).
    visit(tree, "image", (node, index, parent) => {
      if (!parent || index === undefined) return;
      const text: Text = { type: "text", value: node.alt || node.url };
      const link: Link = { type: "link", url: node.url, children: [text] };
      (parent.children as RootContent[])[index] = parent.type === "link" ? text : link;
    });
    // Links: rewritten, or shown as text.
    visit(tree, ["link", "definition"], (node) => {
      const target = node as Link;
      const url = rewriteUrl(target.url, context);
      if (url === null) {
        target.url = "";
        (target as unknown as { data: object }).data = { hName: "span" };
      } else {
        target.url = url;
      }
    });
    // Register IDs in running text, not inside a link or code.
    visit(tree, "text", (node, index, parent: Parent | undefined) => {
      if (!parent || index === undefined || parent.type === "link" || parent.type === "linkReference") return;
      const parts = linkIds(node.value, context);
      if (parts.length === 1) return;
      parent.children.splice(index, 1, ...(parts as RootContent[]));
      return [SKIP, index + parts.length];
    });
  };
}

/**
 * Gives a register row whose first cell is an ID, e.g. D-047, the anchor
 * d-047, and puts every table in its own scrolling box (R-061).
 */
function rehypeTables() {
  return (tree: HastRoot) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "tr") return;
      const first = node.children.find((child): child is Element => child.type === "element");
      const text = first?.children.find((child): child is HastText => child.type === "text")?.value.trim();
      if (text && /^[DC]-\d{3}$/.test(text)) node.properties = { ...node.properties, id: idAnchor(text) };
    });
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName !== "table" || !parent || index === undefined) return;
      // Focusable and named, so a table wider than the page can be scrolled
      // from the keyboard (R-025, R-062).
      parent.children[index] = { type: "element", tagName: "div", properties: { className: ["table-box"], tabIndex: 0, role: "region", ariaLabel: "Table" }, children: [node] };
      return SKIP;
    });
  };
}

export function renderMarkdown(source: string, context: RenderContext): string {
  return String(
    unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkWorkspace, context)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeTables)
      .use(rehypeStringify)
      .processSync(source),
  );
}

/** The IDs that have a row in DECISIONS.md or CONTRACTS.md. */
export function registerIds(...registers: string[]): Set<string> {
  const ids = new Set<string>();
  for (const text of registers) {
    for (const line of text.split("\n")) {
      const id = line.match(/^\|\s*([DC]-\d{3})\s*\|/)?.[1];
      if (id) ids.add(id);
    }
  }
  return ids;
}
