# Changelog

## 2026-12-31

- Blog: the link "Primeri objavljenih evaluacija" / "Examples of published evaluations" at the end of the article `provera-pre-produkcije` led to `/projects/evals/evals`, an address the published site does not have: the results repository holds runs of ask-boris only, so the page exists in the test build and not in the real one. It now leads to `/projects/ask-boris/evals`, the runs the article counts. Found in a review of the live site that the owner asked for.
- Page descriptions (R-086), from the same review: 186 pages showed the site's description, and a link's preview showed the site's title and address for them: the documents of the projects and of `shared/`, the other repositories and their files, and the eval results. Each now builds its own with `pageMetadata`. A document is described by its own first sentence, or by its title and file when that sentence is too short to say what the page is; a repository by the purpose its page shows; a list of results by its lede; a run by its outcome as the list states it. No text was written for a document.
- Main heading, asked for by the owner after the same review: on 74 pages (projects, eval results and privacy) the page's title was a level-two heading and the page had none of level one. The title of a page's first pane (`components/ui/SectionHeader.tsx`) is now the main heading and looks as before. No requirement of the spec names heading levels.

## 2026-12-30

- CV, English full-stack and web versions and the four Serbian versions with odoo-copilot, at the owner's request: the same correction as in the entry below, so every one of them separates what is built from what is only designed.
- CV, English main and backend versions, at the owner's request: the odoo-copilot entry says what is built and what is only designed. It read as if the MCP server, the chat app and the import repair existed; in the workspace they are open tasks (T-11, T-13 and T-12). "over MCP" left the title, and Starlette, MCP and Next.js left the entry's stack, for the same reason.
- Blog, English only: the two diagrams marked as real systems were proofread, at the owner's request. In the note-taker's diagram "on a button" becomes "on button press", "on the card" becomes "on our GPU", the title reads "The path of one call through the note-taker", and the summary and two steps read more naturally. In the knowledge notes' diagram "Call notes" becomes "Call records" and two steps follow the article's wording ("on a single page, with the source note next to every claim"), "readme" becomes "README", the assistant's box says "proposes, awaits approval", and the title, the summary and three more steps read more naturally. The nine made-up diagrams were read and are unchanged. No statement is added or removed, and the Serbian text is unchanged.

## 2026-12-29

