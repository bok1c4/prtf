// R-074 (one list of other repositories, from ask-boris's pin file), R-017
// (their addresses, as changed by S-2) and R-068 (nothing but their listed
// files is read). T-29.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isIncluded, readPins } from "@/lib/build/repositories.mjs";
import { listRepositories, readRepositoryFile, repositoryAddress } from "@/lib/workspace/repositories";
import { fetchRepository } from "../../scripts/fetch-workspace.mjs";

const WORKSPACE = "tests/fixtures/workspace";
const REPOS = "tests/fixtures/repos";
const A = "a".repeat(40);

const pinFile = (entries: string) => `sources:\n  - kind: profile\n    path: ask-boris/sources/profile.md\n${entries}`;
const entry = (repository: string, commit = A, include = '["README.md"]') =>
  `  - kind: other_repository\n    repository: ${repository}\n    commit: "${commit}"\n    include: ${include}\n`;

function workspaceWith(pins: string): string {
  const dir = mkdtempSync(join(tmpdir(), "ws-"));
  mkdirSync(join(dir, "ask-boris/sources"), { recursive: true });
  writeFileSync(join(dir, "ask-boris/sources/sources.yaml"), pins);
  return dir;
}

describe("the pin file", () => {
  it("r074_only_other_repository_entries_in_order", () => {
    const pins = readPins(readFileSync(join(WORKSPACE, "ask-boris/sources/sources.yaml"), "utf8"));
    expect(pins.map((p) => [p.repository, p.name, p.slug])).toEqual([
      ["bok1c4/cross-shop", "cross-shop", "cross-shop"],
      ["bok1c4/HTTP-Proxy", "HTTP-Proxy", "http-proxy"],
      ["bok1c4/PGPKeyTypeDetector", "PGPKeyTypeDetector", "pgpkeytypedetector"],
      ["bok1c4/website-scraper", "website-scraper", "website-scraper"],
      ["bok1c4/Message-Queue", "Message-Queue", "message-queue"],
    ]);
    expect(pins[0].commit).toBe("1".repeat(40));
    expect(pins[0].include).toEqual(["README.md", "LEARNINGS.md", "docs/**/*.md"]);
  });

  it("r074_a_pin_that_is_not_exact_fails_the_build", () => {
    expect(() => readPins(pinFile(entry("bok1c4/x", "abc1234")))).toThrow(/full commit id/);
    expect(() => readPins(pinFile(entry("bok1c4/x", A, "[]")))).toThrow(/include patterns/);
    expect(() => readPins(pinFile(entry("not a repository")))).toThrow(/owner\/name/);
    expect(() => readPins("other: 1\n")).toThrow(/sources/);
  });

  it("r074_include_patterns_as_the_pin_file_means_them", () => {
    const patterns = ["README.md", "LEARNINGS.md", "docs/**/*.md"];
    for (const yes of ["README.md", "LEARNINGS.md", "docs/notes.md", "docs/deep/More.md"]) expect(isIncluded(yes, patterns)).toBe(true);
    for (const no of ["NOTLISTED.md", "src/main.go", "docs/notes.txt", "sub/README.md", "README.mdx"]) expect(isIncluded(no, patterns)).toBe(false);
  });
});

