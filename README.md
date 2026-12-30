# prtf

Source of bok1c4.com: a terminal-style portfolio, exported as static files. Next.js 15, React 19, TypeScript.

`web` · `Next.js 15` `React 19` `TypeScript` · [![site](https://github.com/bok1c4/prtf/actions/workflows/site.yml/badge.svg)](https://github.com/bok1c4/prtf/actions/workflows/site.yml) · [bok1c4.com](https://bok1c4.com)

The personal site of Boris Nikolić, software engineering consultant and founder of Kibnet: [bok1c4.com](https://bok1c4.com). It holds a short introduction, a blog, a project archive and CVs, in English and Serbian.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS v4, and exported as static files. There is no CMS, database or server code.

## What is on it

| English | Serbian | Content |
| --- | --- | --- |
| `/` | `/sr` | Introduction and links |
| `/blog` | `/sr/blog` | Articles with interactive examples and system diagrams |
| `/projects` | `/sr/projects` | Projects by category, with documents and eval results |
| `/resume` | `/sr/resume` | Five CVs: main, systems, backend, full-stack and web |
| `/privacy` | `/sr/privacy` | What the site records about a visit |

`/system` leads to the article on how the projects work together, and `/ask`, the address of the former assistant, only forwards visitors. `/blog/knowledge.json` publishes the articles as data, with stable IDs and source links.

Project documents and eval results come from the public repository [`bok1c4/portfolio-workspace`](https://github.com/bok1c4/portfolio-workspace), read at fixed commits when the site is built. `/build.json` states those commits.

## Running it

```bash
npm ci
npm run build        # fetches the workspace, writes the site to out/, declares the Serbian pages' language
npm run lint
npm run typecheck
npm test             # unit and build tests, on out/
npm run test:browser # Playwright, on out/
```

Start the development server with:

```bash
npx next dev
```

`npm run dev` and `bun run dev` pass a Node option that Node 20 refuses, so on Node 20 use the command above. The project pages need the workspace's files: run a build once first.

To serve the built site as production does:

```bash
docker build -t prtf . && docker run --rm -p 3000:3000 prtf
```

The tests expect a build made from the fixtures, with no network. `.github/workflows/site.yml` has the exact settings.

### The studio link

The studio's site is at [kibnet.rs](https://kibnet.rs). The published site is built with that address (the `verify` job of `.github/workflows/site.yml`), so the home page links the studio, the projects page and every article lead to it, and `/ask` forwards there. A build with no address shows the link as "Coming soon"; set the address to see it locally:

```bash
NEXT_PUBLIC_KIBNET_URL=https://kibnet.rs npm run build
```

## Editing content

All copy lives in `data/`, in one file per subject. Serbian versions stand beside the English ones.

| File | Holds |
| --- | --- |
| `site.ts`, `personal.ts` | Name, role, description, contact details |
| `experience.ts` | Roles and education |
| `cvs.ts`, `cvs-sr.ts` | The five CVs in each language |
| `work.ts`, `projects.ts`, `projects-sr.ts` | The project archive |
| `journal.ts`, `journal-en.ts` | Blog articles, Serbian and English |
| `architecture/` | Text of the interactive examples |

Every statement on the site needs a source in `CONTENT_REVIEW.md`, and every content change an entry in `CHANGELOG.md`.

## CVs

The PDFs are printed from the built site and are not committed. After a build:

```bash
node scripts/print-cvs.mjs out
```

This prints all ten and fails if one does not fit on a single A4 page. It needs Chromium, installed with `npx playwright install chromium`.

## Checks and deployment

One workflow, `.github/workflows/site.yml`, tests every pull request, builds from the real workspace and deploys `main` to Vercel. A timer rebuilds the site when the workspace has changed.

## Documentation

- `CHANGELOG.md`: what changed and why.
- `CONTENT_REVIEW.md`: where each statement comes from, and what is left out on purpose.
- `PROJECT_ARCHITECTURE.md`: what may be said about each system.
- `CLAUDE.md`: guidance for coding agents.
- [`site/` in the workspace](https://github.com/bok1c4/portfolio-workspace/tree/main/site): the site's brief, spec and design.
