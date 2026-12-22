import { journal, type Article } from "./journal";

const copy: Record<string, Pick<Article, "category" | "title" | "description" | "sections"> & { sourceLabels?: string[]; projectLabel?: string }> = {
  "web-ili-mobilna-aplikacija": {
    category: "Business applications",
    title: "Website, web app or mobile app?",
    description: "Three practical examples: booking training sessions, a computer repair portal and work orders in the field.",
    sections: [
      { title: "Website · A trainer taking bookings by message", architecture: "web", flow: ["See the offer", "Choose a time", "Get confirmation"], paragraphs: [
        "On their phone, a client can see the types of training, prices and available times. The trainer receives the booking in their existing calendar and can free up the slot if a client cancels. Square Appointments is one public example of booking that works on its own or within a website.",
        "For the first version, we build a responsive site in Astro and connect a calendar or booking platform the trainer can maintain. Before launch, we test booking, cancellation and two people trying to reserve the same slot. Tracking packages and progress can be a separate release.",
      ] },
      { title: "Web app · A portal for a computer repair shop", architecture: "app", relatedArticle: { slug: "monolit-ili-mikroservisi", label: "Related · The same portal as a monolith or microservice" }, flow: ["Device intake", "Quote approved", "Pickup notification"], paragraphs: [
        "At intake, the shop opens a work order. The technician records the diagnosis and quote. The customer can follow a link to see whether their device is ready and approve the quote. The shop marks the device ready for pickup once the repair is done.",
        "A first version can use React or Next.js for the screens, an API for business rules and PostgreSQL for work orders and history. We agree what the customer and staff can each see, then test that the link opens only the correct order and that a changed quote requires fresh approval.",
      ] },
      { title: "Mobile app · Equipment maintenance in the field", flow: ["Open a work order", "Record notes and a photo", "Send the report"], paragraphs: [
        "A technician in a basement with no signal opens a previously downloaded order, photographs the equipment and records what was replaced. The office sees the report after the phone reconnects. Odoo Field Service is a public example of worksheets for on-site work.",
        "For a shared iOS and Android app, we can use React Native and Expo, the device camera and SQLite for local drafts. We test interrupted uploads, retries and two devices editing the same order on real phones. If people mostly work in a browser, we check whether an installable progressive web app covers what they need.",
      ] },
    ],
    sourceLabels: ["Square Appointments — online booking", "Astro — pages", "Next.js — server API", "Odoo — field service worksheets", "Expo — camera", "Expo — local SQLite database", "MDN — progressive web apps"],
  },
  "ai-u-svakodnevnom-radu": {
    category: "AI and automation",
    title: "Where does AI really save time?",
    description: "Examples from customer support, meetings and studying, with ways to measure whether AI is helping.",
    sections: [
      { title: "Customer support · Drafting a reply", architecture: "ai", flow: ["Customer question", "Check policy and order status", "Draft for the agent"], paragraphs: [
        "A customer asks whether they can return a product. In this example we connect the tool where the team already receives questions to the shop’s system. The agent gets a draft with a link to the current returns policy and the delivery status, then reviews it and decides what to send.",
        "We start with one type of question and approved sources. A pilot can run with read-only access. We measure time spent on each reply and how often staff edit the drafts, including cases where order information or a rule is missing.",
      ] },
      { title: "Meetings · Who agreed to do what?", flow: ["Agreed transcription", "Draft decisions and actions", "Participant review"], paragraphs: [
        "The team agrees how the recording will be handled before the meeting. We turn the transcript into decisions, owners and open questions. The meeting lead verifies names and deadlines before sending tasks to the team's tracker. For confidential meetings, we choose where the transcript is processed and how long it is kept.",
        "In a pilot, we compare the draft with our notes from several meetings. We pay particular attention to multiple dates, open deadlines and cases where responsibility is only implied.",
      ] },
      { title: "Studying · Practice from your own notes", flow: ["Add notes", "Get practice questions", "Check against the material"], paragraphs: [
        "A student adds notes from one lecture and gets five revision questions with passages from the notes. The assistant should flag when the material is insufficient. The first check is whether the questions cover the lesson and the explanations match the source.",
      ] },
      { title: "Moving from a task to an integration", paragraphs: [
        "At Kibnet, we work alongside the client's team as engineers and consultants. We watch how people finish a real task and see what their tools already support. Then we choose an API, an SDK, an adapter for a legacy system or a custom build. We use AI to speed up prototypes and test preparation, and plan time for a pilot, access checks and approval before changes go live.",
      ] },
      { title: "When we choose a model API, local AI or custom software", paragraphs: [
        "Take one task: a team wants a short summary of a new document and a suggested next step. The choice depends on where the document can be processed, whether a summary is enough, and what happens if the system gets it wrong.",
      ], solutions: [
        { title: "An Anthropic or OpenAI API", detail: "A fit when the team wants to try summarizing or extracting fields quickly and can use an external provider for the approved data. We try the same sample with both APIs and compare accuracy, response time and cost. Before sending anything, we check the data terms and pass only the excerpt needed for the task." },
        { title: "Local AI", detail: "A fit when the document or index must stay on the device or inside the company network. We test the model on representative documents and measure quality, memory, storage and the work needed to run it." },
        { title: "Custom software", detail: "If the summary needs to become a purchase request, we build field mapping, access checks, an approval step and a record of the write. A model can draft a request. The application enforces the rules and a person approves the action. Exact checks such as duplicate detection can run in ordinary code." },
      ], relatedArticle: { slug: "privatni-ai", label: "Compare where private AI processes data" } },
      { title: "What we learned about keeping sources current", paragraphs: [
        "When we compared GitHub revisions, a new commit could change the source link even when the document text stayed the same. Our local knowledge design keeps those two things separate. A collector brings in updates from approved sources, search returns an excerpt with its exact revision link, and a model can optionally draft an answer from the selected excerpts. The same change report can start a blog draft for the author to check before publishing.",
      ] },
      { title: "From my work · Questions and changes in Odoo", flow: ["A question in plain words", "An answer linked to records", "A proposed change", "A person approves"], paragraphs: [
        "“Which customers are late with payment?” I am designing Odoo Copilot to answer that from the data in Odoo and show the records behind the answer. When it proposes a change, a person sees exactly what will change before approving it. The model cannot trigger the approval itself.",
        "The second job is an import file that Odoo refuses. The tool should run Odoo's own import check, explain the error, propose a corrected file and check it again. The project is in an early build, for a demo Odoo with a fictional company.",
      ], solutions: [
        { title: "Odoo Copilot", href: "/projects/odoo-copilot", detail: "The project page and its current phase." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Related · How my projects work together" } },
    ],
    sourceLabels: ["Open WebUI — answering from documents", "Anthropic — Claude Messages API", "OpenAI — structured model outputs"],
  },
  "privatni-ai": {
    category: "AI and automation",
    title: "Private AI on your computer or at work",
    description: "What a local assistant can do with your notes, and how a team can search internal procedures.",
    sections: [
      { title: "Personal use · Notes and transcripts on your computer", flow: ["Choose a folder", "Ask a question", "Open the source"], paragraphs: [
        "An independent consultant can ask what they promised in the last meeting and get a draft list with a passage from their notes. A student can generate revision questions from material they already have. Bring a few typical documents and questions to a setup consultation.",
        "One option is a local model served through Ollama and an interface like Open WebUI. On a Mac mini or workstation, we measure response speed and check whether the model handles a typical document. If the content must stay on the device, we check where search, document processing, transcription and any add-ons run.",
      ] },
      { title: "For a business · An assistant for internal procedures", flow: ["Employee signs in", "Search permitted documents", "Answer with a source"], paragraphs: [
        "An employee asks who approves purchases above a threshold and gets a link to the current procedure. Finance staff can see additional sources for their role. A background job picks up approved changes and refreshes the index, so the team can check which version of a policy the assistant used.",
        "A pilot can start with one folder and one group. We index the documents for search, restrict access by role and test a question whose source the user cannot access. The team can see what was indexed, when, and where questions and documents are processed.",
      ] },
      { title: "Buy hardware or rent a GPU?", privateAiComparison: true, paragraphs: [
        "We can try a larger model on a rented GPU with approved or sample data. We measure response time, memory and how many tasks pass review. Eight hours a day is up to 240 instance hours in a 30-day month, plus possible storage and transfer charges. Availability after shutdown depends on the provider.",
        "If data must stay within the company network, we pick a model and supporting services that can run there. For a private cloud or rented GPU, we agree on location, access, retention and deletion. We make the hardware purchase decision after measuring a real workload.",
      ] },
    ],
    sourceLabels: ["Ollama — embeddings and retrieval", "Open WebUI — connect a local model", "Open WebUI — offline operation", "Apple Mac mini — specifications", "Runpod — GPU availability after shutdown"],
  },
  "online-naplata": {
    category: "Payments",
    title: "What does online payment look like in practice?",
    description: "Cards, IPS, payment links and crypto, with simulations for delayed and repeated payment confirmation.",
    sections: [
      { title: "Booking deposit · A payment link", architecture: "payment-link", flow: ["Agree on an appointment", "Send a deposit link", "Confirm the booking"], paragraphs: [
        "A photographer sends a deposit link with a quote. The client opens the payment page on their phone. After payment is verified, the booking is confirmed and the client receives instructions. For a few payments a week, we first check whether their existing provider offers payment links and a transaction list.",
      ] },
      { title: "Serbian shops · IPS at checkout and QR on an invoice", architecture: "payment-ips", flow: ["Order or invoice", "Pay in the bank app", "Match the payment to the order"], paragraphs: [
        "With IPS SKENIRAJ on a store's site, the customer pays in their bank app. An invoice with an NBS IPS QR code is another common case: the code fills in a payment order. We agree where confirmation comes from for each. For invoice payments, we can match the bank statement using the amount and reference.",
        "The customer sees their order status, and the team sees payments that need review. We test wrong amounts, missing references and payments that arrive after cancellation.",
      ] },
      { title: "Selling a course · Card checkout and access after payment", architecture: "payment-card", flow: ["Hosted checkout", "Server confirms payment", "Course access enabled"], paragraphs: [
        "The buyer opens the payment provider's hosted card page. A server event (webhook) informs the application of the payment. We verify the event and transaction status and grant access once. The buyer can receive confirmation even if they closed the window after paying.",
        "We choose a provider based on the merchant's country, currency, payouts and refunds. In a test environment we check successful, failed and delayed payments, repeated webhooks and refunds. Stripe Checkout is one option wherever it supports the merchant.",
      ] },
      { title: "Crypto payment · An expiring invoice", architecture: "payment-crypto", paragraphs: [
        "In the educational checkout, we issue a request with an amount and a deadline. The application checks confirmations and matches the payment to the order. Before going live, we agree how to handle wrong amounts, late payments and merchant records. Spending keys stay separate from the payment tracking system.",
      ] },
    ],
    sourceLabels: ["Stripe — payment links", "NBS — IPS at online stores", "NBS — paying bills with an IPS QR code", "Stripe Checkout — order fulfillment", "Stripe — availability by country"],
  },
  "digitalna-privatnost": {
    category: "Privacy and infrastructure",
    title: "Virtual machines, private communication and a Monero node",
    description: "What we can set up on your equipment: separate Linux and Windows machines, access through VPN and Tor, private communication and a Monero node.",
    sections: [
      { title: "Work phones and confidential conversations", grapheneProfiles: true, messagingComparison: true, paragraphs: [
        "A journalist may need to protect a conversation with a source. A public official or their team may need to separate public accounts and social media from internal communications. We consider GrapheneOS on a supported device and check apps, updates, backups and account recovery.",
        "SimpleX Chat uses invitations and can work without a phone number or public username. XMPP is federated and lets users choose a server. Compatible clients with OMEMO enabled encrypt message contents end to end. Metadata exposure, notifications and backups still matter.",
      ] },
      { title: "What can run in a virtual machine", paragraphs: [
        "A virtual machine is a separate computer inside your own computer or server. It can have its own system, network and access rules. We set machines up on equipment or a server you choose, and access and keys stay with you.",
        "On Linux, that can be an internal service, a database or a Monero node. A Windows machine makes sense when accounting software or an older tool only runs on Windows, so we keep it apart from the rest of the network. Sensitive browsing can have its own machine whose traffic only goes through Tor.",
        "We write repeatable steps as scripts in Bash, PowerShell or Python: creating a machine from the same template, firewall rules, updates and backups. A snapshot helps before a risky change, but it does not replace a backup on another device. That is why we also test restoring the data.",
      ] },
      { title: "Virtual machines without public IP addresses", architecture: "privacy", paragraphs: [
        "If a service does not need to be reachable from the internet, we give its machine only a private address. Administration goes through a VPN, with firewall rules deciding which devices and network segments can reach each service. We test access from restricted segments and what happens if the VPN tunnel drops.",
        "Whonix separates applications in the Workstation from the Gateway that routes their traffic through Tor. In a VPN-then-Tor setup, the internet provider sees the VPN connection. For a public website, the last hop is a Tor exit relay. Each part of the route sees different information, and any privacy benefit depends on configuration and who you are protecting against.",
      ] },
      { title: "Example · A node, a view-only wallet and offline signing", moneroWorkflow: true, paragraphs: [
        "If you want to accept Monero without relying on someone else's node, we can set up a full node with its own copy of the chain. We have set this up before, on a Unix gateway. The node synchronizes and verifies the chain. A view-only wallet uses a private view key to track incoming payments, while a separate offline machine holds the private spend key and signs transactions.",
        "A view-only wallet can identify incoming payments. For an accurate picture of what has been spent, it needs additional information from the signing wallet. In an educational checkout, this lets a service check orders while the ability to spend stays on a different device.",
      ] },
      { title: "What a signing rehearsal teaches", paragraphs: [
        "We first go through the whole cycle with a small amount. That shows whether the files move in the right order and whether the person doing it knows what to check on the screen.",
      ], solutions: [
        { title: "Balance first, then the transaction", detail: "The view-only wallet first receives the data on spent outputs. A transaction prepared before that is deleted and built again." },
        { title: "Read the address and amount before signing", detail: "The offline machine shows both. It is the last place where a wrong address can be caught." },
        { title: "Full shutdown", detail: "The machine that holds the key is shut down completely. A snapshot of its memory could contain the unlocked key." },
        { title: "Less disk space", detail: "A pruned node saves about two thirds of the space. Pruning an existing database does not shrink the file itself, so a new copy is made for that." },
      ] },
      { title: "Choosing what to separate", paragraphs: [
        "We use the same principle in software work: the part that displays information can be separate from the part authorized to act. When reducing dependence on a provider, we compare self-managed and federated options by who maintains them, who has access and how data can be moved or restored after a failure.",
      ] },
    ],
    sourceLabels: ["GrapheneOS — device support and security", "SimpleX — user guide", "XMPP Standards Foundation — OMEMO", "Whonix — Gateway and Workstation", "Tor Project — using Tor with a VPN", "Monero — offline signing and view-only wallets", "Monero — remote nodes", "Tor Project — traffic visibility with Tor and HTTPS", "Mullvad — example of what happens when a VPN disconnects", "Monero — what a full node does", "Monero — what a view-only wallet can see", "SimpleX — private message routing", "SimpleX — migrating data to a new device", "XMPP Standards Foundation — Message Archive Management (MAM)", "GrapheneOS — isolated user profiles", "GrapheneOS — access to files and contacts", "Whonix — risks of combining Tor and tunnels", "cloud-init — configuring a Linux machine on first boot", "Microsoft — PowerShell scripting", "Monero — pruning a node"],
  },
  "monolit-ili-mikroservisi": {
    category: "Privacy and infrastructure",
    title: "Monolith or microservices? What happens when something fails?",
    description: "Compare two architectures for a computer repair portal. Simulate a slow database query or a worker crash and follow orders, notifications and recovery.",
    sections: [
      { title: "Two versions of the same portal", architectureComparison: true, paragraphs: [
        "The shop takes in devices and manages work orders. When an order is ready, it adds a notification to a durable queue. The portal and queue do the same work in both examples. The difference is where the notification worker runs: inside the portal process or in a separate service.",
      ] },
      { title: "What the comparison shows", paragraphs: [
        "In this simulation the worker crash stops the monolith because the API and worker share a process. A modular monolith can also run background work in a separate process. That smaller change is worth trying when the goal is to isolate delivery alone. A microservice can be a better fit when notifications need independent releases, scaling or team ownership.",
        "A slow order query affects both versions. We check the query plan, connection wait and lock waits before choosing a change, then repeat the measurement under the same load.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Related · Database slowdown and external service outage simulations" } },
      { title: "Verify recovery all the way through", paragraphs: [
        "Restarting the process is the first step. Then we check that committed orders are still present, the queue drains and each job produces at most one delivery under the agreed fulfillment flow. Running a separate service also calls for queue monitoring, an interface contract and retry rules.",
      ] },
      { title: "From my work · A shared base for several services", flow: ["Service description", "Tests", "Release", "Logs and measurements in one place"], paragraphs: [
        "With several services, each one needs releases, keys, usage limits and monitoring. To avoid building that again every time, I built a shared platform. A service describes what it needs once, and the platform releases it only after its tests pass.",
        "Calls to AI models go through one point, where they are counted and limited. Most of the first stage is built and checked with a sample service. The price of this approach is extra maintenance, so a single application usually does not need it.",
      ], solutions: [
        { title: "Platform", href: "/projects/platform", detail: "The project page and its current phase." },
      ] },
      { title: "Idea · An agent that looks for the cause of a failure", flow: ["A failure caused on purpose", "The agent reads logs and measurements", "Compared with the real cause"], paragraphs: [
        "When one of several services stops, the clues are often scattered. Incident Agent is meant to collect them and suggest a cause. We cause the failure on purpose and do not tell the agent which one it is, so its answer can be compared with the truth. Its access is read-only and it repairs nothing itself.",
        "For now this is a draft of an idea, with no code or results.",
      ], solutions: [
        { title: "Incident Agent", href: "/projects/incident-agent", detail: "The project page and its current phase." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Related · How my projects work together" } },
    ],
  },
  "provera-pre-produkcije": {
    category: "Privacy and infrastructure",
    title: "What do we check before going live?",
    description: "Testing, security review, deployment and preparing for maintenance.",
    sections: [
      { title: "Features and integrations", paragraphs: ["Unit tests cover business rules, including calculations and status changes. Integration tests exercise the database, payments and external systems. We check important workflows and accessibility in the browser, and use a staging environment for acceptance testing with the people who will use the system."] },
      { title: "Access, failures and recovery", paragraphs: ["A security review covers roles, secrets, configuration, dependencies and event logging. We use OWASP ASVS to select relevant checks for the scope. For release we agree on monitoring, expected load, rollback and a backup restoration drill."] },
      { title: "How we find a bottleneck", flow: ["Trace a slow request", "Measure wait time at each step", "Measure again after the change"], paragraphs: [
        "When a screen is slow, we first measure time spent in external services, waiting for a connection, in SQL and in application code. If the measurements point to the database, we inspect query plans, indexes, lock waits and load. If a job is stuck in a queue, we look at how old it is and how quickly workers process it.",
        "On FairMaterials, I reduced dashboard load time from 2.8 to 0.55 seconds. The OWL dashboard reads through JSON routes backed by materialized SQL views refreshed in dependency order. That shifts some work from opening the dashboard to refreshing its data, so we have to agree on and monitor how fresh the data needs to be.",
      ] },
      { title: "How we design for failure", architecture: "reliability", flow: ["Interrupt a dependency in staging", "Check what the user sees", "Restore it and retry the job"], paragraphs: [
        "Before release, we agree what can wait, how a partial failure is surfaced, and what must be recorded before acknowledging a request. In staging, we simulate a database or service outage, measure where the backlog builds and check recovery without duplicate writes.",
        "For imports split into small jobs, we save progress to resume after interruption. For payments, a stable confirmation reference and order fulfillment key give the retry the same identity. The goal is to recover consistent state when work runs again.",
      ] },
      { title: "Lessons from projects", paragraphs: ["Good assistant answers cover only part of the job. We test unsupported and ambiguous questions, unavailable services and failed outcomes. Business apps get similar checks, such as duplicate invoices, connection loss and users without permission, before real work depends on them."] },
      { title: "From my work · 52 checks of one assistant", flow: ["Questions with known expectations", "Answers scored", "Release allowed or blocked"], paragraphs: [
        "For ask-boris, the former assistant on this site, I built a shared evaluation tool. From December 7 to 18, 2026 it recorded 52 runs: 31 passed, 11 failed and 10 did not finish. All of them are published, including the bad ones.",
        "A pass does not mean every answer was right. In the run of December 18, 49 of 55 cases passed and the thresholds were met. We used the same questions while improving it and loosened some rules along the way, so it could do worse on new ones. That is why we publish the individual cases and a list of those changes beside the score.",
        "An unfinished run does not count as a pass. If the model does not respond or the daily limit runs out, we do not know how good the new version is.",
      ], solutions: [
        { title: "ask-boris results", href: "/projects/ask-boris/evals", detail: "Every run and its individual cases." },
        { title: "Why we retired it", href: "/blog/ask-boris-eksperiment", detail: "What the experiment with free models showed." },
        { title: "Evals", href: "/projects/evals", detail: "How the shared tool works." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Related · How my projects work together" } },
    ],
    sourceLabels: ["OWASP ASVS", "PostgreSQL — reading an execution plan"],
    projectLabel: "Examples of published evaluations",
  },
  "od-brenda-do-objave": {
    category: "Design and content",
    title: "From visual identity to the first publication",
    description: "How design, photography and video work together toward a specific business goal.",
    sections: [
      { title: "Design and visual identity", designWorkflow: true, paragraphs: ["For a new salon or store, brand identity includes a mark, typography and usage rules. Graphic design turns that identity into price lists, packaging and social assets. UI and UX cover a task such as booking or paying, from a sketch in Figma to testing on a phone. For a personal brand, we choose a portrait and profile assets that fit the way a person works."] },
      { title: "Photography", paragraphs: ["A hardware store needs consistent product shots for its catalog. A service company may need photos of its team and premises. A portrait session has a clear composition and intended use. For an event or wedding we agree on the moments to capture and how to deliver them. For a restoration we first assess damage and the amount of retouching needed."] },
      { title: "Video editing", paragraphs: ["Short videos can deliver one tip or feature one product. Longer interviews need an arc, clean audio and chapters. A channel launch starts with a first series and repeatable formats. Campaign edits in tools such as DaVinci Resolve serve a campaign goal, and family films tell a story from approved footage. AI can help with captions, processing or generated frames, with rights agreed and a person reviewing the result."] },
    ],
  },
  "budzet-za-softver": {
    category: "Planning and budget",
    title: "How do you budget for software and AI?",
    description: "Budget ranges for a small site, an internal app, a mobile product and a complex integration.",
    sections: [
      { title: "A website or a small first step", paragraphs: ["A site with ready-to-publish content, a form linked to a spreadsheet or an existing site made installable has a narrower scope. The estimate depends on pages, languages, content, protected accounts and upkeep. In Clutch's sample, most web design projects are under USD 10,000. If the current process lives in a spreadsheet, a consultation can produce a workflow map and estimate before development."] },
      { title: "Custom software, mobile apps and AI", paragraphs: ["Clutch lists roughly USD 10,000–49,000 as a common size for custom software in its international sample. In its mobile and AI guides the typical range is USD 10,000–49,999 for each. The average AI project in the sample is around USD 120,600, which gives context for larger implementations. A one-workflow portal, an offline app and an AI tool with several sources and permission levels have different build and maintenance costs."] },
      { title: "What goes into an estimate", budgetComparison: true, paragraphs: ["We agree on initial scope and acceptance criteria first. We estimate data cleanup, integrations, security, licenses, hosting, GPU time and support separately. Market figures help with planning. Kibnet quotes for the agreed scope and existing systems."] },
    ],
    sourceLabels: ["Clutch — web design", "Clutch — custom software", "Clutch — mobile applications", "Clutch — AI development"],
  },
  "n8n-ai-workflow": {
    category: "AI and automation",
    title: "What can we automate in daily work?",
    description: "Reminders, approvals, supplier price lists and invoices. Examples with Make, Power Automate, n8n and custom software.",
    sections: [
      { title: "Automation options by task", paragraphs: [
        "We choose tools based on the systems a company already uses, the rules the workflow has to follow, and who approves changes.",
      ], solutions: [
        { title: "Reminders and alerts", anchor: "calendar-reminder-workflow", detail: "Built-in calendar reminders can handle simple cases. Make or n8n can connect a calendar, email and SMS while checking the booking status." },
        { title: "Expense and request approvals", detail: "Power Automate can send an approval request in a Microsoft 365 environment and wait for the person responsible to respond." },
        { title: "Supplier price lists and recurring reports", anchor: "supplier-workflow", detail: "A Python or Go script normalizes spreadsheets and matches product codes. A scheduler or n8n runs the script and sends a summary." },
        { title: "Invoice and document intake", anchor: "invoice-workflow", detail: "OCR reads the scan and AI can suggest fields. Rules check totals and duplicates, and a person confirms the draft before it is saved." },
        { title: "Connecting older inventory software", anchor: "inventory-integration", detail: "An adapter turns the old system’s CSV and rules into an API for previews and imports. A purpose-built review screen lets the team choose what to approve." },
      ] },
      { title: "Custom integration · A wrapper for older inventory software", inventoryIntegration: true, paragraphs: [
        "A shop already uses a program that exports inventory and accepts bulk CSV imports. n8n schedules the preview and tells the team when changes are ready. Our adapter reads the old format, matches product codes and compares the data. The review portal shows the differences and sends only approved rows to the adapter. The adapter then prepares an import in the format the existing program accepts.",
      ] },
      { title: "Bookings · Reminders from a calendar", calendarReminderWorkflow: true, flow: ["Appointment booked", "Check its status", "Send one reminder"], paragraphs: [
        "Staff send reminders by hand and sometimes message clients about cancelled appointments. We connect the calendar to email or SMS. A scheduled job reads the current status and sends the reminder once. A built-in calendar feature or a scheduled n8n workflow with rules will usually cover this case.",
      ] },
      { title: "Purchasing · Comparing supplier price lists", supplierWorkflow: true, flow: ["Fetch CSV and XLSX", "Match product codes", "Show changes"], paragraphs: [
        "A computer store receives spreadsheets from three suppliers. A Go or Python script normalizes columns and currencies, matches item codes and builds a daily price report. n8n can schedule the job and send the report. Purchasing can review exceptions before import.",
        "We check duplicates, unknown item codes and unavailable files. We measure review time and how many automatic matches need correction.",
      ] },
      { title: "Document intake · A draft for human review", invoiceWorkflow: true, flow: ["PDF or scan", "Suggested fields", "Review and export"], paragraphs: [
        "If invoices arrive in different layouts, OCR can extract text and a model can suggest the invoice number, dates and line items. Rules check totals and duplicates. Staff approve the data before import. n8n can connect the steps. A queue with more demanding recovery and audit needs can be built as its own service.",
        "We begin with an approved sample of real documents. We test readable and unreadable scans, wrong totals and missing fields, then measure per-field accuracy and manual corrections.",
      ] },
      { title: "From my work · From an invoice to a draft in Odoo", flow: ["Invoice", "Extracted fields", "Review beside the document", "Draft bill in Odoo"], paragraphs: [
        "I am designing Doc Intake for one clear job: a supplier invoice in English becomes a draft in Odoo. A person sees the extracted data beside the document, corrects it and accepts or rejects it. Nothing moves on without that step.",
        "The tool can only create a draft, and only for a supplier that already exists. It does not post, pay or delete. Accuracy is measured per field, on made-up invoices whose correct values are known in advance. The design is finished and the first part is being built.",
      ], solutions: [
        { title: "Doc Intake", href: "/projects/doc-intake", detail: "The project page and its current phase." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Related · How my projects work together" } },
    ],
    sourceLabels: ["n8n — integrations and data processing", "n8n — extracting structured data from text", "n8n — scheduling a workflow", "n8n — reading CSV and XLSX files", "n8n — calling existing APIs", "n8n — code inside a workflow", "Make — scheduling automation", "Microsoft — approvals in Power Automate"],
  },
  "github-pr-analiza": {
    category: "AI and automation",
    title: "How do we analyze GitHub changes for AI training?",
    description: "How a merged pull request becomes an AI task on the Helix platform, and why most candidates should be dropped as early as possible.",
    sections: [
      { title: "From a fixed bug to an AI task", flow: ["Merged pull request", "Candidate review", "Task with fair tests"], paragraphs: [
        "On micro1's Helix platform I write software engineering tasks for training and evaluating AI models. A task starts from a real change on GitHub. The model gets the code before the fix and a description of the bug, and tests tell a correct solution from a wrong one.",
        "Most changes make poor candidates. The fix is too easy, it cannot be tested fairly, or someone is already working on it. It pays to find that out before spending hours and model credits. That is why I built Scout, a local tool that shows the reason behind every verdict.",
      ] },
      { title: "The questions we answer first", paragraphs: [
        "Scout checks nine rules. They fall into four groups.",
      ], solutions: [
        { title: "Is it a real bug?", detail: "The change should fix a bug with one clear symptom. A matter of taste or a new feature has no single correct solution." },
        { title: "Does it take reasoning?", detail: "The fix covers at least two places in the code and the answer is not already in the documentation. An image or screen recording should really help solve it." },
        { title: "Can it be graded fairly?", detail: "The tests accept every correct solution, and the environment can be rebuilt in Docker." },
        { title: "Is it free?", detail: "We check that nobody else is working on the same change." },
      ] },
      { title: "Cheap checks first", pullRequestReview: true, paragraphs: [
        "Reading data from GitHub uses no credits. Docker and a cheaper model's attempt cost money, so they run only after a candidate passes the previous step. Paid jobs run one at a time against a daily budget.",
        "The main lesson is that a model's failure does not always mean the task is hard. If the test rejected a correct solution, the attempt proves nothing. We repair the test first and then repeat the check.",
      ] },
      { title: "What stays on the machine and what a person decides", paragraphs: [
        "Scout is a Python server with a SQLite database and one HTML page. It runs only on my machine and holds no Helix credentials. It reads the idea list from a browser tab where I am already signed in. I claim and submit tasks by hand.",
        "The same order suits code review or document processing in a company: free rules first, then the more expensive check, with a reason for every verdict and a person making the decision.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Related · What we check before release" } },
    ],
    sourceLabels: ["Scout — documentation and source code", "GitHub — about pull requests"],
  },
  "vpn-provera-prekida": {
    category: "Privacy and infrastructure",
    title: "Does your VPN still protect you when the connection drops?",
    description: "How we check that traffic from a computer and its virtual machines stops when the VPN tunnel fails, instead of carrying on around it.",
    sections: [
      { title: "“Connected” is not enough proof", paragraphs: [
        "The app says the VPN is on. That does not tell you what happens when its process crashes, while the computer is starting or when a laptop moves from cable to Wi-Fi. Those are the moments when some traffic can go straight out through the internet provider.",
        "A kill switch and lockdown mode are often confused. In Mullvad, for example, the kill switch works while the app is maintaining a connection. Lockdown decides what may pass when the VPN is off. If a computer should never reach the internet without the VPN, that mode has to be on too.",
      ] },
      { title: "Four layers that do not depend on each other", paragraphs: [
        "When a computer also runs virtual machines, their traffic passes through different rules from its own. That is why we put protection in several places, so a mistake in one layer does not open a way out.",
      ], solutions: [
        { title: "An exit tied to the tunnel", detail: "The virtual machines' network may forward traffic only to the VPN tunnel device. No tunnel means no exit." },
        { title: "A firewall that rejects by default", detail: "Forwarded traffic is rejected unless a rule explicitly lets it through." },
        { title: "No fallback route", detail: "The default route goes through the tunnel. We check that it does not return to the ordinary connection after a failure." },
        { title: "A machine with no path to the internet", detail: "A sensitive machine sits on an internal network and can reach the internet only through a gateway." },
      ] },
      { title: "First we break it on purpose", flow: ["Record traffic on the network card", "Interrupt the VPN", "Look for packets outside the tunnel"], paragraphs: [
        "We record on the physical network card, because inside the tunnel you only see what is already protected. We set aside the connection to the VPN server and review what remains. ARP and DHCP are part of how a local network works, so we expect those.",
        "While recording, we disconnect by hand, kill the VPN process, change servers, suspend the computer and switch networks. To check startup, we record from a second device. Every test has its expected result written down beforehand.",
      ] },
      { title: "What is easy to miss", paragraphs: [
        "The most dangerous case is an app that says it is working while the firewall rules never loaded. After a kernel or VPN app update, we check the rules themselves, not the icon.",
      ], solutions: [
        { title: "IPv6", detail: "Rules written only for IPv4 do not cover IPv6. We check the two separately." },
        { title: "Exceptions (split tunneling)", detail: "An excluded app goes around the VPN by design. That list should be short and known." },
        { title: "Android", detail: "Mullvad keeps a public list of leaks a VPN app cannot prevent by itself, such as the system's own connectivity check." },
      ] },
      { title: "How much a VPN in front of Tor helps", paragraphs: [
        "The internet provider then sees a VPN connection, and the VPN provider sees that you use Tor. You have moved your trust to another company. Whonix's documentation questions whether this order adds any protection at all.",
        "So we first ask who you are protecting the data from. Sometimes Tor is enough, sometimes a VPN, and sometimes the answer is a machine with no network. You end up with a list of tests and results that you can repeat after every major change.",
      ], relatedArticle: { slug: "digitalna-privatnost", label: "Related · Virtual machines, private communication and a Monero node" } },
    ],
    sourceLabels: ["Mullvad — kill switch, lockdown and firewall rules", "Mullvad — known leaks by system", "libvirt — tying a network to one exit device", "Whonix — combining a VPN and Tor"],
  },
  "prenos-podataka-bez-rupa": {
    category: "Privacy and infrastructure",
    title: "How do we move data without gaps or duplicates?",
    description: "How a long job continues after an interruption and how another system receives every change, using an online shop as the example.",
    sections: [
      { title: "The job stops halfway", paragraphs: [
        "Picture a shop that recalculates a report from several years of orders every night. An hour in, the server restarts. Does the job start again? Is half the report new and half old? Were some orders counted twice?",
        "I build jobs like this in Odoo modules that process accounting, purchasing and stock records. The shop example is made up, but the rules are the same.",
      ] },
      { title: "A job that can continue", flow: ["Take the next part", "Process and save", "Record how far you got"], paragraphs: [
        "We split a large job into smaller parts and, after each one, save the result and the position reached. After an interruption, the job continues from the last saved part.",
      ], solutions: [
        { title: "One worker per job", detail: "Before it starts, the job is locked in the database, for example with a PostgreSQL advisory lock, so two processes cannot run it at once." },
        { title: "Safe to repeat", detail: "The same part can be processed twice and the result stays the same. This is called idempotency." },
        { title: "Swapped in one step", detail: "The new result is prepared on the side and replaces the old one only when it is complete. A failed run does not leave an empty report." },
      ] },
      { title: "The other system asks only for changes", flow: ["Ask for changes since the last one", "Write them on your side", "Confirm receipt"], paragraphs: [
        "A data warehouse or another program does not have to copy the whole database every time. It remembers how far it got and asks only for what came later. I built a prototype of such an API: it sends changes in batches and moves forward only when the other side confirms receipt.",
        "If the confirmation never arrives, the same batch is sent again. A record can then arrive twice, but it is not skipped. That is why the receiver writes by record identifier, so a second arrival only confirms what is already there.",
      ] },
      { title: "A deleted record cannot report itself", paragraphs: [
        "When an order disappears from the database, a query for changed rows no longer sees it. The other system keeps showing it. So we record a deletion as an event of its own and keep it until every receiver has collected it.",
        "The first connection needs the same care: a starting snapshot of the data, then every change from that moment on, with no gap in between.",
      ] },
      { title: "What we try before release", paragraphs: [
        "We kill the process mid-run. We send the same batch twice. We hold back a confirmation. We delete a record while the transfer is running. Then we compare record counts and totals on both sides. If they match after all that, an ordinary day is easier to trust.",
        "Small volumes often do not need this. If a nightly copy takes a minute and nobody is waiting for fresh data, a simple copy is the better choice.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Related · What we check before release" } },
    ],
    sourceLabels: ["PostgreSQL — advisory locks and locking", "PostgreSQL — insert or update in one step", "Microservices.io — repeated messages and an idempotent receiver", "Debezium — changes, deletions and the starting snapshot from PostgreSQL"],
  },
  "kako-projekti-rade-zajedno": {
    category: "AI and automation",
    title: "From a PDF invoice to an Odoo entry: how my projects work together",
    description: "What portfolio-workspace is, the problem it solves and how much of it is finished, explained with one invoice.",
    sections: [
      { title: "What is this?", paragraphs: [
        "Portfolio-workspace is my public project where I build several AI tools for business, along with what they need to work reliably: a place to run, checks before release and a way to trace errors. Think of it as a small company: it has documents to enter, a business system to enter them into and people who approve changes.",
        "I build it to show the whole path and not only a demo. It is easy to make an assistant that answers correctly once. It is harder to know whether it will work tomorrow, who approved a change and what happens when it is wrong. The project's data is made up and contains no client data.",
      ] },
      { title: "Example: an invoice arrives as a PDF", flow: ["PDF invoice", "Extracted data", "A person checks", "Draft in Odoo", "Record of the approval"], paragraphs: [
        "A supplier sends an invoice. Doc Intake reads the supplier, date, line items and amounts and puts them in a review queue. A person sees what was read, corrects mistakes and accepts it.",
        "Only then does Odoo Copilot create a draft in Odoo, a business system for sales, purchasing and accounting. It refuses a request without that acceptance. Every write leaves a record that it was approved. AI reads the document and a person makes the decision.",
        "This is the agreed flow. Both tools are still being built, so for now it is described in the documentation and is not a public demo.",
      ] },
      { title: "The parts and what each one is for", paragraphs: [
        "Each part does one job and can change without rebuilding the others. What they exchange is written down in advance, as a contract between two parts.",
      ], solutions: [
        { title: "Doc Intake", href: "/projects/doc-intake", detail: "Turns PDFs and scans into data a person can check." },
        { title: "Odoo Copilot", href: "/projects/odoo-copilot", detail: "Answers questions from Odoo. It only reads by default and asks for approval before a change." },
        { title: "Incident Agent", href: "/projects/incident-agent", detail: "Meant to look for the cause of a failure in logs and measurements, with no right to change anything." },
        { title: "Platform", href: "/projects/platform", detail: "The shared base: releases, access to AI models, usage limits and monitoring." },
        { title: "Evals", href: "/projects/evals", detail: "Runs the same test cases before a release and records what passed and what did not." },
        { title: "Site", href: "/projects/site", detail: "Where the projects, their documentation and their results are open to everyone." },
      ] },
      { title: "How a change reaches users", flow: ["Code change", "Tests", "AI answers checked", "Release", "Monitoring"], paragraphs: [
        "An ordinary test checks whether a button works. An AI answer can sound convincing and still be wrong, so it has its own check: a set of questions with known expectations and a threshold it has to reach. If it falls short, the new version is not released.",
        "Results are kept even when they are bad. A failed run shows what to fix and helps stop the same mistake from returning.",
      ] },
      { title: "What is finished and what is not", paragraphs: [
        "As of December 22, 2026. Each project's page shows its current phase.",
      ], solutions: [
        { title: "Working", detail: "This site, most of the platform's first stage and the evals that checked ask-boris." },
        { title: "Being built", detail: "Odoo Copilot and Doc Intake." },
        { title: "Planned", detail: "Incident Agent. So far there is only a draft of the idea." },
        { title: "Retired", href: "/projects/ask-boris", detail: "ask-boris, the former assistant on this site. Its test results stay public." },
      ], relatedArticle: { slug: "ask-boris-eksperiment", label: "Why we retired ask-boris" } },
      { title: "What you can use in your own business", paragraphs: [
        "You do not need seven projects. One repetitive job is enough to start, such as entering invoices, with three rules: AI suggests, a person approves and every change leaves a trace.",
        "Then collect about twenty real examples and check the results before the tool gets access to live data. That small set later serves to check every new version.",
      ], relatedArticle: { slug: "n8n-ai-workflow", label: "Related · What can we automate?" } },
    ],
    sourceLabels: ["portfolio-workspace — the whole project on GitHub", "Architecture — diagrams and data flow", "Decisions — what was chosen and why", "Contracts — what the parts exchange"],
  },
  "ask-boris-eksperiment": {
    category: "AI and automation",
    title: "How far can free AI go? What we learned from ask-boris",
    description: "Why we retired an assistant built on free models, and why searching our own database suits us better.",
    sections: [
      { title: "What we wanted to find out", paragraphs: [
        "ask-boris was an experiment with one question: what can free AI models do without a single paid call? We built an assistant that answers questions about my work from public documents and cites its sources. This is RAG: the system first finds passages, then a model writes an answer from them.",
        "We used open models through free quotas on Cloudflare, with OpenRouter as a backup. The assistant reached a public version on this site, so we could also see how it behaved in real use.",
      ] },
      { title: "What went well", paragraphs: [
        "Small free models can write a useful answer when they are given the right passages. Of 55 test questions, the first run passed 29 and the last one 49. Better search and clearer rules helped the most.",
        "That jump needs care. We improved the assistant on the same questions and loosened some of the scoring rules along the way. We also had no automatic measure of whether a cited passage really supports the sentence. All of these changes are published beside the results.",
      ] },
      { title: "Why it did not fit our system", paragraphs: [
        "The problem was not one bad answer. Too much depended on a service we cannot influence.",
      ], solutions: [
        { title: "Capacity is not guaranteed", detail: "Of 52 runs, 4 stopped because the provider had no free capacity. A visitor at that moment would have had no answer." },
        { title: "The daily quota runs out", detail: "Another 3 runs stopped when that day's free quota was used up. This is also why a visitor was limited to 10 questions a day." },
        { title: "The question goes to another company", detail: "The model runs at a provider, so the text of the question goes there too. That is acceptable for a public portfolio and a poor starting point for a client describing their business." },
        { title: "The first answer is slow", detail: "The service went to sleep when nobody used it. In one measurement, the first question after a pause took about 17 seconds." },
        { title: "A model can be wrong even with a source", detail: "A citation shows where a passage came from. It does not prove that the model retold it correctly." },
      ] },
      { title: "What we are building instead", flow: ["Approved documents", "Database on our server", "Search", "Passage and a link to the exact line"], paragraphs: [
        "The studio's assistant searches its own SQLite database. Only documents we approved go into it, and the copy is refreshed every six hours. If GitHub does not respond, the last good version stays.",
        "For questions about projects it currently uses only the first part of RAG, the search. A model does not retell the text: the visitor gets the original passage and a link to the exact line in the exact version of the document. When it finds no answer, it says so. The studio's site is not public yet.",
      ] },
      { title: "Compared on the same job", paragraphs: [
        "The job is the same: a visitor asks how a project works and wants to check the answer.",
      ], solutions: [
        { title: "The answer", detail: "ask-boris writes new text with citations. The studio's assistant shows an existing passage." },
        { title: "The visitor's question", detail: "With ask-boris it goes to the model's provider. With the studio's assistant it is searched on our server and is not written to a database or the application's log." },
        { title: "Dependence", detail: "ask-boris needs a free model to be available for every answer. The studio's assistant answers from its local copy even when GitHub is down." },
        { title: "Where ask-boris is better", detail: "It is better at combining several documents and at understanding a question asked in other words. Word search often misses those." },
        { title: "What we do not know yet", detail: "We have not run the studio's assistant on the same 55 questions, so we do not claim it is more accurate. We chose it for predictability and control over the data." },
      ] },
      { title: "Where private data stays", paragraphs: [
        "The current database holds only public, approved documents. Private notes and client documents are not in it, so the assistant cannot show them even by mistake.",
        "The same principle works for a company's internal documents, but in a separate database with sign-in and permissions by role. If a model is needed to write answers there, it can run on the company's own equipment. The data then does not have to leave its network.",
      ], relatedArticle: { slug: "privatni-ai", label: "Related · Private AI on a computer or in a company" } },
      { title: "When we would choose what", paragraphs: [
        "The experiment saved us from a wrong decision and left us a set of questions and a checking tool we can use again.",
      ], solutions: [
        { title: "Free models", detail: "For learning, prototypes and public data, when an outage does not stop anyone's work." },
        { title: "Search over your own database", detail: "When seeing the exact source matters more than a nicely written answer." },
        { title: "A paid API", detail: "When you need good writing or reasoning and the data may go to a provider under agreed terms." },
        { title: "A local model", detail: "When it has to write answers and the data must stay with you. It takes equipment, maintenance and checks on your own examples." },
      ], relatedArticle: { slug: "ai-u-svakodnevnom-radu", label: "Related · When we choose an API, local AI or custom software" } },
    ],
    sourceLabels: ["ask-boris — all test results", "ask-boris — what was changed after reading results", "Cloudflare Workers AI — free daily quota and prices", "OpenRouter — limits of free models", "SQLite FTS5 — text search in a local database"],
  },
};

export const englishJournal: Article[] = journal.map((article) => {
  const translation = copy[article.slug];
  if (!translation) throw new Error(`Missing English blog translation: ${article.slug}`);
  const { sourceLabels, projectLabel, ...content } = translation;
  return {
    slug: article.slug,
    ...content,
    sources: article.sources?.map(({ url }, index) => ({ label: sourceLabels![index], url })),
    project: article.project && projectLabel ? { ...article.project, label: projectLabel } : undefined,
  };
});