- Blog: the diagram of the knowledge notes article is marked as a real system, asked for by the owner. Its caption now reads "Stvaran sistem" / "A real system", and the article no longer says that the diagram is a made-up example (spec amendment S-25, approved by the owner on 2026-12-29). Checked against the notes folder the same day, which changed three things: blog ideas are not "from public lessons only" (the list collects ideas from the lesson notes and none is published without the owner's review), the repositories' box says "readme, status, docs", and the two steps on calls say that they are commands. The six notes of the example under the next section stay made up and say so.
- Blog: the article on the Google Meet note-taker gets a diagram of the note-taker, asked for by the owner. It is the blog's first drawing of a real system, so its caption reads "Stvaran sistem" / "A real system" in place of "Izmišljen primer" / "Made-up example" (spec amendment S-24, approved by the owner on 2026-12-29). It shows what the public repository states: the call, the bot, Whisper, the service, the panel, the cloud model, the recording and the second pass, with what stays on the machine. The six numbered boxes have their steps as text in both languages.
- Blog, English only: the article on the Google Meet note-taker was proofread, at the owner's request. "Sound" becomes "audio", "trial" becomes "test", a transcript's "passages" become "segments", "the model stored in 8 bits" becomes "in 8-bit form", the quoted Serbian sentence gets its translation in brackets, and the wording of about thirty-five sentences is smoothed. No statement or number is added, removed or changed, and the Serbian text is unchanged.
- Blog: a new article in both languages, "Kako smo napravili beležnika za Google Meet na kartici od 8 GB?" (`/blog/beleznik-za-google-meet`), asked for by the owner. It describes the call note-taker of the public repository `bok1c4/second-brain`: a visible bot in the call, a live transcript, answers at the press of a button, what leaves the machine and what does not, what fits in the card's memory, why the transcript is made twice, the choice of model for Serbian with English terms, the 17 faults fixed before the first client call, and the limits. Every number is from that repository's log of trials and is recorded in `CONTENT_REVIEW.md`. It has no system diagram, since the spec allows a diagram only as a made-up example and this would be a drawing of a real tool. The knowledge notes article now links it from the section on the call tool.
- Blog, English only: the article on the studio's knowledge notes was proofread, at the owner's request. One grammar fault is fixed ("the files that was read from"), "a yes" becomes "approval" as in the other articles, a project's "section" becomes "a set of notes", and about twenty sentences read more naturally; the diagram's English and the example's introduction follow. No statement is added or removed, and the Serbian text is unchanged.
- Blog, new article in both languages, at the owner's request: "How did we put the studio's knowledge into notes an AI can also read?" ("Kako smo znanje studija složili u beleške koje čita i AI?", `/blog/baza-znanja-u-beleskama`), under AI and automation. It describes the owner's own notes folder as a method: one note per project with the same properties, the sources behind each note, topics and tools that connect projects, the five fields of a lesson, drafts until a person reads them, what stays out, how an AI assistant uses the files, a made-up company of ten, and the limits. It gives no counts and names no client, firm or person. New with it: the system diagram `knowledgeNotes` and the example `components/architecture/NotesFilter.tsx`, six made-up notes filtered by status and technology. Six sources.
- CVs in both languages: the Fairphone and micro1 entries give the location as on the owner's LinkedIn profile, at the owner's request. Fairphone reads "Amsterdam, North Holland, Netherlands · Remote · Contracted via KIBNET" before its stack; it said "Contracted via KIBNET, Belgrade". micro1 reads "United States · Remote"; it said "Remote". The owner's own place, Belgrade, stays in the header of every CV. PDFs printed again, each on one A4 page.
- Blog, both languages: "How do we know a service still works after five days?" becomes "How do we know a service works well under load?" ("Kako znamo da servis radi dobro i pod opterećenjem?"), at the owner's request; the address `/blog/nadzor-i-oporavak-servisa` stays. The article now opens with what load means and the three numbers agreed before a test, then the tests we run, where a system fails first and what the user sees past the limit. Thirteen sections in place of seven: six are new, three have one added paragraph or sentence, four are unchanged. New: a made-up example of a shop before a campaign, and a "From my work" section that repeats what the site already says about FairMaterials and the volume both Fairphone modules process. Three sources added (k6 test types, Google SRE on handling overload, PostgreSQL connection settings), eight in all. The blog's date moves to 2026-12-29.

## 2026-12-28

- CVs in both languages: the Fairphone entry now reads as on the owner's LinkedIn profile, at the owner's request. All ten CVs carry the same six lines: development and maintenance of the Odoo ERP modules, FairMaterials, the GHG module, the 12–15 million records both modules process (monthly, quarterly or yearly), resumable recalculations, and the CDC prototype. Before, each CV had its own selection and wording. Gone from the CVs with it: "live since August 2026", the rounding at 1 µg, the 5+ million journal lines for 2025 and the dashboards line. The Serbian CVs carry a translation of the same lines. The start of the Fairphone contract is now September 2025 on every CV, as on the profile and as the owner confirmed the same day; the CVs said May 2025 before. PDFs printed again, each on one A4 page.

## 2026-12-26

- Blog, new article in both languages, at the owner's request: "How does an ERP connect to the bank, distributors and logistics?" (`/blog/erp-banka-distributeri-logistika`), under Business applications. It maps a made-up wholesaler's SAP S/4HANA and the systems around it, says why an integration layer sits between them, and shows where AI reads a document and a person approves. Two new system diagrams, each a made-up example that says so: the map of the system, and a supplier invoice from arrival to the payment order. The article says it is not a client's project, that S/4HANA is licensed while its APIs are documented in public, and that under SAP's API policy the AI never calls SAP itself. It links the owner's Doc Intake project as the same pattern on Odoo, with the status the automation article already gives. The SAP mark joins the technology logos for the article's chips. The blog's date moves to today.

## 2026-12-24

- Blog, "How do you budget for software and AI?", both languages: the studio's prices are gone, at the owner's request, since kibnet.rs no longer names any amount. The three sections that opened with a starting price now ask what the price of a website, an app, and AI and automation depends on, say that every price is on request and confirmed in a written quote, and list the usual shapes of a job without amounts. The booking example counts the first release and the added deposit in hours of work, not in euros. The amounts from public market sources are gone as well: the article says only that published prices vary widely and links the sources. It now names no amount of money at all.
- Studio link: the published site is now built with the studio's address, `https://kibnet.rs`, at the owner's request, now that the studio's site is hosted there. The home page links the studio in place of "Coming soon" and adds the sentence on its assistant (R-085), the projects page and the end of every article lead to the studio, and `/ask` forwards to it. Until now no build had an address: the owner asked on 2026-12-22 to keep the link off until the studio was hosted. On this day the studio's site still shows its draft notice and asks search engines not to list it.
- CVs, both languages: "private AI" becomes "AI solutions" at the owner's request. The main CV's summary now reads "My work covers business applications, integrations and AI solutions." ("Razvijam poslovne aplikacije, integracije i AI rešenja."); before, it ended "private AI with human review". The Kibnet entry on all ten CVs and the founder's entry in `data/experience.ts` say the same. PDFs printed again.

At the owner's request: animations in the manner of the studio's site, better typography and look, SEO, and system diagrams in the blog. Follows amendment S-23 of the workspace's spec, approved by the owner today (`bok1c4/portfolio-workspace` pull request 413).

- Blog, system diagrams: seven drawn diagrams in both languages in the three infrastructure articles: a monolith in production, the same portal as microservices, a gradual release, signals and recovery, backups, what is public and what is not, and how unusual behaviour is detected. Each is a made-up example and says so; every numbered box has its step as text under the drawing, so nothing is said by the drawing alone.
- Blog, reading: an article shows its author, date and reading time, a list of its sections that marks the one being read, numbered steps, and the previous and next article at its end. Running text is set in Hanken Grotesk, kept in `app/fonts/` (the first bundled font for running text; before, the visitor's system font).
- Blog, text: the topic "Privacy and infrastructure" is split into "Infrastructure and DevOps" and "Privacy", three descriptions say what the article holds, the blog's introduction says what the reader gets, and source names use a colon in place of a dash.
- Motion: a page arrives with a short entrance, the home page's parts follow one another, a section below the first screen appears when it is scrolled to, a card is lit under the pointer, and a line under the top bar shows how far down the page the reader is. None of it runs for a visitor who asked for less motion or in print, and without scripts nothing is hidden.
- SEO: every page has its own title, description, address and share image for a link's preview (before, the blog, the CVs and the projects showed the site's), each page in two languages names a default language, an article says when it was written, and the site, the blog and each article describe themselves as structured data.
- Fixed: in the booking example of the article on sites and apps, a gap was applied a moment late, so the panel grew after a tab was opened.

## 2026-12-23

- Blog, privacy and infrastructure: three new articles in both languages, at the owner's request: how a service reaches production (frontend, backend, database, monolith and microservices, gradual release), how it is monitored and recovers on its own, and how attacks are detected and stopped, DDoS and detection models included. They come first in the topic; the Monero and virtual machine article moved after them.
- Blog, "How far can free AI go?", both languages: the article on the retired assistant is now a practical guide at the owner's request: what is free, when a subscription pays off, why an app needs an API and how AI is built into one. The trial is one section. The assistant's old name is gone from the articles and from the line under the projects list; its project page and results keep their addresses. The article moved to `/blog/besplatan-ai-pretplata-ili-api` and the old address leads there.
- Blog, "How do you budget for software and AI?", both languages: rewritten for clients in Serbia and the EU at the owner's request. The dollar ranges from Clutch's international sample are gone. In their place are the studio's starting prices in euros, Serbian and DACH market figures with sources, why quotes differ, and the costs after launch. The booking example starts at 2,000 EUR, in line with the price list.

## 2026-12-22

- CVs in both languages: added the micro1 role, AI Trainer, Software Engineering (contract), from December 2026, after Kibnet and Fairphone. At the owner's request it describes the work only as far as the agreement allows, so it repeats what Scout's public README and the blog already say and names no task, source project or internal rule. PDFs printed again.
- `/system` is replaced by a blog article in both languages, "how my projects work together", which starts by saying what the projects are and follows one invoice through them. The owner asked for it: a page headed "System" explained nothing. `/system` leads to the article, the projects lists link it, and the shared documents keep their addresses. Follows S-21 in the workspace, approved by the owner the same day.
- Blog: an article in both languages on why ask-boris was retired: an experiment in what free AI models can do, what the 52 recorded runs showed, and why the studio's assistant searches its own database instead. It names what the new assistant does worse and what has not been measured. The section on the runs now also says that the same questions were used for tuning and that some rules were loosened. The line on the retired project links the article.
- Blog: what was designed and built is also shown inside the articles on its topic: Doc Intake (automation), Odoo Copilot (AI in daily work), the evals of ask-boris (checks before going live), the platform and the Incident Agent idea (architecture). Each says whether it is finished, being built or only an idea.
- Follows amendment S-20 of the workspace's spec, approved by the owner today:
  - Every page's footer links the projects and the privacy note.
  - Serbian pages declare `sr-Latn` in the file itself (`scripts/serbian-lang.mjs`, after every build), and every page that exists in both languages names the other.
  - Below the projects, one line names ask-boris as retired and links its page. Its page and eval results are back in the sitemap.
  - Removed the code nothing shows any more: the shell, the old home sections, the status line and the Ask client, with their tests and the fake service. `/ask` still forwards.
  - Tests name the requirement they prove.
- CVs in both languages: the GHG entry says the module was built, and Odoo is named without versions. PDFs printed again.
- CVs in both languages: removed the dashboard load time at the owner's request and added the volume both Fairphone modules process: roughly 12–15 million records in total, including 5+ million posted journal lines for 2025 (corrected the same day from "5+ million records per reporting period").
- Home: the studio link is shown as "Coming soon" and the sentence about the studio's assistant is hidden until the studio site is hosted. Setting `NEXT_PUBLIC_KIBNET_URL` at build time turns both on.
- Privacy article, both languages: it now describes what a client can have set up on their own equipment instead of machines the studio runs, with a new section on Linux and Windows virtual machines and scripts.
- README rewritten for the current site: both languages, the blog, the retired Ask page, ten CVs and how to run it.
- Blog: added an article in both languages on analyzing GitHub pull requests for AI training tasks, with an interactive candidate review.
- Blog, both languages: two new articles, on checking what a VPN does when it fails and on moving data without gaps or duplicates, and a section on rehearsing offline signing in the privacy article. Drawn from the owner's own notes, in general terms, with no client details.

## 2026-12-21

- Reworked the portfolio around Boris, selected work and Kibnet. Added a Serbian journal, article metadata and a static knowledge export.
- Added an animated blog workstation with interactive IDE, SSH/VM and Whonix/Tor monitors and a three-step local simulation.
- Refined the monitors into a Whonix browser window, a Git review, and a Hugging Face model plus service and test dashboard.
- Updated the blog scene with a routing terminal, Neovim and LazyGit, Claude Code and OpenCode sessions, and a clickable GrapheneOS phone.
- Organized the project archive by problem. Added approach and outcome summaries and a Portfolio Workspace page that lists the seven component projects.
- Listed portfolio projects directly by category and introduced a site-wide Ask Boris conversation bubble.

## 2026-12-18: Scout under AI systems

At the owner's word on 2026-12-18 (workspace site P-023): Scout is public, micro1 may be named on the portfolio ("Name micro1"), and the portfolio follows it.

- Work's AI systems category has a Scout card (`data/work.ts`), with the first sentence of its README's "What it is", which names micro1's Helix platform. Once ask-boris's pin file lists `bok1c4/scout` (workspace P-023), the card links its page, made of its README at the pinned commit.
- No CV changes.

## 2026-12-09: five CVs, the AI one at /resume

Amendment S-17 in the workspace, approved by the owner ("Approve S-17").

- `/resume` is now the AI and forward deployed CV; `/resume/systems`, `/resume/backend`, `/resume/full-stack` and `/resume/web` are the other four. Each is the owner's accepted text of 2026-12-09 (`data/cvs.ts`), in the order headline, where and how, Summary, Skills, Experience, Projects, Education, Languages, and every CV page links all five PDFs.
- The PDFs are printed from the built site by `scripts/print-cvs.mjs`, in the `test` and `verify` jobs, and a job fails if a CV runs onto a second page. `public/Boris_Nikolic_CV.pdf` is no longer committed; the AI one keeps that address.
- The portfolio-workspace line's counts are recounted at every build: decisions and contracts from the registers, Python and Go test functions, and merged pull requests from GitHub's public search (no key), with the last written count when GitHub does not answer.
- The hero, the page title and the sharing image follow the AI CV: "Software Engineer · AI Engineer · Forward Deployed Engineer", then "For AI engineer and forward deployed engineer roles · also systems, backend and full-stack".
- No CV states a Fairphone fact beyond what `data/experience.ts` already says; a test checks every number and term.

## 2026-12-09: the timer decides again

The 6-hourly timer (R-020) failed at 11:32 UTC: its job runs `scripts/timer-decision.mjs` with Node alone, and since the other repositories were added (T-29) that script reached the `yaml` package through `scripts/fetch-workspace.mjs`. Found during the owner's monthly cost check (T-28).

- The workspace's address, the results branch's name and the reader of `git ls-remote` move to `lib/build/workspace-remote.mjs`, which uses Node's built-ins only; the timer imports them from there, and `fetch-workspace.mjs` re-exports them.
- A test walks the timer's imports and fails if any reaches a package.

## 2026-12-09: the home page tells visitors the agent exists

Amendment S-15 in the workspace, approved by the owner with this wording ("Approve S-15").

- The hero says, above its buttons: "Ask an agent about my work: it answers from my public repositories and documents, with citations. In English, 10 questions a day, and nothing is kept." An `ask` button (`[a]`, as the chord `g a`) leads to `/ask`. This also meets R-002's link from the hero to `/ask`, which slice 3 had left out.
- ask-boris's card in Work links to `/ask` ("ask a question") as its demo, in the same tab; no other card does. External demos keep "live demo" in a new tab.
- Both are static: the home page sends nothing to the service and wakes nothing, checked with a 10-minute controlled clock.

## 2026-12-09: the Ask page's privacy and timing, tested in a browser (slice 3, T-27)

Browser tests against the fake service, with every request recorded and the clock controlled (`tests/browser/ask-privacy.spec.ts`). No change to the pages.

- Left open for 10 minutes, the page sends nothing (R-049); after `no_capacity`, `unavailable` or a daily limit it sends nothing more in 10 minutes (R-055).
- A ready check or a question unanswered for 75 seconds shows that the demo cannot be reached, and the question is not sent again (R-056).
- A marker phrase asked as a question and present in the answer goes only in the requests to the service, a follow-up's turns included, and never into the page's address (R-065).
- One page of each kind, and the "Ask" page after a question, makes requests only to the site itself and, on the "Ask" page, to the service (R-067). The hosting's page-view counter is served from the site's own address.
- With keys only: an example picked, a question asked, a citation opened; shortcuts are not triggered while typing a question (R-062).
- The list of one page of each kind moved to `tests/support/page-kinds.ts`, shared by the accessibility and request checks.

## 2026-12-09: example questions, and the Ask page in the navigation (slice 3, T-26)

- The "Ask" page offers the example questions of `ask-boris/sources/example-questions.yaml`, read when the site builds, in their order (R-044; C-006, rule C006-14). A pick places the question in the field and sends no question; like a first key, it wakes the service (R-049). A file that is missing or not in the contract's form gives no examples.
- `ask` is in the top bar on every page, and `g a` opens it (R-016). The chord was free since the "How I work with AI" section went (S-2).
- ask-boris's project page links to `/ask` in its first part, beside the phase and the eval results (R-008, as amendment S-13 places it, approved by the owner: "Approve S-13"). No other project has a demo link.

## 2026-12-09: the Ask page (slice 3, T-25)

`/ask`, where a visitor asks ask-boris about Boris's work. Live once merged; the service is ask-boris's production one, and only `https://bok1c4.com` may ask it (R-058).

- Before any question the page says: 10 questions a day, shared with every demo; a follow-up counts; the count starts again at 00:00 UTC; English only, only about Boris's work; the conversation is not kept; links to the eval results and privacy (R-042, R-043). Static text, there without scripts.
- Each of the seven results has its own view and marker, with the service's text shown as text (R-051, R-064): an answer with its citations listed and each `[n]` linking to its source (R-052); a declined question's suggestion, which a pick places in the field without sending (R-053); the contact link when the service points to it (R-053); a reached limit with the time it starts again, in the visitor's time and UTC (R-054); "No answer" for a kind the page does not know (R-057); and, for no response in the contract's form, that the demo cannot be reached, with a link to its eval results and the question back in the field (R-056).
- While the service wakes or works, the page shows the seconds waited, and while it wakes one line on why; a screen reader hears the change of state, not each second. A question sent while it wakes is held and sent once (R-050, R-082, amendment S-12).
- The conversation lives in the component's memory only: nothing in storage, nothing after a reload (R-048).
- The service's address and the site's origin are build settings (`lib/ask/config.ts`), defaulting to production; the fixture build and the browser tests point them at the fake ask-boris keeps, which Playwright now starts beside the static server.
- `/ask` is in the sitemap and in the accessibility checks. Example questions and the link in the navigation are T-26.

## 2026-12-09: what the Ask page may send, and when (slice 3, T-24)

`lib/ask/machine.ts`, a pure function from (state, event) to the next state and at most one request, so every rule about sending is in one place the tests read. Nothing on the pages changes yet.

- One ready check when the visitor first types or picks, and never again (R-049); nothing is sent on the page's own initiative, since no event but the visitor's starts a request (R-055).
- "waking up" and "working" carry the moment they began, so the page can show the whole seconds waited (R-050 as amendment S-12 changes it); no second question while one waits or is answered.
- A question sent while the service wakes is held and sent once when it is ready; if the ready check fails, nothing is sent and the page shows that the demo cannot be reached (R-082, S-12). A question sent after that is sent once (R-056).
- An empty question, or one over 500 characters, is not sent, and the page says why (R-046); off the production site's origin nothing is ever sent (R-058).
- A result's text becomes the assistant's turn; a question that could not be reached is not a turn (R-047).

## 2026-12-09: the Ask page's client, against the fake service (slice 3, T-23)

The owner started slice 3 ("Start slice 3"). Nothing on the pages changes yet; the page itself is T-25.

- `lib/ask/client.ts` is the only code that speaks contract C-006 (version 0.6). It sends the ready check and a question as the contract gives them: `application/json`, no credentials, nothing that identifies the visitor (R-045). It turns every response into exactly one outcome: one of the seven results, a kind the page does not know (R-057), or "cannot be reached" for no response, a response not in the contract's form, or none within 75 seconds, body included (R-056).
- `lib/ask/turns.ts` keeps the most recent turns that fit 6 turns and 4,000 characters, oldest first (R-047).
- `tests/fixtures/workspace/ask-boris/ask_boris/` holds a copy of the fake service ask-boris keeps (its R-046) and the two modules it imports, run by the tests with Python's standard library (`tests/support/fake-service.ts`). A test compares the copy with the workspace's after a real build.
- First, as the design asks: every response of both requests, whatever its status, and the browser's preliminary request, can be read by `https://bok1c4.com`.

## 2026-12-09: the toy store, SnapSyncAi and Insightify, and Insightify as one project

Amendment S-11 in the workspace, approved by the owner ("Approve S-11").

- Insightify is one project of three repositories: its web application (`Insightify`), `website-scraper` and `Message-Queue`. Work shows it once, under AI systems, as one card that links the page of each of the three that ask-boris has pinned; its sentence becomes the first sentence of the Insightify README's "What it is" once that is pinned, and is the one from `data/projects.ts` until then. Message-Queue's own card under Backend and infrastructure goes.
- The page of each of those repositories says it is part of Insightify and links the others' pages.
- The e-commerce platform (`toy_store`) and SnapSyncAi are repository entries: each stays a card with today's sentence until ask-boris pins it, then gets its page like the others. SnapSyncAi shows no repository link while it is private.
- A pinned repository listed nowhere in Work, alone or in a project, still fails the build.

## 2026-12-09: fonts kept in the repository, so a build fetches none

Builds failed now and then with `Cannot read properties of null (reading '1')` from `next/font/google` when Google Fonts did not answer; each was rerun by hand. The fonts are now files in `app/fonts/`, loaded with `next/font/local`. Nothing a visitor sees changes.

- JetBrains Mono for every page, one variable file for weights 100 to 800, cut down to the Latin and Latin Extended characters Google Fonts served the site before (47 KB, against 43 KB from Google).
- Carlito for the printed CV, cut down the same way and renamed "Resume Sans" inside the font, since its licence reserves the name "Carlito" for unmodified copies.
- The share image (`app/opengraph-image.tsx`) reads a TTF of JetBrains Mono Regular from the same folder instead of downloading one from GitHub at build time.
- `app/fonts/README.md` records the source commit of `google/fonts`, the command that cut each file, and both SIL Open Font Licences, which the repository's MIT licence does not cover.

## 2026-12-09: a page for each of the other repositories

T-31 of the workspace's site design; R-071 to R-075 and R-077 as changed by amendment S-10, approved by the owner ("Approve S-10").

- Each repository in ask-boris's pin file has a page at `/projects/<slug>`, ten today, the four C and C++ ones included. It shows only what the README says at the pinned commit, in R-077's parts: the purpose (the first sentence of "What it is"), "What it is", the README's diagrams (the first drawn, the rest behind one toggle), "How it works" without those diagrams, "Design decisions", and the listed files, folded, the README first. Each part says it comes from the README.
- Each listed file is a page of its own at `/projects/<slug>/docs/<path>`, the README whole at `/projects/<slug>/docs/readme`. Every page names the repository and the first seven characters of the pinned commit, and links to the file on GitHub at that commit and to the repository. Links between listed files lead to their pages; any other link leads to the repository on GitHub at the pin.
- In Work, a pinned repository's card links its page and shows the same sentence its page opens with, so Insightify and Arena now take theirs from their READMEs. A repository that is not pinned stays a card with the sentence in `data/work.ts`. A pinned repository missing from `data/work.ts` fails the build.
- The sitemap lists the new pages.
- An image inside a link, such as a CI badge, is now shown as the link's text, not as a link inside a link, which left the outer link empty (an accessibility fault found on the real HTTP-Proxy README).

## 2026-12-09: the other repositories, fetched at ask-boris's pins

T-29 of the workspace's site design (S-2, ADR-0007; R-074; contract C-015, Active since 2026-12-08). Nothing on the pages changes yet; their pages are T-31.

- Every build reads the `other_repository` entries of `ask-boris/sources/sources.yaml` in the workspace and fetches each repository with Git at its pinned commit into `.workspace/repos/<name>/`, keeping only the files its `include` patterns match. Public repositories, no key. Today that is ten, the four C and C++ ones included.
- A repository that cannot be fetched, or has no README at its pin, fails the build, so the live site stays as it was.
- `lib/workspace/repositories.ts` lists them with their Markdown files, README first, and the address of each file's page, `/projects/<slug>/docs/<path>`. The build fails if a slug would equal a workspace project's name or the Tokos page's, or two repositories would share one.
- Fixture builds set `REPOS_DIR=tests/fixtures/repos`, two made-up repositories that the fixture workspace's pin file names.

## 2026-12-08: a test for a run's own reason, as written

Amendment S-9 in the workspace (R-030), approved by the owner: a run that did not finish shows no score, and the result's own `reason_detail` is shown as written, even when it says how far the run got. The run page already did this; `tests/build/run-page.test.ts` now checks it.

## 2026-12-08: a project's disclosures beside its eval results

Amendment S-7 in the workspace (R-081), approved by the owner.

- When `<project>/evals/DISCLOSURES.md` exists in the workspace, the project's eval page shows it whole under "Read before the numbers", before the history, with a link to its source.
- Every run page of that project links to it before its scores.
- A project without the file shows nothing about disclosures.
- The text is the project's own: what it changed or relaxed in its evals, and when. The site writes none of it.
- ask-boris has not written its file yet, so the live page shows no disclosures until it does.

## 2026-12-08: older results are left to their files, and a build stays short

Task T-22 of the site's design, slice 2 (R-069, R-063).

- **R-069:** a project's newest 200 runs, and its last run that passed wherever it is, get pages. Every older run stays in the history with its date, commit, verdict (and reason) and a link to its result file. Its file is never read, so the build fetches only what the pages need.
- **R-063:** `scripts/size-check.mjs` generates 1,000 results of 70 cases for each of four projects and times a build against them; the `test` job runs it last and fails above 10 minutes. On a 20-core machine the build took 18 s.
- **Not a failure, but large:** at full size the output is about 960 MB, with each run page about 1.2 MB, because Next's page data repeats the cases. This is recorded for a decision before histories grow.

## 2026-12-08: judges' agreement beside their scores, and their measurements

Task T-21 of the site's design, slice 2 (R-035, R-036).

- On a run page, every judged check shows the judge's measured agreement with the owner's labels ("19 of 20 agreed with the owner's labels", and the judge's name), linked to the measurement's own page.
  - A check that was not judged says "not judged".
  - A judge whose agreement the result doesn't carry is shown as not measured.
- The `evals` project's eval page lists the judges' measurements, each with its agreement count.
- **A measurement's page** shows:
  - the agreement, with its percentage beside the two counts;
  - the two kinds of disagreement, the check, the judge, the instructions version and the label set;
  - every labelled case: what the judge was shown, the owner's label, the judge's score and reason, and whether they agreed.
- A measurement that did not finish names the pair it had chosen, and no agreement.
- No judge has been measured yet, so the real site shows none of this until evals publishes a measurement.

## 2026-12-08: a page for every published result

Task T-20 of the site's design, slice 2 (R-032 to R-034, R-037, R-041, R-064; R-030, R-038 and R-039 on the run's own page).

- `/projects/<project>/evals/<run id>` exists for every run of every list; each row of the history links to it, and the sitemap lists it.
- **Every run page** shows the verdict, date, commit, harness version and eval set, plus the links: commit, result file, and the CI run only when its address is this workspace's own Actions run (any other address is text).
- **Usage** shows the limits; an estimate is marked as one, and a lower bound reads "at least".
- **A finished run** also shows:
  - each requirement as "5 of 8, at least 7 needed, not met", linked to its heading on the spec page;
  - the requirements no case names, what the result does not show, and each check's counts;
  - every case in full: checks, input, expected values, output or the error raised, the models that answered, and the calls used. Failed cases are open.
- **A run that did not finish** shows its reason in words and the result's own `reason_detail`, and no score.
- A result in a newer format, or one that can't be read, shows only that sentence and the link to its file.
- All result text is placed as text, never as markup.
- Judges' agreement beside judged checks is T-21.

## 2026-12-08: an eval history page for every project with results

Task T-19 of the site's design, slice 2 (R-008, R-028 to R-031, R-038 to R-040).

- `/projects/<project>/evals` exists for every project with a list of results, and for no other; the sitemap lists it.
- It shows every run of the list, newest first: the date, the commit (linked), the verdict, and either:
  - the cases passed, from the list entry or else from the result file;
  - for a run that did not finish, its reason in the contract's words, never a count (an unknown reason is shown as its text);
  - "published in a newer format", or "result could not be read", each with a link to the file.
- The run named by `last_passed` is marked "last run that passed". With none, the page says "No run has passed yet."; the `evals` page says nothing about it. No run is called live or deployed.
- A list that can't be read says so, with a link to the file, and shows no runs.
- The project page links to the eval page from its status part, since R-077 gives a project page no part of its own for evals. A project without results shows nothing about evals.
- Runs don't link to pages of their own yet; the run page is T-20.
- New fixture: odoo-copilot, whose one run did not finish and which has no passed run.

## 2026-12-08: published eval results are read and checked

Task T-18 of the site's design, slice 2 (R-028, R-038 to R-040; contract C-010, format version 1).

- `lib/workspace/results.ts` reads each project's `index.json` and its result files and checks every file against the contract's schema, read from the workspace at the built commit (ajv, with draft 2020-12 and formats).
- A list or a result that cannot be read is reported as such, never stopping the build:
  - a list that is not valid, or in a format version the site does not know;
  - a result whose file is missing, breaks the schema, is not the run its entry names, or points outside its project's folder;
  - a result in a newer format.
- Real builds read the results branch from its blobless clone, checking out only the files asked for, in one batch. Fixture builds set `RESULTS_DIR=tests/fixtures/results`; the workflow's fixture build does.
- Contract tests: every example of C-010 is accepted and reads as the contract means it. All 11 published ask-boris results read as valid.
- No page shows results yet; the eval pages are T-19 and T-20.

## 2026-12-08: diagrams open full-window, to zoom and drag

Amendment S-6 in the workspace (R-080), at the owner's request: "the users should be able to click on the diagrams and to open like a dialog ... where users can zoom drag and etc...". Measured before: large diagrams were shrunk to the text column, their text 4 to 10 px on a 1440 px desktop (33 of 42 diagrams) and 1.5 to 4 px on a 375 px phone (all 42).

- A drawn diagram is now a button. A click, Enter or Space opens it in a full-window view (`components/workspace/diagram-viewer.ts`, no new library).
- In the view, zoom with the + and − buttons, the wheel, a pinch, or the + and - keys. Move the diagram by dragging or with the arrow keys. Fit (or 0) shows it whole; Close or Escape returns to the page with the focus on the diagram.
- The diagram's own SVG moves into the view and back, so no id is duplicated. Without scripts the source text is shown as before (R-019).
- Tests in `tests/browser/diagrams.spec.ts`: open by click and by keyboard, zoom, wheel, drag, Escape and focus, fitted on a 360 px phone, and no accessibility fault with the view open.

## 2026-12-07: aimed at systems and networking roles

Amendment S-5 in the workspace, approved by the owner on 2026-12-07.

- **Role line** (hero, CV, page title, sharing image, availability): "Software Engineer · systems, networking and backend" / "For systems, networking, C++ and Rust roles · also backend, full-stack and AI engineering".
- **CV**:
  - a summary led by C++ and C work, the owner's servers, and Fairphone;
  - projects in this order: Password-Manager, HTTP-Proxy, platform, ask-boris, then the Tokos admin panel;
  - a "Systems & networking" skills line, and C/C++ first among the languages.
- **Work**: Systems and networking comes first, then Backend and infrastructure, Web, AI systems. HTTP-Proxy, Password-Manager, micro-http-server and Server-Client-Communication are cards linking their repositories until ask-boris pins them.
- **Tests**: the CV's project order, the category order, and the four repositories under Systems.

## 2026-12-07: the CV is one page in the order of R-079

Task T-34 of the site's design, from amendment S-2 that the owner approved on 2026-12-07 (R-079, R-070, and the role line of R-002).

- **Headline**: "Software Engineer · AI systems, web and backend", then "For AI engineer, forward deployed engineer and full-stack roles · also systems work in C and C++" (the owner's wording). The hero shows the same two lines; the page title, the sharing image and the availability lines follow.
- **CV order**: the name and headline, a three-line summary, Experience, Selected projects, Skills, Education and languages. Selected projects: ask-boris, evals and platform, one line each with the phase read from the workspace and a link to its page, then the Tokos admin panel and the e-commerce platform.
- **Removed**: the crypto-payments store (from the CV, the project data and the shell's `work/`), and "How I build with AI agents" from the CV.
- **Degree**: shown without dates everywhere, at the owner's word.
- **Tests**: `tests/build/resume.test.ts` checks the order, the headline against the hero, each phase against its project page, no crypto store, and that the PDF has one page.

## 2026-12-07: a private name is kept out by its hash

The name of the account that holds the Tokos repositories was written in `CONTENT_REVIEW.md` and in a test, both public, to keep it off the pages. It is removed from both. `scripts/check-private.mjs` now keeps private names only as SHA-256 hashes, hashes every word of every built page, and fails on a match; CI runs it on the fixture build and, in `verify`, on the real build before every deploy, which covers the workspace's document pages too (R-076). The name remains in this repository's history from the earlier commit.

## 2026-12-07: the home page opens with who you are, then every project by category

Tasks T-33 (part) of the site's design, from amendments S-2 and S-4 that the owner approved on 2026-12-07 (R-001, R-002, R-016, R-078 rules 1 and 2).

- **Home**: the hero first, then Work, Experience, About, Contact. The AI portfolio block, Skills, "How I work with AI" and Home lab are removed, with their tabs (`skills`, `ai`, `lab`), chords (`g s`, `g a`, `g l`) and shell entries (`skills`, `infra`, `ai`, `skills/`, `infra.md`, `ai-workflow.md`).
- **Work** (and `/projects`): every project once under AI systems, Web, Backend and infrastructure, and Systems (C and C++, Go), each a compact card: name, one sentence, phase or period, links. Tokos is under Web. The crypto-payments store is no longer shown here.
- **Not yet**: the decoration trimming and the shell's other commands (R-078 rules 4 and 5), the hero's new role line and the CV (R-079), and the pages of the other repositories, each with its own task. The four C and C++ projects join Systems when ask-boris pins them.

## 2026-12-07: the Tokos admin panel page

Task T-32 of the site's design, from amendments S-2 and S-3 that the owner approved on 2026-12-07 (R-070, R-073, R-076).

- **`/projects/tokos-admin-panel`**: what it is, the architecture diagram, how it was built and the key decisions, all the owner's approved text in `data/tokos.ts`. It names no client, partner or account and links no repository. Its origin is recorded in `CONTENT_REVIEW.md`.
- **`/projects`** gains an "Other projects" group, with this page first; the other repositories join it with their own task. The sitemap lists the page.
- **Tests**: the page's parts and text, no account name or repository link on it, and the private strings recorded in `CONTENT_REVIEW.md` on no page of the site; the accessibility checks include the page.

## 2026-12-07: project pages lead with the idea and the architecture

Task T-30 of the site's design, from amendment S-2 that the owner approved on 2026-12-07 (R-077), after a prototype of `/projects/platform` shown in chat.

- **Project pages** now show, in order: what it is (the brief's "Purpose"), the architecture (the design's first diagram, the others behind one toggle), how it was built (the design's "Summary"), key decisions (each decision record's title and first sentence, linked), and every document folded behind one line. Each part is taken whole from its document and says which; a part whose document does not exist is left out. The gate table is folded under the phase.
- **`lib/workspace/overview.ts`** finds those parts by their headings; nothing on the page is written by the site.
- **Tests**: the parts and their order, their text against the documents, one diagram shown, the documents folded, a project with only a brief; the keyboard path now opens the folded documents.

## 2026-12-07: page scores on every deploy

Task T-16 of the site's design in the portfolio workspace (R-026; the owner's answer to site OQ-023: page speed is published and blocks nothing, an accessibility fault blocks).

- **Measuring**: `scripts/measure-pages.mjs` runs Lighthouse (mobile settings) three times on `/`, `/projects` and `/system/docs/decisions` of the build about to go live and keeps the middle score of each. A measurement that cannot be taken is recorded as "not measured" and never stops the deploy.
- **History**: one file per production deploy on the branch `site-metrics`, written by `deploy` after a successful upload; `verify` builds the site again with the history and the new measurement.
- **`/projects/site`**: a "Page scores" table, newest first, with the date, the commit, and each page's two scores.
- **Tests**: the scores and the middle of three runs, the history's order and its broken cases, the table on the built page and its accessibility, and the workflow's one write permission.

## 2026-12-07: the site deploys from its own workflow

Task T-04 of the site's design in the portfolio workspace, with the timer of T-05 (R-020, R-021, R-024, R-025, R-066; ADR-0003 and ADR-0006 there). Needs the owner's one-time setup first (environments, token, variables, required check).

- **`.github/workflows/site.yml`** replaces `test.yml`. `test` as before; `verify` builds from the real workspace, checks one page of each kind for accessibility, and packs the build for Vercel; `deploy` uploads it to production from `main`; `preview` uploads a preview for a pull request after the owner approves the run. Only those two jobs hold the token, and they run none of this repository's code.
- **Timer**: every 3 hours, `scripts/timer-decision.mjs` asks the live site which workspace commits it was built from and builds only when the workspace moved on.
- **`vercel.json`**: Vercel no longer builds from Git. **`scripts/vercel-output.mjs`**: every page at its address without `.html`, the two images as PNG, unknown addresses the 404 page.
- **Real pages** found two faults the fixture had not: tables wider than the page could not be scrolled from the keyboard (they are now focusable and named) and diagram edge labels had too little contrast (they now use the page's colours).
- **Tests**: the workflow's rules are read from the file (`tests/unit/workflow.test.ts`), and the packing has its own tests.

## 2026-12-06: the icon and the sharing image are served as images again

Since the static export (T-01) the two files have no extension, and Vercel served them as `application/octet-stream`; a site showing a link preview may refuse the sharing image. `vercel.json` now gives both `image/png`, as `nginx.conf` already does for the Docker image. A test checks the rule (R-001).

## 2026-12-06: the home page opens with the AI portfolio

Task T-13 of the site's design in the portfolio workspace (R-001, R-002; the owner's answers to site OQ-028 and OQ-036 there).

- **`sections/AiPortfolio.tsx`**: a new first section above the hero: "AI portfolio", the text the owner approved (`data/portfolio.ts`), and links to the projects page and the system page. The hero and every other section are unchanged.
- **`CLAUDE.md`**: the rule that keeps AI out of the hero stays; it now says that the page opens with this block above the hero. **`CONTENT_REVIEW.md`** records the approval and what the text rests on.
- The block gains a link to the Ask page when that page is live (slice 3).

## 2026-12-06: accessibility, narrow screens and keyboard checked on every kind of page

Task T-15 of the site's design in the portfolio workspace (R-025, R-061, R-062). An automatic check (axe, WCAG 2.2 level AA) now runs on one page of each kind in CI, and a fault fails the run; so do sideways scrolling at 360 pixels and the keyboard paths. It found faults on the existing pages too, fixed here with no change to the copy:

- **Contrast**: the line numbers of the home page's editor buffer use `--muted` instead of `bg4`; the status line's muted items (`? help`, `: shell`) use `fg3` on its lighter background; "(working knowledge)" in Skills uses `--muted`.
- **Target size**: the `repository` and `live demo` links of the project cards are 24 pixels tall.
- **Shell**: its output area can be reached and scrolled with the keyboard, and is named "Shell output".
- **New pages**: links are underlined, and long file names wrap on a phone.

## 2026-12-06: privacy note

Task T-14 of the site's design in the portfolio workspace (R-022; the owner's answer to site OQ-024 there: page-view counts stay, with a note).

- **`/privacy`**: who counts page views (Vercel Web Analytics) and what, that pages request nothing from other hosts, that questions and answers on the Ask page are not stored, and that a conversation lives only in the open page. The text is in `data/privacy.ts`, for the owner to approve.
- **Footer**: a `privacy` link on every page. **Sitemap**: lists `/privacy`.

## 2026-12-06: diagrams are drawn

Task T-11 of the site's design in the portfolio workspace (R-012, R-019; ADR-0005 there).

- **`components/workspace/Diagrams.tsx`**: on a page that holds a Mermaid block, the diagram is drawn in the browser, with its source under a "Diagram source" toggle. A block that cannot be drawn stays as text. Without scripts the text is shown. The library (`mermaid`) is loaded only on such pages, from the site itself.
- **Browser tests**: Playwright, in `tests/browser/`, against the built folder; CI runs them after the unit tests.

## 2026-12-06: navigation to the portfolio pages

Task T-12 of the site's design in the portfolio workspace (R-016 to R-018).

- **Top bar**: two new tabs, `projects` and `system`, on every page.
- **Keyboard**: `g p` opens the projects page, `g y` the system page; the help dialog, the shell's `help` line and the README list them.
- **Sitemap**: every page the build made, the project and document pages included.
- **Not found**: links to the projects page as well; under `/projects/<project>/`, with scripts on, it also links that project's page, in case a document was renamed.

## 2026-12-06: project, document and system pages

Task T-10 of the site's design in the portfolio workspace (R-003 to R-011, R-015, R-019). New pages; the existing ones are unchanged. Navigation to them comes with T-12.

- **`/projects`**: the seven projects, each with its purpose in one sentence and its phase.
- **`/projects/<project>`**: the purpose, the phase and the gate table as written in the project's `STATUS.md` (or "could not be read" with a link to the file), and links to every document. No eval or demo part until one exists.
- **`/projects/<project>/docs/<path>`** and **`/system/docs/<name>`**: each workspace document as a page, whole, naming the commit it was built from and linking to the file on GitHub at that commit.
- **`/system`**: how the projects fit together, from `shared/ARCHITECTURE.md`, with links to the shared documents.
- **Styles** for rendered documents in `app/globals.css`; wide tables scroll in their own box, and a row reached by its anchor stays clear of the top bar.
- **CI** builds from the synthetic fixture workspace, so the tests do not depend on what the real workspace holds that day.
- The new pages' short introductions (the lede of `/projects` and `/system`) are copy for the owner to approve.

## 2026-12-06: workspace documents as page content

Task T-09 of the site's design in the portfolio workspace (R-010 to R-014, R-064). Nothing visitors see changes yet; the pages come with T-10.

- **`lib/workspace/markdown.ts`** turns a workspace document into HTML at build time, with `unified` and `remark`/`rehype` (build-time only, nothing is sent to the browser). The whole file is shown. Raw HTML in a document is shown as its characters and never passed through. Headings get GitHub-style anchors. A link to another document leads to its page on the site; a link to any other file leads to it on GitHub at the built commit. A link with an unsafe scheme is shown as text, and an image as a link to it, so a page loads nothing from another host. `D-NNN` and `C-NNN` in running text link to their row on the decisions or contracts page when that row exists, and register rows get those anchors. Mermaid blocks stay marked for drawing (T-11).
- **Tests** on a fixture document with every kind of content, the broken cases included. Tried once on all 78 real documents: about two seconds.

## 2026-12-06: reading statuses and documents from the workspace

Tasks T-07 and T-08 of the site's design in the portfolio workspace (R-003, R-005 to R-007, R-009, R-017, R-068). Nothing visitors see changes yet; the pages that use these come with T-10.

- **`lib/workspace/projects.ts`**: the seven projects, and each one's purpose: the first sentence of its row in the workspace README's table "What is in here".
- **`lib/workspace/status.ts`**: a project's phase and gate table from its `STATUS.md`. Anything not in the fixed form is "could not be read", never guessed.
- **`lib/workspace/documents.ts`**: which workspace files become pages (each project's brief, spec, status, changelog, open questions and every Markdown file under `docs/` and `contracts/`; every Markdown file of `shared/`; the root README), their addresses, and a reader that refuses any other file. `CLAUDE.md` files get no page.
- **`tests/fixtures/workspace/`**: a small synthetic workspace with the broken cases. Tried once against the real workspace as well: 78 documents, every status read.

## 2026-12-06: the build reads the portfolio workspace

Task T-05 of the site's design in the portfolio workspace (R-020, R-021; ADR-0002 and ADR-0003 there), first half. Nothing visitors see changes yet.

- **`scripts/fetch-workspace.mjs`** runs before every build: it fetches `bok1c4/portfolio-workspace` with Git at one commit of `main`, and its results branch `eval-results` without file contents when that branch exists (it does not yet), and writes `.workspace/manifest.json`. No key, no API.
- **`/build.json`**: the built site names the commits it read.
- **`lib/build/changed.mjs`**: the decision a timer will take, build only when the workspace moved on, with tests. The timer itself comes with the deploy workflow (T-04), since without a deploy it has nothing to start.
- **Docker**: the build stage installs Git.

## 2026-12-06: MIT licence

Task T-03 of the site's design in the portfolio workspace (R-023; decision D-040 there, the owner's answer to site OQ-025). `LICENSE` is the MIT licence for the code, with a closing sentence that the owner's texts, CV and images are not covered. A test reads it.

## 2026-12-06: the site is exported as static files

Task T-01 of the site's design in the portfolio workspace (R-001, R-060; ADR-0001 there). Every page was already made at build time; now the build writes the whole site as static files to `out/`, so nothing can run on a server. Every address answers as before.

- **`next.config.ts`**: `output: "export"` instead of `"standalone"`.
- **Route files**: `icon.tsx`, `opengraph-image.tsx`, `robots.ts` and `sitemap.ts` are marked static; the icon and the sharing image are made once at build, as PNG files.
- **Docker**: the image builds with `npm ci` from `package-lock.json` and serves `out/` with nginx on port 3000 (`nginx.conf`). No Node at run time. Checked by hand: every existing address answers, an unknown one gets the 404 page.
- **Tests** (`tests/build/`): the built folder holds no server code, every existing address answers, every existing home page section is there, and the two images are PNG files.

## 2026-12-06: tests and CI

The site is now the `site` project of the portfolio workspace, whose brief, spec and design the owner approved on 2026-12-04 and 2026-12-06. This is the first task of its build (T-02 of `site/docs/design.md` there). Nothing visitors see changes.

- **Tests**: Vitest for unit tests in `tests/unit/`, run by `npm test`; a `typecheck` script; a small static server in `tests/support/` that serves a built folder as production does, with its own test.
- **CI**: `.github/workflows/test.yml` runs lint, type check, build and tests on every pull request and push to `main`, with a read-only token and no key.
- **CLAUDE.md** and **README.md**: where the brief, spec and design live, how tests name their requirement, the new commands.

## 2026-12-02: the CV prints on one page in every browser

The owner reported that printing the CV gave two pages, and sent a Firefox print preview from another machine in which the page overflowed by five lines. On Windows, Chrome and Edge printed one page with 3 pt to spare and Firefox printed two. No text changed.

- **Font** (`app/resume/page.tsx`, `app/globals.css`, print only): the CV is set in Carlito, bundled with the site through `next/font`, instead of the system font. A system font is a different typeface on each OS, with different widths, so the same text wrapped onto more lines on the owner's machine than on Windows (Segoe UI), where the fit was tuned. Carlito covers Serbian Latin (Lato, tried first, does not: the "č" in Zaječar fell back to another font). `PrintButton` loads the font when `/resume` opens, since a font used only in print is otherwise fetched too late for the first print. The on-screen `/resume` is unchanged.
- **Bullets** (`app/globals.css`, print only): the lists use a text bullet in the body font. Firefox sets the native disc in its own bullet font, which made each bulleted line about 0.5 pt taller than in Chromium; over 28 bullets that pushed the languages line onto a second page.
- **Blank page** (`app/layout.tsx`): the body's `min-h-dvh` is dropped in print (`print:min-h-0`); in Firefox it added an empty second page even when the content fit.
- **Spare room**: the 0.04rem gap between list items is removed in print, which leaves about 14 pt (a little over one line) at the bottom of the page in Chrome, Edge, and Firefox.
- **CV PDF** regenerated: one A4 page.

## 2026-12-02: "How I build with AI agents" on the CV

The owner asked for a short section on the CV about building with AI agents, with Arena and Rootkit as the examples, and approved its text and the cuts that keep the CV on one page; recorded in `CONTENT_REVIEW.md`.

- **`/resume`**: a new section, "How I build with AI agents", between Projects and Skills: decisions first, in writing; agents build and separate agents review; the owner verifies, with Rootkit (React/TypeScript, 220 tests) and Arena (functional ECS game, 73 tests) as examples. The text lives in `data/resume.ts` (`aiAgents`) and is shown on `/resume` only. Arena and Rootkit stay `siteOnly` in the Projects list.
- **Shortened to keep one A4 page** (the same text feeds the site, so the hero subline, the Fairphone descriptor, and the skills list change there too):
  - Header subline: "Belgrade, Serbia · Remote (CET) · Open to relocation in Europe · Full-time or part-time backend, full-stack, or DevOps roles · B2B or employee" (drops "Based in", "friendly", "Looking for", "with flexible working hours", and "contractor"). The contact paragraph on the site keeps the full wording.
  - Summary, last sentence: "I build daily with AI coding agents (Claude Code, Codex) and verify every change myself."
  - Fairphone descriptor: "Owns the EU-side sustainability modules, both live."
  - GHG bullet: "across GHG Protocol scopes 1–3" is removed.
  - 2024 role: "plus their React frontends."
  - Skills, Data: "Scheduled jobs" and "Query optimization" are removed.
- **`resume.updated`**: December 2026.
- **CV PDF** regenerated: one A4 page.

## 2026-12-02: Rootkit project

The second of the owner's finished course projects; all text comes from the project's brief (`PORTFOLIO.md` in the owner's project folder, measured at commit `cabda86` of `bok1c4/rootkit`), recorded in `CONTENT_REVIEW.md`.

- **Projects**: Rootkit (a bilingual plant shop UI prototype with a text agent, in React and TypeScript) is added after Arena, with links to the public repository and the live demo on GitHub Pages. Like Arena it has no screenshot and is `siteOnly`, so `/resume` and the CV PDF are unchanged and the PDF is not regenerated.
- **Arena**: "70 browser tests" becomes "73 browser tests", following the project's updated brief (a Serbian and English interface switch was added with its tests).
- Left out pending the owner's decision, as for Arena: the course context and how the project was made.

## 2026-12-01: Arena project

The first of the owner's finished course projects; all text comes from the project's brief (`PORTFOLIO.md` in the owner's project folder, measured at commit 445ef22 of `bok1c4/fp-arena`), recorded in `CONTENT_REVIEW.md`.

- **Projects**: Arena (browser game on a custom-built ECS engine in functional-style JavaScript) is added after Insightify, with links to the public repository and the live demo on GitHub Pages. No screenshot, on the owner's request.
- **`Project` type**: two optional fields. `demo` (a "live demo ↗" link on the card and a `demo:` line in the shell's `open <slug>`) and `siteOnly` (the project is left off `/resume`).
- **CV unchanged**: Arena is `siteOnly`, so `/resume` and the CV PDF are the same as before and the PDF is not regenerated.
- Left out pending the owner's decision: the course context and how the project was made.

## 2026-11-21: software engineer, not a client's developer

The owner asked for the summary to stop introducing them as a Fairphone/Odoo developer and to use "engineer"; sources are in `CONTENT_REVIEW.md`.

- **Title**: "Software Developer" becomes "Software Engineer" in the hero tagline, the `/resume` header, the Open Graph image, the JSON-LD job title, and the shell (`whoami`, `neofetch`). The site title and description read "Software Engineer, backend-focused (Python, Go, PostgreSQL)". The role titles under Experience are unchanged.
- **Summary** (About, `/resume`, `cat about.md`): opens with the role and the stack ("Software engineer with a backend focus: Python, Go, Rust, and PostgreSQL. Building for the web since 2022.") instead of "Python/Odoo developer at Fairphone since 2025". The second paragraph says how the owner works (features from requirements to deployment, building something new while maintaining what is in production, learning by building) and ends with AI coding agents (Claude Code and Codex: the owner writes the brief and reads and verifies every change), which replaces the DevOps sentence on the owner's request.
- **Hero highlights**: the services line comes first; the Fairphone line follows as "In production at Fairphone (2025 – present): carbon accounting and critical-material traceability modules in Python and PostgreSQL", without "Odoo 16".
- **Skills**: "Odoo module development" moves after the Go and NestJS items in Backend.
- **About**: the university card adds "a master's degree is planned after". Not on `/resume` or the CV.
- **`CLAUDE.md`**: the copy rule now allows AI as the last sentence of the summary and records the engineer-first positioning; also notes on anchors, hardcoded copy, the shell, and the one-page print budget.
- **CV PDF** regenerated: one A4 page.

## 2026-11-07: resume update

Resume content from the owner's text of 2026-11-07; sources are in `CONTENT_REVIEW.md`, and the Fairphone details in `PROJECT_ARCHITECTURE.md`.

- **Fairphone**: the descriptor reads "Python · Odoo 16 · PostgreSQL · OWL · GitLab. Responsible for the EU-side sustainability modules, both in production." Six bullets replace four: FairMaterials (tungsten added, 1 µg rounding, signed material ledger), GHG collectors (kgCO₂e, rule-matched emission factors, per-period currency rates), resumable background jobs, reporting (OWL dashboards, materialized views, FairMaterials dashboard load from 2.8 s to 0.55 s), the CDC API prototype, and the full cycle.
- **2023 role**: "Frontend Developer (part-time internship)" becomes "Frontend Developer (part-time)".
- **2022 role**: "Built and styled websites in HTML and CSS" adds JavaScript.
- **Projects**: SnapSyncAi (AI image-editing SaaS) is added after the crypto store, without a link because its repository is private; its problem statement is composed from the owner's bullet. Insightify adds "OpenAI GPT-4o" to the stack and names GPT-4o (direct API calls, later the Assistants API) in its bullet. To keep the CV on one page, the RPG campaign manager and the Systems & networking in C/C++ project are removed (C/C++ stays under Languages).
- **Skills**: Frontend adds Odoo OWL; Data names PostgreSQL features and adds MongoDB; "Also: AI-assisted development (Claude Code, Codex)" becomes a "Generative AI" group. A group's `usage` now follows its items after a semicolon on `/resume`.
- **`/resume`**: the Education section becomes "Education & languages", with English (fluent) and Serbian (native) under the degree. A role without a descriptor shows its place on the title line.
- **CV PDF** regenerated: one A4 page.

## 2026-11-07: verified facts, five projects

Content corrected against the owner's verified facts; sources are recorded in `CONTENT_REVIEW.md`, and what may be said about each system in `PROJECT_ARCHITECTURE.md`.

- **Summary and hero**: "close to five years of hands-on web development" (it counted school internships) becomes "Python/Odoo developer at Fairphone since 2025 … building for the web since 2022". The Fairphone hero bullet names what the modules do (carbon accounting, critical-material traceability) instead of "data pipelines"; Rust joins the services line.
- **Fairphone**: the web shop and API gateway bullet is removed (another team's project). New bullets for FairMaterials (from scratch, in production since August 2026) and GHG carbon accounting (ESG backport from Odoo v19 to v16). "Replication of ERP data into analytical warehouses" becomes a change data capture API prototype. "Production VPS" becomes production, with GitLab merge-request review. The engagement reads "Contracted via KIBNET, Belgrade".
- **2023 internship**: the C#/.NET bullet is removed.
- **Projects**: an e-commerce store in Rust with crypto payments (self-hosted on Forgejo, no public link) and Insightify (linking the public Go service `website-scraper`) are added; the Order & revenue management platform is removed. `toy_store` and the RPG campaign manager are labelled university projects; `toy_store` gains the API gateway point and Nginx rate limiting. The C/C++ and RPG entries are tightened for space.
- **Skills**: Rust and Forgejo Actions added; C# (.NET) and motion & graphic design removed; "ERP data replication" becomes "Change data capture".
- **Single source**: the projects lede ("5 projects, 4 with public code") is computed from `data/projects.ts`, and the contact availability text moves into `data/personal.ts`.
- **`/resume`**: the repo link (or the no-repository note) sits on the project's title row. Print CSS sets a light color scheme, so Chromium on Windows no longer paints dark page margins.
- **CV PDF** regenerated: one A4 page.

## 2026-09-24: close to five years

"Four years of hands-on web development" becomes "close to five years" in the hero highlight and the summary (About and `/resume`), on the owner's request. The CV PDF is regenerated.

## 2026-09-23: content matched to the CV

The owner's CV (`public/Boris_Nikolic_CV.pdf`) is now the source of truth; the site says what it says, in the same words where the CV has them.

- **Hero**: "Software Developer · Backend-focused Full-Stack (Python, Go, PostgreSQL, React)" with the sub-line "Based in Belgrade, Serbia · Remote friendly (CET) · Looking for full-time or part-time roles with flexible working hours · B2B contractor or employee" (the availability clause added on the owner's request after the CV was written), four highlights drawn from the CV, and a primary "download cv" button (`/Boris_Nikolic_CV.pdf`, also `g d` and the shell's `cv` command). The name is written Boris Nikolić, as on the CV.
- **About and `/resume` summary**: the CV summary verbatim (first person). No "four years of professional experience" wording, nothing that leads with AI.
- **Experience**: four dated roles, newest first, with the CV's bullets: Fairphone (2025 – present, B2B contract), independent full-stack developer (2024), frontend developer internship (2023, Zaječar), web development intern (2022, Zaječar). The 2023 entry also notes C# codebases on .NET in a Windows environment, added on the owner's request after the CV was written. The story timeline and the "over 50 projects" line are gone.
- **Projects**: four cards in CV order (E-commerce platform, Systems & networking in C/C++, Order & revenue management platform, RPG campaign manager), each with a one-line problem statement, stack tags, two or three highlights, and a repo link where one exists. No images: none of the repositories contains a screenshot or diagram. The case-study pages under `/work/` and their components are removed; the Fairphone work is under experience.
- **Skills**: the CV's six groups, short, no tools or plugins. Secondary items are labelled "working knowledge". C# (.NET) was added to Languages as working knowledge on the owner's request after the CV was written.
- **Home lab** trimmed to Forgejo, hardened Linux servers, Prometheus and Grafana, plus two free-time items the owner added the same day: IRC chats hosted over Tor onion services and I2P garlic routing, and Rust implementations for systems work. Penetration testing and red or blue team material are off the main page.
- **Education**: BSc Software Engineering, Singidunum University, Belgrade, expected 2027.
- **SEO**: title, description, and Open Graph values are "Boris Nikolić · Backend-focused Full-Stack Developer (Python, Go, PostgreSQL)"; the OG image shows the tagline and sub-line.
- **AI section** kept, with the "daily pair" phrasing, plugin names, and the tools pane removed; its `/resume` counterpart is the Skills line only.
- **Removed**: `public/resume.pdf` (the generated PDF; the CV file replaces it), `app/work/[slug]`, `components/casestudy/*`, `components/diagrams/*`.
- **Follow-ups the same day**: the CV PDF is generated from `/resume` again (one A4 page) so the download matches the site, replacing the owner's designed PDF on request; the 2023 employer reads "High school partner company"; the summary's second sentence and the hero's third bullet describe the DevOps side with security in mind (hardened Linux servers, Docker, CI/CD pipelines, monitoring) instead of C/C++ systems code, which stays under Projects and Skills. The DevOps sentence includes deploying and managing services, and every availability line names backend, full-stack, or DevOps roles.
- **Relocation** (owner's request the same day): the hero sub-line and the CV header add "Open to relocation within Europe"; the contact lede and the shell's `open to` fact say it is for hybrid roles with a couple of office days a week. The CV PDF is regenerated.
- **NestJS** (owner's request the same day): Node.js/Express becomes NestJS in the hero highlight, the summary, the 2024 role bullet, and the Backend skill item (now "NestJS (Node.js, Express)"). The CV PDF is regenerated.

## 2026-09-22: home page order

The work first, then how it gets done. New order: hero, case studies, story, skills, AI workflow, home lab, about, contact. Before, the AI workflow sat directly under the hero and the case studies came third, which front-loaded the page with process before a visitor had seen any work. The tab bar, the `?` help dialog, and the Open Graph image follow the new order; section ids and keyboard chords are unchanged.

## 2026-09-18: four years, C#/.NET, warmer AI copy, one-page resume

- **Experience**: four years of professional experience (owner's statement, first stated as three, corrected to four the same day): the first year frontend only, then backend servers alongside frontend websites, then both at once, full stack. The story gains a "backend servers" commit between "frontend developer" and "software developer"; every "two years" line updated.
- **C# and .NET**: systems work in high school (owner's statement); added to the high-school timeline entry and to the Languages skill group as a secondary item.
- **AI copy**: "AI agents in the loop" replaced by "AI as a daily pair" across the hero, about, site description, resume, and OG alt text. The AI section now explains how AI is used (a codebase I'm new to, from the ground up, the everyday, memory and specs) instead of listing tools; plugin names stay in the skills group. Sub-pane headings "claude code" and "mcp servers" renamed to "day to day" and "real systems" on the site and in the shell.
- **Resume on one A4 page**: the core competencies section removed (it duplicated Skills and the role bullets), the Fairphone AI bullet removed (the summary makes the AI point once per document), project descriptions and the projects note tightened, the Path line hidden in print, print CSS reduced to 8.6pt with tighter margins, and the html background forced white in print. `public/resume.pdf` regenerated: one A4 page.
- **Follow-up wording**: the principle "AI in the loop, developer accountable" retitled "AI writes, I answer for it"; the hero story now shows the arc ("from frontend-only work to full-stack platforms"); the AI-assisted workflow skill line describes usage instead of listing tools.
- **Home lab expanded** (owner's statement): locally hosted VMs for privacy and security work (Qubes OS, Whonix, Tor and onion services) and penetration testing with red and blue team practice against the owner's own lab. New `vms` and `security` entries in the home lab section, a sharper intro ("attacking and defending them"), Penetration testing and the VM stack added to the Security and networking skill group, and the resume's Home lab project updated (local blockchains dropped from the resume line for space; still on the site).
- **Anonymous communication hosting** (owner's statement): a new `anonymity` entry in the home lab section ("Self-hosted chats and servers for anonymous communication: onion services on Tor, garlic-routed services on I2P"), I2P added to the Security and networking skill group and to the resume's Home lab stack and description (compact mention).
- **De-duplication pass** (owner flagged the Home lab entry repeating its stack line): resume project descriptions no longer repeat tool names their stack lines already carry (Toy Store, RPG manager, C/C++, Home lab); the resume summary no longer repeats "backend-focused full-stack" from the headline nor enumerates the home lab; the Fairphone role summary reworded so the first bullet does not echo it; the home lab intro no longer duplicates the `origins` row; Tor moved out of the `vms` row (the `anonymity` row owns it); the security skills usage line no longer repeats the home lab `security` row.

## 2026-09-12: broader technology inventory

Added after a scan of the owner's own repositories (public and private; only public ones are named on the site) plus the owner's confirmation for what no repository shows.

- **Skills**: Angular (frontend job, client work, coursework), Express, Laravel, Django, Spring Boot, an MVC practice item, ORMs (Prisma, TypeORM, Mongoose, Spring Data JPA), React Router, Redux Toolkit, Vite, Bash scripting, GitHub Actions and GitLab CI in place of a generic CI/CD item, Jest, Lua. C/C++ promoted to a primary language with a socket-programming item and an "HTTP servers and proxies from scratch" item in the security and networking group.
- **Hero and resume competencies**: "Full-stack delivery" now names React, Angular, and Next.js frontends and Express, Laravel, Django, and Spring Boot backends.
- **Story**: a "frontend developer" commit between university and the current role ("First professional work: building web frontends, Angular included"); the resume path line follows.
- **Also built**: the C++ multi-hop HTTP forward proxy and the C++20 password manager (PostgreSQL, GPG + AES-256-GCM), both public repositories. The resume gains one "Systems and networking in C/C++" project line.
- `CONTENT_REVIEW.md` records what rests on the owner's word (Angular, Laravel, GitLab CI) and what the repository scan verified.
- Print stylesheet tightened (9.5pt body, smaller margins and section gaps) so the longer resume still fits two A4 pages.
- "Working with people" rewritten: requirements gathered directly, trade-offs explained in plain language, modules and features shipped end to end (built, tested, tailored to the production VPS), alongside the stakeholders through delivery. The hero bullet, the Fairphone page, and the resume bullet say the same thing.

## 2026-09-12: terminal-workspace portfolio (branch `feat/terminal-redesign`)

Rebuilt from the previous single-page portfolio over several review rounds with the owner. This entry describes the result.

### Site

- **Look and feel**: JetBrains Mono, gruvbox dark tokens mapped onto semantic tokens in `app/globals.css`, tmux-style window tabs (`components/TopBar.tsx`), a lualine-style status line fixed to the bottom that tracks the section and scroll position (`components/StatusLine.tsx`), bordered panes with titles on the frame, `$`-prompt section headers, `# / ##` markdown-style headings, `[bracketed]` tags.
- **Interactive shell** in the hero (`components/Terminal.tsx`): `help`, `ls [work|skills]`, `cat <file>`, `open <slug>`, `cd`, `git log|status`, `neofetch` (with a pixel-art penguin, `components/PixelIcon.tsx`), `whoami`, `skills`, `homelab`, `contact`, `resume`, `clear`, `pwd`, `echo`, `date`, `uname`, `history`, `theme`, plus a few easter eggs. Tab completion, arrow-key history, Ctrl+L, Ctrl+C, tappable quick commands. The frame is pinned to the buffer's height on large screens and scrolls inside.
- **Keyboard** (`components/KeyboardNav.tsx`): `g` + `h/a/w/l/s/e/c/r` jumps, `:` focuses the shell, `?` opens a help dialog; all ignored while typing.
- **Home page order**: hero (Neovim-style buffer: name, headline "I build platforms and ship software with AI agents in the loop", story line, six capability bullets, key-hinted buttons), AI workflow, work, home lab, about, skills, story (`git log`), contact.
- **AI workflow** (`data/ai.ts`): the six-step loop, prompting practices, the Claude Code setup (CLAUDE.md per repo, superpowers, engineering, qodo-standards plugins, memory and specs), MCP servers (GitLab pipelines, cloud infrastructure, tracker connectors, browser), environment (Neovim, tmux, Linux, Claude Code and Codex).
- **Work**: two pages, `/work/fairphone-odoo-platform` (client work at the level the engagement allows, with a visible note; no diagram) and `/work/toy-store` (full case study with a runtime diagram); a "50+ projects" line; "Also built" with the CMS platform and the RPG campaign manager coursework.
- **Home lab** (`data/homelab.ts`): servers with Forgejo, network and iptables, automated SSH hardening, Grafana and Prometheus, local blockchains, Hack The Box origins.
- **About**: two paragraphs, a university card (2023 – 2027), an off-the-keyboard card, and six working principles in a grid.
- **Working with people**: a seventh capability ("Working with stakeholders"), a "Working with people" list in the work section, stakeholder lines on the client page, and an experience bullet on the resume: direct communication with stakeholders, technical terms and trade-offs explained in plain language to non-technical people, delivery against what they need.
- **Resume** (`/resume`): derives competencies, skills, experience, story, and education from the same data as the site; only the summary, projects, and a note are resume-specific. Prints to A4 with a light palette.
- **SEO**: title template, canonical URLs, Open Graph and Twitter cards, generated OG image (terminal window, JetBrains Mono fetched at build time with a fallback) and favicon (`>_`), sitemap, robots, Person JSON-LD.
- **Accessibility**: skip link, landmarks and heading order, `role="log"` shell output, focus rings in the accent color, screen-reader notes on external links, `prefers-reduced-motion` respected, all text/background pairs at or above 4.5:1.

### Content decisions

- The owner is a Software Developer, finishing a BSc in Software Engineering (2023 – 2027), with two years of professional experience. No Linux administration job is claimed; the operations background is Hack The Box and the home lab.
- Client work is described only at the level the engagements allow: what was built and what it replaced, not how it works inside, and never numbers. The hero never names clients.
- No invented metrics anywhere; the only figure ("50+ projects") is the owner's.
- Removed at the owner's request: the password-manager project, the Sales Report System, the desk-ordering MRP, the website scraper, the message-queue microservice, the Rust platform page, and the diagram components for client systems.

### Files

Content in `data/` (`site`, `personal`, `skills`, `experience`, `projects`, `resume`, `ai`, `homelab`), types in `types/index.ts`, chrome in `components/`, sections in `sections/`, routes in `app/`. `resume.html` and `components/Nav.tsx` from the previous version are gone. Dependencies unchanged; `bun.lock` gained the `@vercel/analytics` entry that `package.json` already had.

### Validation

`tsc --noEmit`, `next lint`, and `next build` pass (11 routes). Driven in the browser: shell commands, tab completion, shell navigation, the `?` dialog and `g` chords, hero and About heights at 1280px, mobile at 375px with no horizontal overflow, the footer clearing the fixed status line, and `/resume` text extraction in ATS order.
