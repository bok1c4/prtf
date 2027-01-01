# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A personal portfolio site in English and Serbian (`/sr`) with a blog. All content is hardcoded in `data/`; the ten CVs (five per language, `data/cvs.ts` and `data/cvs-sr.ts`) are printed to PDF from the built site at every build. There is no CMS, API, or database.

## Portfolio workspace

This site is the `site` project of the public repository `bok1c4/portfolio-workspace` (decision D-037 there). That repository's `site/` folder holds the approved brief, spec and design: `site/BRIEF.md` says why, `site/SPEC.md` says what (requirements `R-001` to `R-087`; amendments S-20 to S-25 describe the site as it is now), `site/docs/design.md` and `site/docs/adr/` say how, and `site/OPEN_QUESTIONS.md` holds what is not known. Read them before changing what the site does.

- **Where each thing is decided.** The workspace's `site/` decides what the site does and why. This repository holds the code, the tests, and the files that say how to work on it and where each statement about the owner comes from (`CONTENT_REVIEW.md`, `PROJECT_ARCHITECTURE.md`). Where the two disagree, the spec wins and the file here is corrected in the same pull request.
- **Spec first.** Code that no requirement asks for is not written. A change of behaviour is a change to the spec first, approved by the owner.
- **Tests name their requirement**, in the test's name or a comment at the top of the file: `r007_unreadable_status_is_said`. Test support code says that it proves no requirement.
- **Tasks.** The build follows the task list at the end of `site/docs/design.md` (`T-01` to `T-28`), one pull request per task.
- **Commits** for this work use the workspace's format, `<type>: <summary>` with the requirements in a footer (`Refs: R-005, T-07`). The `content:` prefix stays for copy changes.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** via `@import "tailwindcss"` in `app/globals.css` (no `tailwind.config`, no shadcn/ui)
- **Bun** for local development; **npm + Node LTS** inside Docker
- `next/font/local` with the fonts kept in `app/fonts/` (JetBrains Mono for headings and labels, Hanken Grotesk for running text, Carlito renamed "Resume Sans" for the printed CV only; sources and licences in `app/fonts/README.md`), so a build fetches no font, `next/og` for the Open Graph image and favicon, `@vercel/analytics`

## Commands

```bash
bun install                      # install dependencies
bun run dev                      # start dev server
bun run build                    # production build
bun run start                    # start production server
bun run lint                     # run ESLint (next lint)
bun run typecheck                # type check (tsc --noEmit)
bun run test                     # unit and build tests (Vitest, tests/unit/ and tests/build/)
bun run test:browser             # browser tests (Playwright, tests/browser/), on out/
rm -rf .next && bun run build    # clean rebuild
```

`npm run build` first runs `scripts/fetch-workspace.mjs` (`prebuild`), which fetches the public repository `bok1c4/portfolio-workspace` with Git into `.workspace/` at fixed commits and writes `.workspace/manifest.json`; the built site states those commits at `/build.json`. Set `WORKSPACE_DIR=<folder>` to build from a local folder instead, with no network, and `RESULTS_DIR=<folder>` with it to use a folder as the results root, and `REPOS_DIR=<folder>` for the other repositories (tests: `WORKSPACE_DIR=tests/fixtures/workspace RESULTS_DIR=tests/fixtures/results METRICS_DIR=tests/fixtures/metrics REPOS_DIR=tests/fixtures/repos npm run build`); `WORKSPACE_COMMIT` and `RESULTS_COMMIT` pin the commits. The owner's other public repositories are the `other_repository` entries of `ask-boris/sources/sources.yaml` in the workspace (R-074, C-015): the fetch script fetches each at its pinned commit into `.workspace/repos/<name>/`, keeping only the files its `include` patterns match, and a repository that cannot be fetched fails the build; `lib/workspace/repositories.ts` lists them. `tests/fixtures/repos/` holds five made-up repositories that the fixture workspace's pin file names. Published eval results (contract C-010) are read only by `lib/workspace/results.ts`: it checks every file against the contract's schema from the workspace copy, and reads result files from the results branch in batches, since that branch is fetched without file contents. `tests/fixtures/results/` holds a results root with every case the spec names, the broken ones included; `tests/fixtures/workspace/evals/contracts/` is a copy of the contract's schema and examples, which a test compares with the real one after a real build.

`npm` works the same way (`npm ci`, `npm run build`, `npm test`); CI uses npm and `package-lock.json`.

