# Boris Nikolić, portfolio

Personal portfolio and Serbian-language blog for Boris Nikolić, founder of Kibnet.
Next.js App Router, React, TypeScript and Tailwind CSS. Canonical site is https://bok1c4.com.

- `/` introduces Boris and features selected projects.
- `/projects` contains the full archive, project documents and evaluations.
- `/blog` contains Serbian articles and practical examples drawn from the Kibnet service catalogue.
- `/ask` uses the existing Ask Boris service and its current project sources.
- `/resume` shows the printable CV; its variants remain available.

Set `NEXT_PUBLIC_KIBNET_URL` when building to point the portfolio home and blog to the launched Kibnet site (or to an agency preview). Kibnet uses `PUBLIC_BORIS_PORTFOLIO_URL` for the reverse direction.

## Blog as a knowledge source

Maintain articles in `data/journal.ts`. The static export at `/blog/knowledge.json` (schema version 1) contains only published article text and source links. A GitHub knowledge importer can also read the same reviewed content from the repository. Each record has a stable ID, canonical URL, language at feed level, revision date, named sections and source links. Use those IDs for updates and remove stale entries when an article leaves a new feed snapshot. Market examples contain research estimates, separate from the agency's rate card.

The blog links to the existing Ask Boris page. Blog retrieval becomes available when the GitHub knowledge service indexes this source and the assistant is pointed at the resulting SQLite index.

## Commands

```bash
bun install          # install dependencies
bun run dev          # start dev server
bun run build        # production build
bun run start        # start production server
bun run lint         # run ESLint
bun run typecheck    # type check
bun run test         # unit tests

# clean rebuild
rm -rf .next && bun run build
```

Without a local Bun or Node install, the same commands run in a container:

```bash
docker run --rm -v "$PWD:/app" -v prtf_node_modules:/app/node_modules -w /app oven/bun:1 sh -c "bun install && bun run lint && bun run build"
```

## Editing content

All copy lives in `data/`, and the site content matches the CV in `public/`:

- `site.ts`: canonical URL, site name, title, and description (also the Open Graph values).
- `personal.ts`: contact details and existing CV and biography content.
- `experience.ts`: roles, newest first, and education.
- `projects.ts`: the projects in CV order (problem statement, stack, highlights, and a repo link or a note when there is no public repository).
- `skills.ts`: skill groups as on the CV; secondary items are working knowledge.
- `resume.ts`: the CV file path, button label, last-updated month, the CV's summary and its selected projects.
- `journal.ts`: Serbian articles, sources and links to relevant projects.

Types are in `types/index.ts`.

## Updating the CV

The CV is generated from the `/resume` route, so it always says what the site says. After changing `data/`, start the site and print the route to PDF with a headless Chromium (Chrome, Edge, or Brave):

```bash
chrome --headless --disable-gpu --no-pdf-header-footer --print-to-pdf=public/Boris_Nikolic_CV.pdf http://localhost:3000/resume
```

The page carries its own print stylesheet (A4, one page, navigation hidden), so the browser's "Save as PDF" dialog produces the same result.

## Documentation

- `CHANGELOG.md`: what changed and why.
- `CONTENT_REVIEW.md`: what rests on the owner's word, what was verified, what is deliberately absent.
- `PROJECT_ARCHITECTURE.md`: what may be said about each system and where it comes from.
- `CLAUDE.md`: guidance for Claude Code when working in this repository.
- The site's brief, spec and design: the `site/` folder of [`bok1c4/portfolio-workspace`](https://github.com/bok1c4/portfolio-workspace/tree/main/site).