describe("the listed repositories", () => {
  const repos = listRepositories(WORKSPACE, REPOS);

  it("r074_the_other_projects_are_exactly_the_pins", () => {
    expect(repos.map((r) => r.repository)).toEqual(["bok1c4/cross-shop", "bok1c4/HTTP-Proxy", "bok1c4/PGPKeyTypeDetector", "bok1c4/website-scraper", "bok1c4/Message-Queue"]);
  });

  it("r068_only_listed_markdown_files_readme_first", () => {
    expect(repos[0].files).toEqual(["README.md", "LEARNINGS.md", "docs/deep/More.md", "docs/notes.md"]);
    expect(repos[1].files).toEqual(["README.md"]);
    expect(() => readRepositoryFile(REPOS, repos[0], "NOTLISTED.md")).toThrow(/not a file the site shows/);
    expect(readRepositoryFile(REPOS, repos[0], "docs/notes.md")).toContain("Fixture notes");
  });

  it("r017_addresses_are_the_slug_and_the_lower_case_path", () => {
    expect(repositoryAddress("cross-shop", "README.md")).toBe("/projects/cross-shop/docs/readme");
    expect(repositoryAddress("cross-shop", "docs/deep/More.md")).toBe("/projects/cross-shop/docs/docs/deep/more");
  });

  it("r017_a_slug_never_equals_a_workspace_project", () => {
    const ws = workspaceWith(pinFile(entry("bok1c4/Platform")));
    expect(() => listRepositories(ws, REPOS)).toThrow(/would take the address \/projects\/platform/);
    const tokos = workspaceWith(pinFile(entry("bok1c4/tokos-admin-panel")));
    expect(() => listRepositories(tokos, REPOS)).toThrow(/would take the address/);
  });

  it("r017_two_repositories_never_share_a_slug", () => {
    const ws = workspaceWith(pinFile(entry("bok1c4/cross-shop") + entry("other/Cross-Shop")));
    expect(() => listRepositories(ws, REPOS)).toThrow(/share \/projects\/cross-shop/);
  });

  it("r074_a_pinned_repository_that_was_not_fetched_fails_the_build", () => {
    const ws = workspaceWith(pinFile(entry("bok1c4/missing")));
    expect(() => listRepositories(ws, REPOS)).toThrow(/was not fetched/);
  });

  it("r074_no_pin_file_means_no_other_repositories", () => {
    expect(listRepositories(mkdtempSync(join(tmpdir(), "ws-")), REPOS)).toEqual([]);
  });
});

describe("fetching a repository at its pin", () => {
  const git = (args: string[], cwd: string) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

  function origin() {
    const dir = mkdtempSync(join(tmpdir(), "origin-"));
    git(["init", "-q", "-b", "main"], dir);
    git(["config", "user.email", "test@example.invalid"], dir);
    git(["config", "user.name", "test"], dir);
    git(["config", "uploadpack.allowAnySHA1InWant", "true"], dir);
    const commit = (files: Record<string, string>) => {
      for (const [path, text] of Object.entries(files)) {
        mkdirSync(join(dir, path, ".."), { recursive: true });
        writeFileSync(join(dir, path), text);
      }
      git(["add", "-A"], dir);
      git(["commit", "-q", "-m", "c"], dir);
      return git(["rev-parse", "HEAD"], dir);
    };
    return { url: `file://${dir}`, commit };
  }

  const pin = (commit: string) => ({ repository: "bok1c4/example", name: "example", slug: "example", commit, include: ["README.md", "docs/**/*.md"] });

  it("r074_keeps_only_the_listed_files_and_no_git_folder", () => {
    const o = origin();
    const sha = o.commit({ "README.md": "# one\n", "docs/a.md": "# a\n", "docs/b.txt": "b", "src/x.c": "int x;" });
    const dir = mkdtempSync(join(tmpdir(), "repo-"));
    expect(fetchRepository(pin(sha), dir, o.url)).toEqual(["README.md", "docs/a.md"]);
    expect(existsSync(join(dir, "docs/b.txt"))).toBe(false);
    expect(existsSync(join(dir, "src/x.c"))).toBe(false);
    expect(existsSync(join(dir, ".git"))).toBe(false);
  });

  it("r074_a_pin_that_moves_shows_the_new_commits_readme", () => {
    const o = origin();
    const first = o.commit({ "README.md": "# first\n" });
    const second = o.commit({ "README.md": "# second\n" });
    const dir = mkdtempSync(join(tmpdir(), "repo-"));
    fetchRepository(pin(first), dir, o.url);
    expect(readFileSync(join(dir, "README.md"), "utf8")).toBe("# first\n");
    fetchRepository(pin(second), dir, o.url);
    expect(readFileSync(join(dir, "README.md"), "utf8")).toBe("# second\n");
  });

  it("r074_a_repository_that_cannot_be_fetched_fails_the_build", () => {
    const o = origin();
    o.commit({ "README.md": "# one\n" });
    const dir = mkdtempSync(join(tmpdir(), "repo-"));
    expect(() => fetchRepository(pin("b".repeat(40)), dir, o.url)).toThrow(/could not be fetched/);
    const noReadme = origin();
    const sha = noReadme.commit({ "docs/a.md": "# a\n" });
    expect(() => fetchRepository(pin(sha), dir, noReadme.url)).toThrow(/no README.md/);
  });
});