CI and deploys are one workflow, `.github/workflows/site.yml`; its rules are at its top and `tests/unit/workflow.test.ts` holds them. Jobs: `test` (lint, type check, build from the fixture workspace, unit, build and browser tests) on every pull request and push to `main`; `verify` (build from the real workspace, the accessibility check on real pages in `tests/browser/real-pages.spec.ts`, then `scripts/vercel-output.mjs` packs `out/` for Vercel); `deploy` (main only, environment `Production`) and `preview` (pull requests from this repository's branches, environment `Preview`, which needs the owner's approval for every run: check first whether the pull request changes `.github/`). Only `deploy` and `preview` hold the Vercel token, and they run none of this repository's code: they upload the files `verify` built. `vercel.json` turns off Vercel's own deploys from Git. A timer every 3 hours (`changed` job, `scripts/timer-decision.mjs`) compares the live `/build.json` with the workspace and builds only when the workspace moved on. Start a deploy by hand with "Run workflow" on the Actions page. Page scores (R-026): `verify` measures the build with `scripts/measure-pages.mjs` (Lighthouse, mobile settings, middle of three runs, on `/`, `/projects` and `/system/docs/decisions`), builds again with the history from the branch `site-metrics` plus the new measurement (`lib/metrics.ts` reads `METRICS_DIR`, default `.metrics`), and `deploy` adds the measurement to `site-metrics` after a successful upload; that write is the only write permission any job has. They show on `/projects/site`. Tests build with `METRICS_DIR=tests/fixtures/metrics`.

`postbuild` runs `scripts/serbian-lang.mjs`, which writes `lang="sr-Latn"` into the Serbian pages: both languages share one root layout, so without it they would say `en` until scripts run (R-083). `NEXT_PUBLIC_KIBNET_URL=<address>` at build time turns on the studio link; without it the link reads "Coming soon" (R-085). The `verify` job sets it to `https://kibnet.rs`, so the published site links the studio; the `test` job sets none.

Print the ten CVs into the built folder after a build (Chromium from `npx playwright install chromium`); it fails if any is not one A4 page:

```bash
node scripts/print-cvs.mjs out
```

The `dev` script prefixes `NODE_OPTIONS=--no-experimental-webstorage` using POSIX env syntax. `bun run dev` handles that on every OS; `npm run dev` on Windows will not.

Without local Bun or Node, build in a container: `docker run --rm -v "$PWD:/app" -v prtf_node_modules:/app/node_modules -w /app oven/bun:1 sh -c "bun install && bun run lint && bun run build"`.

## Architecture

- **Content lives in `data/`**, typed by `types/index.ts`: `site.ts` and `personal.ts` (name, role line, contact), `experience.ts`, `cvs.ts` and `cvs-sr.ts`, `work.ts`, `project-evidence.ts` and `projects-sr.ts` (the projects list in each language), `journal.ts` and `journal-en.ts` (blog, Serbian and English), `architecture/` (text of the interactive examples), `privacy.ts`. Change copy there, in one place, and in both languages.
- **Routes**: `/`, `/blog`, `/blog/<slug>`, `/resume`, `/resume/<variant>`, `/projects`, `/projects/<project>` and `/privacy`, each with its Serbian version under `/sr` (`localizedPath` and `pageAlternates` in `data/locale.ts`). English only: project documents, eval pages and `/system/docs/<name>`, made from the workspace (`lib/workspace/site-data.ts`). `/projects/portfolio-workspace` shows the projects list `/system` leads to the article `systemArticle` (`data/journal.ts`) and `/ask` only forwards, all for old links; none is in `sitemap.ts`, which lists every other page.
- **Navigation**: the top bar links the blog, the CV and the other language; `components/Footer.tsx` links projects and privacy on every page (R-016). `components/KeyboardNav.tsx` holds the `g` chords and their help (R-062); it keeps the visitor's language, and `g c` needs `id="contact"` on the home page.
- **Projects**: every pinned repository must be in `data/work.ts` exactly once and every card needs an entry in `data/project-evidence.ts`, or the build fails. ask-boris is not a card: `components/RetiredProject.tsx` links it below the list as the former assistant, and no article uses its name (R-070, S-22).
- **Blog**: an article has the same slug, sections and sources in both languages (R-084, `tests/build/home.test.ts`). Examples use made-up data and make no request. A section can show system diagrams (`systems` on the section, drawn by `components/architecture/SystemDiagram.tsx` from `data/architecture/systems.ts`): the same ones in both languages, every numbered box with its step as text (`tests/build/blog-diagrams.test.ts`). A diagram is a made-up example and says so, unless it is marked `real` (S-24, S-25): a drawing of a system of the owner's, which says "A real system", shows only what a public repository or `PROJECT_ARCHITECTURE.md` states, and has its source in `CONTENT_REVIEW.md`; `tests/build/blog-diagrams.test.ts` names the diagrams marked so.
- **Motion** is an extra (R-087): `components/Motion.tsx` hides only what is below the first screen and shows it when scrolled to, and all of it sits in one `@media screen and (prefers-reduced-motion: no-preference)` block of `app/globals.css`, so print, less motion and no scripts show everything. Browser tests that measure a layout or check colours ask for less motion (`tests/browser/motion.spec.ts` checks the motion itself).
- **Page descriptions**: a page builds its metadata with `pageMetadata` in `lib/seo.ts` (R-086). A page made from a file is described by the file's own first sentence (`documentSummary` and `repositoryFileSummary` in `lib/workspace/site-data.ts`). A page that sets `openGraph` on its own drops the share image.
- **Design tokens** are CSS variables in `app/globals.css`: raw gruvbox colors (`--gb-*`, utilities `text-gb-yellow`, `bg-gb-green`, ...) mapped onto semantic tokens (`--canvas`, `--surface`, `--ink`, `--accent`, ...) exposed through `@theme inline` as `bg-canvas`, `text-ink`, `border-line`, etc. Print CSS re-maps the tokens to a light palette for `.resume`. Add new colors as tokens, not as raw hex in components. Text must meet 4.5:1 contrast on its background (WCAG 2.2 AA, checked by `tests/browser/accessibility.spec.ts` on one page of each kind; a fault fails CI): `text-gb-bg4` is for decorative glyphs marked `aria-hidden` only, Links inside text are underlined, not told apart by colour alone, and a link needs a 24-pixel target. The exceptions are `app/opengraph-image.tsx`, `app/icon.tsx`, and `viewport.themeColor` in `app/layout.tsx`: `next/og` and metadata cannot read CSS variables, so they repeat the gruvbox hex values and need a manual update if the palette changes.
- **UI primitives**: `components/ui/Pane.tsx`, `SectionHeader.tsx`, `Container.tsx`, `ButtonLink.tsx`, `SmartLink.tsx`. `SectionHeader` is the main heading of its page (`h1`), so a page uses it once, in its first pane (`tests/build/main-heading.test.ts`).
- **Client components** are the ones with state or browser events (top bar, footer, keyboard shortcuts, diagrams, the blog's examples). Everything else is a server component.
- **SEO**: `app/layout.tsx` builds the metadata and a JSON-LD Person schema from `data/site.ts` and `data/personal.ts`, but hardcodes the postal address (Belgrade, RS); update it there if the location changes. `app/opengraph-image.tsx` uses the default font of `next/og` and fetches nothing.
- **Links**: use `components/ui/SmartLink.tsx` (or `ButtonLink`) rather than raw `<a>`/`Link`; it handles external links (new tab plus screen-reader note), hash and mailto links, and static files.
- `lib/utils.ts` exports `cn()` (clsx + tailwind-merge), used by the ui primitives.
- TypeScript path alias: `@/*` → project root
- `next.config.ts` sets `output: "export"`: `npm run build` writes the whole site as static files to `out/`, and nothing runs on a server (R-060). A route file must therefore be static: `icon.tsx`, `opengraph-image.tsx`, `robots.ts` and `sitemap.ts` say `export const dynamic = "force-static"`, and a new route that needs a request at run time will not build.

## Content rules

- Every fact on the site must trace to the owner's statements recorded in `CONTENT_REVIEW.md`, to a public GitHub repository, or to code that was read. Do not turn an open question into a claim.
- No numeric metrics, counts of years of experience, or dates beyond those recorded in `CONTENT_REVIEW.md`. The project count in the projects lede is computed from `data/projects.ts`; do not hardcode it. The degree is shown without dates (the owner, 2026-12-07); it is expected in 2027, so never say it is completed.
- Client work (Fairphone) is described only at the level recorded in `PROJECT_ARCHITECTURE.md`, which the owner confirmed the agreement allows (2026-11-07); no client data, figures, or code. The CDC system is a prototype; never call it production. The customer-facing web shop on top of Odoo was another team's project; never mention it.
- Copy introduces the owner as a founder and software engineering consultant (`portfolioRole` in `data/site.ts`, S-20), not as a client's developer: Fairphone and Odoo are evidence under Experience, not the identity. The home page and the main CV carry the same role line (R-002). The studio's assistant is never named.
- No editor or tool lists (Neovim, tmux, lazygit) and no plugin names on the site.
- Private repositories are never linked from the site. The client repositories (`fair-material`, `DCP`) are never named or linked; the modules are described only as recorded in `PROJECT_ARCHITECTURE.md`. Insightify's app repository is private, so its project links the public `website-scraper` repository instead.
- Copy style: no em dashes; use colons, commas, "·", or an en dash in date ranges. Keep copy lean, no filler, and do not let adjacent copy restate itself.
- Every content change gets a dated entry in `CHANGELOG.md` (what changed and why); a new claim also gets its source recorded in `CONTENT_REVIEW.md`, and anything said about a system must stay within `PROJECT_ARCHITECTURE.md`.

## Workflow

Work lands on `chore/<topic>` (or `feat/<topic>`) branches merged into `main` by pull request; do not commit to `main` directly. Copy changes use a `content:` commit prefix.

A pull request is merged only once its own required checks (`test` and `Vercel`, required by the repository's rule on `main`) have passed. A stack of pull requests is merged in order, from the bottom, each with its own passing checks; never merge the top of a stack to bring the lower ones in. That lets a change skip a required check: on 2026-12-06 pull requests 28, 29 and 34 reached `main` that way without their own Vercel check passing (recorded in the workspace's `site/STATUS.md`). Stop at the first refused merge; do not carry on with the next.

## Resume and CV

`/resume` shows the main (consulting) CV and `/resume/systems`, `/resume/backend`, `/resume/full-stack` and `/resume/web` the other four, from `data/cvs.ts`, with the Serbian ones under `/sr/resume` from `data/cvs-sr.ts` (R-079 as S-20 changes it), through `components/cv/CvView.tsx`, with print styles sized for one A4 page. `scripts/print-cvs.mjs` prints each to PDF at the site's root (`Boris_Nikolic_CV.pdf` for the main one, the path in `data/resume.ts`, `Boris_Nikolic_CV_<Version>.pdf`, and the same with `_SR`), in the workflow's `test` and `verify` jobs, and fails the job if one runs onto a second page; no PDF is committed. Since S-18 no CV has a portfolio-workspace entry: its projects are named, the workspace is only their link, and no CV carries counts. No CV states a Fairphone fact beyond `data/experience.ts`; `tests/build/resume.test.ts` checks that, the sections, the headlines, the links and each CV's projects.

The one-page fit is a budget, not a guarantee: any added line in `data/experience.ts`, `data/projects.ts`, or `data/skills.ts` can spill onto a second page. The `@page` margins and the `pt` sizes in the `@media print` block of `app/globals.css` are the tuning knobs; that block sits outside every `@layer` on purpose, so it overrides Tailwind's utilities. When the content no longer fits, ask the owner what to cut (projects have been removed for this before) rather than shrinking the type further.

One page in headless Chromium on one machine is not enough: visitors print `/resume` from their own browser and OS, and it has spilled onto a second page there when the generated PDF did not (2026-12-02). Three things keep the print identical everywhere; do not undo them:

- **A bundled print font.** `.resume` prints in Carlito (`--font-cv`, declared in `components/cv/CvView.tsx`), never a system font: `system-ui` is a different typeface per OS, so the same text wraps onto a different number of lines. A replacement font must cover Serbian Latin (č, ć, š, ž, đ); Google's Lato does not. `PrintButton` calls `document.fonts.load` on mount because a font used only in print is otherwise not loaded when the print dialog opens.
- **A text bullet** on `.resume ul`: Firefox's native disc makes each bulleted line taller.
- **`print:min-h-0` on `<body>`**: in Firefox `min-h-dvh` adds a blank page.

Keep about one line of spare room at the bottom of the page, and check a Firefox print as well when the fit is tight.

## Docker

Multi-stage build: stage 1 on `node:lts-alpine` runs `npm ci` from `package-lock.json` and `npm run build`; stage 2 is `nginx:alpine` serving `out/` on port 3000 with `nginx.conf`, which answers addresses as production does (`/resume` is `resume.html`, unknown addresses get `404.html` with status 404, the icon and the sharing image are `image/png`). There is no Node at run time. Run it with `docker build -t prtf . && docker run --rm -p 3000:3000 prtf`.

## Engineering Approach

- Solve with the smallest effective output
- Change only what is necessary when modifying existing code
- No over-engineering; no heavy dependencies unless justified
- If ambiguity blocks correct implementation, ask one concise clarifying question
