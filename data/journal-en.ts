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
    sourceLabels: ["Square Appointments: online booking", "Astro: pages", "Next.js: server API", "Odoo: field service worksheets", "Expo: camera", "Expo: local SQLite database", "MDN: progressive web apps"],
  },
  "erp-banka-distributeri-logistika": {
    category: "Business applications",
    title: "How does an ERP connect to the bank, distributors and logistics?",
    description: "A map of one SAP system and everything around it: what flows between them, over which channel, and where AI helps while a person approves.",
    sections: [
      { title: "What is actually connected?", systems: ["erpMap"], paragraphs: [
        "Take a wholesaler that runs its business in SAP S/4HANA. Orders come from distributors, goods travel with carriers, money moves through the bank, and supplier invoices arrive through SEF, Serbia's e-invoice system, or as PDFs. The ERP is in the middle, but most of the work happens at its edges.",
        "The diagram below is a map of that system. Every line is one integration: it has its own format, its own channel and its own way of failing.",
      ], solutions: [
        { title: "Distributors", detail: "send orders as EDI messages or through a portal. A translator turns them into sales orders in SAP." },
        { title: "Carriers", detail: "get the pickup order and send back the delivery status." },
        { title: "Bank", detail: "statements arrive as camt.053, and payment orders leave as pain.001." },
        { title: "Suppliers", detail: "invoices arrive through SEF or as PDFs. AI reads the fields, and a person approves the differences." },
        { title: "HR", detail: "payroll arrives in finance as a posting, without the personal data that is not needed there." },
      ] },
      { title: "Why an integration layer and not direct links?", paragraphs: [
        "An outside system never writes straight into the ERP's database. Everything goes through documented APIs, and in between sits a layer that translates formats, remembers every message and sends again when the other side does not answer.",
        "That way an SAP upgrade does not break the links. When the bank changes its format, one translator changes, not the whole system.",
      ], solutions: [
        { title: "Every message leaves a trace", detail: "you can see when it arrived, what it became in the ERP and who approved it." },
        { title: "Retries without duplicates", detail: "the same message sent twice makes one order, not two." },
        { title: "An error goes to a person", detail: "a message that fails the check waits in a queue with its reason, instead of disappearing." },
      ] },
      { title: "Where does AI help, and where does a person decide?", systems: ["erpInvoice"], paragraphs: [
        "AI is good at reading documents. Plain rules compare the invoice with the purchase order and the goods receipt, and a person decides about money. So AI proposes the fields, and a person confirms the differences and the payment.",
        "AI never calls SAP here. SAP's rules do not allow its APIs to be used with AI systems that choose and run sequences of calls on their own, except through the routes SAP provides for that. So an ordinary program sends the call, always in the same order, and only after a person has approved.",
        "The same shape holds for bank statements and for orders that arrive by email: a document comes in, AI proposes, a person approves, and a program writes the result through the ERP's API.",
      ], relatedArticle: { slug: "n8n-ai-workflow", label: "Related · What can we automate?" } },
      { title: "What is an example like this built on?", paragraphs: [
        "This shows an approach, not a client's project. SAP S/4HANA is licensed software, but its APIs are publicly documented, and the sandbox for them is free and for testing only. A working example is therefore built against a mock SAP service with the same APIs and made-up data.",
        "The same pattern holds for any ERP with a documented API. In my own work I apply it to Odoo: Doc Intake turns an incoming invoice into a draft in Odoo, and a person reviews it before anything goes further. The design is finished and the first part is being built.",
      ], solutions: [
        { title: "Doc Intake", href: "/projects/doc-intake", detail: "The project page and its current phase." },
      ] },
    ],
    sourceLabels: ["SAP: what SAP Business Accelerator Hub is", "SAP: trying out APIs in a sandbox", "SAP: API policy", "SAP: EDI and the IDoc interface in sales", "SAP Multi-Bank Connectivity: message types processed automatically", "ISO 20022: message definitions", "SAP: payroll posting from SuccessFactors Employee Central Payroll", "Sistem e-faktura: API specification"],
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
    sourceLabels: ["Open WebUI: answering from documents", "Anthropic: Claude Messages API", "OpenAI: structured model outputs"],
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
    sourceLabels: ["Ollama: embeddings and retrieval", "Open WebUI: connect a local model", "Open WebUI: offline operation", "Apple Mac mini: specifications", "Runpod: GPU availability after shutdown"],
  },
  "baza-znanja-u-beleskama": {
    category: "AI and automation",
    title: "How did we put the studio's knowledge into notes an AI can also read?",
    description: "Projects, experience, repositories and the studio in one place, in plain files on our own computer.",
    sections: [
      { title: "Where a small company's knowledge usually gets lost", paragraphs: [
        "The reason something was built a certain way stays in a chat thread. The state of a project is in the repository, the services are described on the website, and what the client said is in the head of whoever took the call. When an answer is needed, people look in five places.",
        "It was the same for us. So we put everything we know about our work into one folder of plain text files, connected by links. This article describes how it is arranged, what stays out of it and how an AI assistant uses it.",
      ] },
      { title: "What is in the notebook", systems: ["knowledgeNotes"], paragraphs: [
        "We use Obsidian, a program that keeps notes as Markdown files in a folder on disk. Any text editor can open those files, so the notes do not depend on one program.",
        "The folder has a few parts: projects, the topics and tools that connect them, the studio, client calls, and the short reference notes we need during a call. The diagram shows that arrangement: where knowledge comes in, how it is connected and what it is used for.",
      ] },
      { title: "One note per project, the same properties", notesFilter: true, paragraphs: [
        "Every project has a note with the same properties at the top: category, type, status, repository visibility and technologies. A larger project also gets a set of notes: what it looks like, its architecture and what we took away from it.",
        "Because the properties are the same, the notes can be viewed as a table: all active projects, all client work, or everything that uses the same database. The table is only a view of the files, so there is no separate database to maintain.",
      ] },
      { title: "Where every claim comes from", flow: ["Read the repository", "Summarise in a note", "List the sources", "A person reviews"], paragraphs: [
        "A note does not copy the repository. In a few sentences it says what the project does and what state it is in, and at the bottom it lists the files it was read from. When the repository changes, we know what to read again.",
        "The same goes for the rest. The work history in the notes was copied from the CV on this site, and the description of the studio from the text on the studio's website. A note is where things are found, and the source stays where it was.",
      ] },
      { title: "Topics and tools connect the projects", paragraphs: [
        "A project note links to the topics it touches and the tools it was built with. Topics and tools are notes too, and each lists the places where it appears.",
        "So a question such as “where have we worked with this database?” or “what did we learn about moving data?” has its answer on one page, with links to the projects. A script builds those lists from the existing links, so after a big change they need to be built again.",
      ] },
      { title: "A lesson has five fields", paragraphs: [
        "The most useful note in that set is the one on what we took away from the project. Every lesson in it has the same five fields.",
        "The last field says what may go on the blog. A lesson marked “yes” can become an article. From one marked “in general terms only” we take only the general point, without details about the client.",
      ], solutions: [
        { title: "What happened", detail: "the facts, without interpretation." },
        { title: "What we learned", detail: "one or two sentences that hold for the next project too." },
        { title: "Topic", detail: "a link to the topic, so the lesson is not tied to one project." },
        { title: "Source", detail: "the file or document that says so." },
        { title: "For public content", detail: "yes, in general terms only, or no." },
      ] },
      { title: "A draft until a person reads it", paragraphs: [
        "Most of the notes were written from the repositories by an AI assistant. So each of those notes is marked as a draft and says who wrote it, until we have read it.",
        "The mark changes how we use the notes. A draft is good for finding your way: it quickly says what is where. Before we repeat something from it to a client or publish it, we check it against the source the note names.",
        "Most of our notes are still drafts, and that is how we read them.",
      ] },
      { title: "What stays out of the notes", paragraphs: [
        "The rules are written in a file in the same folder, so they apply to us and to the assistant.",
        "The folder has no remote repository. Git keeps the history of changes on one computer, saving it automatically every hour. Syncthing copies the files between our own devices directly, without storing them in the cloud.",
      ], solutions: [
        { title: "Passwords and keys", detail: "never, in a note or in an example." },
        { title: "Client work", detail: "the note carries a warning and does not enter public content without our explicit approval." },
        { title: "People's names", detail: "notes about other companies name the company, not the people." },
        { title: "Call records", detail: "only the call tool writes them. The assistant reads them but does not change them." },
        { title: "Public repositories", detail: "nothing is written into them from the notes." },
      ] },
      { title: "How the AI uses the notes, and what it may not do", flow: ["Read the notes", "Propose a change", "A person confirms", "Write the change"], paragraphs: [
        "The assistant works on the same files as we do. It has no separate database or index: it reads the notes a task needs and the rules in the folder.",
        "For recurring jobs we have short commands. One prepares a client call on a single page, with the source note next to every claim. Another proposes an update to the client's note after a call and waits for approval. A third writes the weekly review, and a fourth proposes where an unsorted note should go.",
        "For calls we built a separate tool. It records what was said and answers questions from a small folder that holds the description of our services and reminders by topic. That folder holds only what is needed during a call, because all of it is sent with every question.",
      ], relatedArticle: { slug: "beleznik-za-google-meet", label: "Related · A note-taker for Google Meet on our own machine" } },
      { title: "Example · A company of ten starts with three folders", flow: ["Make three folders", "One template per folder", "Write down the rules", "Add AI later"], paragraphs: [
        "Take a repair shop with ten employees. Three folders are enough to start: jobs, clients and procedures. Each gets a template with a few properties, for example status, the person responsible and the date of the last change.",
        "There is one rule: a note says where a fact comes from. The quote stays in the invoicing program, and the note holds a link to it and what was agreed. Only once people actually open the notes does it make sense to add an AI assistant, with written rules on what it may read and what it must not change.",
      ] },
      { title: "Where the limits are", paragraphs: [
        "Notes go out of date. A summary of a repository is good until the next big change, and the lists by topic until the next new link. So a note carries the date of its last change and its sources, to show how far it can be trusted.",
        "AI speeds up the writing, not the checking. A draft nobody has read stays a draft, however tidy it looks.",
        "The notebook does not replace the systems the work is done in. Invoices, work orders and code stay where they are. The notes say what is where, why it was decided that way and what we learned from it.",
      ], relatedArticle: { slug: "privatni-ai", label: "Related · Private AI on a computer or in a company" } },
    ],
    sourceLabels: ["Obsidian: how notes are stored", "Obsidian: note properties", "Obsidian: tables built from notes", "Obsidian: links between notes", "Git: about version control", "Syncthing: frequently asked questions"],
  },
  "beleznik-za-google-meet": {
    category: "AI and automation",
    title: "How did we build a note-taker for Google Meet on an 8 GB graphics card?",
    description: "A bot joins the call, the transcript runs live and an answer comes at the press of a button. Audio is processed on our own machine, and only text goes to a cloud model.",
    sections: [
      { title: "What the note-taker does during a call", flow: ["Send the bot", "Let it into the call", "Follow the transcript", "Press a button"], paragraphs: [
        "We start the call in Google Meet as usual. We paste the link into the panel and send the bot, which asks to join as a visible participant named “Beležnik”, Serbian for note-taker. At the start we ask the other person: “This call is being transcribed for our notes, is that all right?”",
        "The transcript then runs in the panel, with each speaker's name and the time. When we need help, we press a button. An answer starts with what the client said, in up to three word-for-word quotes, each with its time. Anything that does not come from the transcript or from our notes is marked PROVERITI, Serbian for “to be checked”.",
        "Four buttons give fixed kinds of answer, and a fifth takes a question we type in ourselves.",
      ], solutions: [
        { title: "Questions", detail: "the next three questions for the client, most important first." },
        { title: "What to watch for", detail: "up to four things: risks, unclear points and contradictions in what the client said." },
        { title: "Sketch", detail: "a rough solution in at most six steps, marked as an assumption, with its assumptions listed." },
        { title: "Facts", detail: "up to three verifiable facts from the internet, each with its source. The only button that searches the web." },
      ] },
      { title: "Why a bot, and why on our own machine", systems: ["callNotetaker"], paragraphs: [
        "A bot in the call does not depend on the device we are calling from. In a test we took the call on a phone and kept the panel open on a laptop. If the bot stops, the call goes on, because Meet does not depend on our tool. We tested that too: we shut the bot down in the middle of a call, and the call continued.",
        "The bot is started by Vexa, an open-source tool running on the same machine. Speech is turned into text by Whisper, a speech recognition model, on that machine's graphics card. The diagram shows the path of one call: what runs on our machine and what runs outside it.",
      ] },
      { title: "What leaves the machine, and what does not", paragraphs: [
        "Two things leave the machine: the call itself, which goes to Google Meet like any other call, and the text we send to a cloud model when we press a button.",
        "So the text of the conversation does reach an outside service. If even that is not acceptable, the answers need a model that runs locally.",
      ], solutions: [
        { title: "Audio", detail: "processed on our own graphics card. It does not leave the machine." },
        { title: "Text", detail: "part of the transcript, our notes and the brief on the client go to a cloud model, and only when we press a button. After the call, if we choose, earlier calls with the same client are sent too." },
        { title: "Recording", detail: "stays on disk after the call and is deleted automatically after 30 days." },
        { title: "Transcript and answers", detail: "stay in the archive on disk until we delete them." },
        { title: "Panel", detail: "has no sign-in, so it can be opened only on that machine and from our private network." },
      ], relatedArticle: { slug: "privatni-ai", label: "Related · Private AI on a computer or in a company" } },
      { title: "What fits in 8 GB", paragraphs: [
        "The card is an RTX 4060 with 8 GB of memory. The desktop and open applications already use about 2.1 GB. The Whisper instance that runs during a call takes about 2 GB more, so about 4.1 GB is in use before anything else starts.",
        "After the call we process the whole recording once more, with a second copy of the same model. At full precision that copy did not fit: the run failed when the card ran out of memory. With the model stored in 8-bit form, it fits. The card then uses at most 6.6 GB, and about 1.6 GB stays free. A 451-second recording was processed in 7 seconds.",
        "Our estimate before building predicted that full precision would not fit, but we made the decision only after measuring. We did not measure how much accuracy the 8-bit form costs, because full precision could not be run under the same conditions.",
      ] },
      { title: "Why the transcript is made twice", flow: ["Live text", "End of the call", "Recording processed again", "Final transcript"], paragraphs: [
        "In the test call, half of the draft sentences arrived within 1.8 seconds of being spoken, and half of the finished sentences within 4.1 seconds. That is enough to follow a conversation.",
        "Live accuracy is middling. There were mistakes in the Serbian, and during a silence a sentence appeared that nobody had said: “Hvala što pratite kanal” (“Thanks for following the channel”). Drafts sometimes arrived in Cyrillic, in 11 of the 442 times we read the transcript, so we convert all text to the Latin alphabet.",
        "That is why the final transcript is made after the call, by processing the whole recording again. The invented sentence did not appear in it. We write the summary, the architecture proposal and the follow-up email from that transcript. If that second pass fails, the live transcript stays in the archive.",
      ] },
      { title: "Serbian with English terms", paragraphs: [
        "In our calls, English technical terms sit in the middle of Serbian sentences. We compared the general large-v3 model with a model fine-tuned for Serbian, on the same recording.",
        "The fine-tuned model gave cleaner Serbian in a few places, but it dropped filler words and parts of sentences. It spelt English terms as they sound, so “deploy-a”, the word deploy with a Serbian ending, became “diploja”. It split the text into segments of about 30 seconds.",
        "The general model keeps English terms in their original spelling and makes small mistakes in the Serbian. Its segments are about 9 seconds long, and a shorter segment means a more precise time next to a quote and a more reliable speaker name. We chose the general model. The decision was not made by a metric: we read both transcripts.",
      ] },
      { title: "How long an answer takes", paragraphs: [
        "The answers are written by Claude, a model made by Anthropic. The goal was for the first text to appear within 20 seconds. We measured three runs with a 1,530-word prompt. The median of the three: first text after 1.7 seconds, the whole answer after 5.2 seconds.",
        "The model answers only when we press a button, and writes one answer at a time, so it never speaks up on its own in the middle of a call. We also choose how much of the call it receives: the last five minutes or all of it.",
        "The rules are the same for every button: no invented facts about products, prices or deadlines, and a solution sketch is always marked as an assumption.",
      ] },
      { title: "What we fixed before the first client call", paragraphs: [
        "We went through everything that could break the transcript or an answer in the middle of a call. We found 17 problems. Each got a fix and a check, either in a test or on the running service. The Meet call itself depends on none of them.",
        "Three examples:",
      ], solutions: [
        { title: "A false end of the call", detail: "two empty replies from the service closed the call record while the bot was still in the call. The end now counts only once the service confirms it, or after ten empty replies in a row." },
        { title: "The bot leaving silently", detail: "the bot left on its own after 10 minutes of silence, with no message. The limit is now 20 minutes, and an exit we did not ask for leaves a message." },
        { title: "Transcription stops", detail: "the bot stays in the call but no text arrives. The panel checks for this every 30 seconds and shows a red message." },
      ] },
      { title: "Where the limits are", paragraphs: [
        "Only one call can run at a time, because there is only one card. While the recording is being processed again, we run nothing else on the card.",
        "On a free Google account a call with three or more participants lasts 60 minutes at most, and the bot counts as a participant. The panel warns us at the 50-minute mark. We have not yet tested the cut-off itself, or the new 20-minute silence limit.",
        "The numbers in this article come from one machine, from test calls and one recording. Only one person spoke in the tests. We checked that the other speaker's quotes carry their times on a test transcript with two speakers, but not yet in a real call.",
        "The tool is built for one user on their own machine. The code, the setup instructions and the test log are public.",
      ], relatedArticle: { slug: "baza-znanja-u-beleskama", label: "Related · How we put the studio's knowledge into notes" } },
    ],
    sourceLabels: ["The note-taker: code, setup instructions and test log", "Vexa: an open-source meeting bot", "faster-whisper: Whisper with the model stored in 8-bit form", "Whisper: a speech recognition model", "Google Meet: how long a call can last"],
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
    sourceLabels: ["Stripe: payment links", "NBS: IPS at online stores", "NBS: paying bills with an IPS QR code", "Stripe Checkout: order fulfillment", "Stripe: availability by country"],
  },
  "od-koda-do-produkcije": {
    category: "Infrastructure and DevOps",
    title: "How does a service reach production safely?",
    description: "The path from a code change to the user: monolith and microservices, checks, gradual release and rollback, with system diagrams.",
    sections: [
      { title: "What exactly do we deploy?", paragraphs: [
        "Take a portal for a computer repair shop: the customer follows the repair and the technician manages work orders. To the user it is one app, but we deploy several parts that behave differently.",
      ], solutions: [
        { title: "Frontend", detail: "the screens a user sees. These are often finished files on a network of servers near the user, so going back to the old version is quick." },
        { title: "Backend", detail: "rules, sign-in and the API. It runs as a process or container and has to get its keys from the environment, never from code." },
        { title: "Database", detail: "customer data. We can return code to an old version, but not a deleted column without a backup." },
        { title: "Background jobs", detail: "emails, reports and imports. If a release interrupts a job, it has to continue without sending anything twice." },
      ] },
      { title: "One path for every change", flow: ["Change and code review", "Tests and security checks", "One package", "Trial in a production-like environment", "Gradual release", "Check after release"], paragraphs: [
        "Nobody copies files to a server by hand. Every change takes the same path, so we know who changed what, what was checked and which version is running.",
        "We build the package once, and that same package goes to the trial environment and to production. If we built it again for production, we would release something we had not tested.",
      ] },
      { title: "Monoliths and microservices are deployed differently", systems: ["monolith", "microservices"], paragraphs: [
        "A monolith is one application and one release. Microservices are several small applications released separately. For most smaller companies we start with a monolith, because one thing is easier to release and monitor.",
        "The diagrams below show the same computer repair portal built both ways.",
      ], solutions: [
        { title: "Releasing a monolith", detail: "one package and one order of steps. A fault in reports can bring down work orders too, so we run at least two copies and replace them one at a time." },
        { title: "Releasing microservices", detail: "each service has its own package and pace. The old and new versions therefore have to understand each other for a while, and contract tests between services check that." },
        { title: "What microservices also need", detail: "tracing a request through every service, a time limit for each call and clear behaviour when another service does not answer." },
        { title: "When we split", detail: "when one part has a much higher load, its own team or stricter security needs." },
      ], relatedArticle: { slug: "monolit-ili-mikroservisi", label: "Simulation · What happens when part of the system fails" } },
      { title: "How do we change a database while people work?", paragraphs: [
        "We split a database change into small steps. First we add the new column, then release code that writes to both the old and the new one, copy the existing data and check it. We delete the old column only when nothing reads it any more.",
        "That way we can return to the previous version of the app at any moment. Before a larger change we make a backup and try restoring it.",
      ] },
      { title: "How do we release without a big risk?", systems: ["canary"], paragraphs: [
        "A small share of traffic gets the new version first. We compare errors and speed with the old version and then raise the share. If the numbers get worse, traffic goes back to the old version.",
        "For a small site this can be simpler: two versions side by side, and a switch once the new one passes its check.",
      ], solutions: [
        { title: "The limit is agreed in advance", detail: "for example: we go back if the share of errors doubles in the first ten minutes." },
        { title: "The rollback is rehearsed", detail: "we try the command before the release, not for the first time during an outage." },
        { title: "A new feature can be turned off", detail: "a switch in the settings disables it without another release." },
      ] },
      { title: "When is it ready for production?", paragraphs: [
        "No system is one hundred percent safe. So before a release we ask for evidence on each point, not a feeling that it will be fine.",
      ], solutions: [
        { title: "It does the job", detail: "the people who will use it have completed their real tasks." },
        { title: "It handles the load", detail: "we tried more users than we expect and left it running for several days." },
        { title: "It is closed", detail: "permissions, keys and known vulnerabilities in libraries have been checked." },
        { title: "It can go back", detail: "we tried the previous version and restored the database from a backup." },
        { title: "Someone knows when it stops", detail: "the alert reaches a person who knows what to do." },
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Related · What we check before going live" } },
      { title: "Example · How this site is released", paragraphs: [
        "This portfolio takes the same path. A change first passes the tests, then the site is built from real data and checked in a browser. Only then does a separate step upload the finished files.",
        "Only that step has the key for releases, and it does not run the site's code. If a library were malicious, it would not find the production key in the steps where it runs.",
      ] },
    ],
    sourceLabels: ["Google SRE: canary releases", "Martin Fowler: parallel change", "Kubernetes: rolling updates", "GitHub: secure use of Actions"],
  },
  "nadzor-i-oporavak-servisa": {
    category: "Infrastructure and DevOps",
    title: "How do we know a service works well under load?",
    description: "How many people a system can serve, where it fails first and what the user sees past the limit, with the faults that appear only once a system has run for days.",
    sections: [
      { title: "What does “under load” mean?", paragraphs: [
        "A service that works for ten people does not have to work for a thousand. Load comes in three forms: many people at the same moment, a lot of data in the database, and long running without a break. Each one reveals a different fault.",
        "Before a test we agree three numbers: how many people we expect in the busiest hour, how long a request may take and how many requests may fail. Without that agreement a test can neither pass nor fail.",
      ] },
      { title: "What do we measure?", systems: ["observability"], paragraphs: [
        "We start with four things a user feels: how long they wait, how many requests there are, how many fail and how close the system is to its limit.",
        "We don't look at waiting time as an average. If 95 of 100 requests arrive in half a second and five wait eight seconds, the average looks good, and five people leave. So we track how long the slowest five per cent of requests wait.",
        "To that we add a number that matters to the business. If a shop usually gets an order every ten minutes and none for two hours, something is wrong even when every server looks healthy.",
      ], solutions: [
        { title: "Metrics", detail: "numbers over time. They say that something is wrong and since when." },
        { title: "Logs", detail: "records of events. They say what happened in one request." },
        { title: "Traces", detail: "a request's path through the frontend, backend, database and outside services. They say where it waited." },
      ] },
      { title: "Which tests do we run?", paragraphs: [
        "Each test answers one question. We start with the shortest.",
        "We run the test in an environment that resembles production, with the amount of data the system holds in real use. A query that is fast over a thousand rows can be slow over a million.",
      ], solutions: [
        { title: "A short test", detail: "a few users for a couple of minutes. It shows that the test script and the system work before we spend hours." },
        { title: "An ordinary day", detail: "the expected number of users, rising and falling gradually. It shows whether the system meets the agreed numbers." },
        { title: "Past the limit", detail: "more users than we expect, until something fails. It shows where the limit is and what breaks first." },
        { title: "A sudden spike", detail: "traffic multiplies within a minute, as after an announcement or a campaign. It shows whether the system adapts in time." },
        { title: "A long run", detail: "an ordinary day, but for hours or days. It catches what runs out slowly." },
      ] },
      { title: "What breaks only after a few days?", paragraphs: [
        "An app that works on release day can stop later without a single code change. Usually something is slowly running out or expiring. That is why a long run takes days, not minutes.",
      ], solutions: [
        { title: "The disk fills up", detail: "logs and temporary files grow. We limit their size and age and send an alert before space runs out." },
        { title: "Memory grows", detail: "a process does not release it. This shows in a trial of several days, not in a five-minute test." },
        { title: "Database connections run out", detail: "requests open them and don't give them back. We track how many are in use and how long requests wait." },
        { title: "A certificate or access expires", detail: "renewal is automatic, and an alert arrives weeks earlier." },
        { title: "The job queue grows", detail: "new jobs arrive faster than they are processed. We track the age of the oldest job." },
      ] },
      { title: "Where does the system fail first?", paragraphs: [
        "The limit is rarely where we expect it. When waiting time grows, we follow one slow request through the whole system and see where it stood still.",
        "After a fix we repeat the same test. One change, one measurement.",
      ], solutions: [
        { title: "Database connections", detail: "a database accepts a limited number of connections. When the application holds them all, new requests wait even though the processor is idle." },
        { title: "A slow query", detail: "an index is missing or the query reads the whole table. With little data this does not show." },
        { title: "An outside service", detail: "payments, email or an AI model have limits of their own. Our system waits for them." },
        { title: "A shared part", detail: "adding copies of a service helps until the database or a shared queue becomes the bottleneck." },
        { title: "The job queue", detail: "jobs arrive faster than they are processed, so confirmations and reports are late." },
      ] },
      { title: "What does the user see past the limit?", paragraphs: [
        "A system past its limit must not stop for everyone. We agree in advance what it does when there are more requests than it can handle.",
      ], solutions: [
        { title: "Refuse early", detail: "the excess requests get a clear message at once, instead of everyone waiting and everyone failing." },
        { title: "A time limit", detail: "every call to the database and to an outside service has a time limit. A request that waits too long frees its place." },
        { title: "Less, but working", detail: "secondary features, such as recommendations and reports, are switched off so that buying stays available." },
        { title: "Into the queue", detail: "work that can wait goes into a queue and is processed when the rush is over." },
      ] },
      { title: "How does a system recover on its own?", flow: ["A check fails", "The copy gets no traffic", "Restart", "The check passes", "Traffic returns"], paragraphs: [
        "Automatic recovery handles known, short faults. The service checks itself, and its environment reacts to the answer.",
      ], solutions: [
        { title: "Is it alive?", detail: "if a process hangs and fails several checks, it is restarted." },
        { title: "Is it ready?", detail: "if it has lost the database, it gets no new requests until the connection returns, but it is not shut down." },
        { title: "Retry", detail: "with longer and longer pauses and a limited number, so we don't finish off a service that is recovering." },
        { title: "Circuit breaker", detail: "when an outside service keeps failing, we stop calling it for a while and show the user what still works." },
        { title: "Resuming a job", detail: "a queued job is repeated with the same key, so an email or payment is not processed twice." },
      ] },
      { title: "What makes a log useful?", paragraphs: [
        "Every request gets a number that appears in all parts of the system. When a customer reports an error, that number finds the whole path, so we don't have to guess by the time.",
        "We don't log passwords, keys, card details or whole messages. Logs are kept away from the server, with a set retention period, so they stay available if the server fails or someone takes it over.",
      ] },
      { title: "Where does automation have to stop?", paragraphs: [
        "A restart can also hide a fault. If a service comes back ten times in an hour, users still feel it and the cause remains. So we count restarts and call a person after an agreed limit.",
        "We don't restore a database from a backup automatically, because that could erase correct new data. A person makes that decision, using instructions written before the fault.",
      ] },
      { title: "When does the phone ring?", paragraphs: [
        "We send an alert when a user has a problem or soon will, and when someone can do something about it. The rest waits for the morning review. If the phone rings for every small thing, people stop looking at it.",
        "At least one check comes from outside, from another network. When a whole server is down, it cannot report that itself.",
      ] },
      { title: "Example · A shop before a campaign", flow: ["Agree the numbers", "Run the test", "Find the bottleneck", "Fix and repeat"], paragraphs: [
        "The numbers in this example are made up. On an ordinary day the shop has 40 visitors at the same time. For a campaign it expects 400. The agreement: 95 per cent of pages open in under a second, and fewer than one request in a hundred fails.",
        "The ordinary-day test passes. In the test past the limit, at 250 visitors, waiting time jumps to six seconds. The trace of a slow request shows that the catalogue page holds a database connection while it waits for an outside price service.",
        "After the fix, prices are remembered for a short time and the call to that service has a time limit. The same test now passes up to 450 visitors. A two-day long run shows that the memory of one process grows slowly, so we fix that as well before the campaign.",
      ] },
      { title: "From my work · Work over millions of records", paragraphs: [
        "On FairMaterials, I reduced dashboard load time from 2.8 to 0.55 seconds by moving some work from opening the dashboard to refreshing its data. The two modules I work on process 12–15 million accounting, purchasing and inventory records. Recalculations can resume after an interruption and are safe to repeat, so a failed run never leaves a reporting period empty.",
        "With that much data, the load is not visitors but work that runs for a long time. What matters then is how long the whole run takes, not a single request.",
      ] },
      { title: "The checks we repeat", systems: ["backup"], paragraphs: [
        "We repeat the load test after every larger change, with the same script, and compare it with the previous result.",
        "Once a month we restore the database from a backup to a separate place and measure how long it takes. From time to time we deliberately stop one copy of a service and see whether a user would notice.",
        "After every serious fault we write down what happened and add a test or an alert that would catch it earlier next time.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Related · Simulation of a slow database and recovery" } },
    ],
    sourceLabels: ["Google SRE: the four golden signals", "k6: types of load test", "Google SRE: handling overload", "PostgreSQL: connection limits", "Kubernetes: health probes", "OpenTelemetry: metrics, logs and traces", "OWASP: what to log", "PostgreSQL: backup and restore"],
  },
  "kako-prepoznati-napad": {
    category: "Infrastructure and DevOps",
    title: "How do we detect and stop an attack?",
    description: "DDoS, password guessing, API abuse and a stolen key: how they show, what reacts automatically and where detection models help.",
    sections: [
      { title: "First we reduce what can be attacked", paragraphs: [
        "What is not public is easiest to defend. Only the site and the API are on the internet; the database, administration and monitoring stay in a private network.",
        "Each service gets only the permissions it needs. If someone takes over the email service, that must not give them the customer database.",
      ] },
      { title: "DDoS: when traffic floods a service", systems: ["defense"], paragraphs: [
        "In a DDoS attack many computers send requests at once so that real users cannot get in. A large attack fills the connection before it reaches your app, so code alone cannot stop it.",
      ], solutions: [
        { title: "Protection in front of the server", detail: "traffic first passes through a network that filters attacks. Cloudflare includes this on all plans, the free one too." },
        { title: "A hidden server address", detail: "the server accepts traffic only from that network. Otherwise an attacker can go around it." },
        { title: "Rate limits", detail: "per user, key and address. Search and reports have stricter limits, because one request costs much more." },
        { title: "Cache and a lighter mode", detail: "public pages come from a cache, and we turn off expensive features for a while so that ordering stays available." },
        { title: "A cost limit", detail: "automatic scaling has a maximum, so an attack does not become a bill." },
      ] },
      { title: "Attacks that look like ordinary traffic", paragraphs: [
        "These don't bring the site down, so without good logs they are easy to miss.",
      ], solutions: [
        { title: "Password guessing", detail: "many failed sign-ins from different addresses on several accounts. Two-step sign-in, slowing down and checking leaked passwords help." },
        { title: "Someone else's data", detail: "one account opens orders 1001, 1002, 1003 in turn. The server has to check on every request who owns the data." },
        { title: "Injected commands", detail: "strange text in fields and a sudden rise in database errors. Queries with parameters are the main defence, and a filter in front is an addition." },
        { title: "A stolen key", detail: "a known key works from a new place or at an unusual time. So keys have few permissions and an expiry date, and can be revoked at once." },
        { title: "A malicious library", detail: "code we did not write sends data out. We lock versions, check them and limit where a service may connect." },
      ] },
      { title: "Rules or a detection model?", systems: ["detection"], flow: ["Logs and metrics", "Rules for known attacks", "A model for deviations", "Risk score", "Block or human review"], paragraphs: [
        "We start with rules, because they are easy to explain and check. For example: 20 failed sign-ins on one account in five minutes slow down sign-in and send an alert.",
        "A model makes sense once we know what an ordinary day looks like and have enough data. It can then notice a deviation we did not predict, such as an account that normally downloads ten documents a day and today two thousand. Unusual does not always mean an attack: it may be the end of the month in accounting.",
        "So a model first runs in the shadow. We record what it would report, compare that with real events, and measure how many attacks it misses and how often it raises a false alarm. A trap is often simpler: a fake key that nobody uses, so every attempt is suspicious.",
      ] },
      { title: "What may the system do on its own?", paragraphs: [
        "We automate what is easy to undo and costs little if we are wrong. A person who can see the reason for the alert makes the harder decisions.",
      ], solutions: [
        { title: "Automatic", detail: "slowing down, an extra check at sign-in, a temporary block of an address and signing out a suspicious session." },
        { title: "With approval", detail: "closing a customer's account, blocking a whole country or shutting down a service." },
        { title: "Always recorded", detail: "what triggered the reaction, how long it lasts and how to undo it." },
      ] },
      { title: "What do we do when an attack succeeds?", flow: ["Isolate the affected part", "Save the logs", "Replace the keys", "Restore from a checked backup", "Inform those who need to know", "Close the cause"], paragraphs: [
        "We write the plan before an attack, with names and phone numbers. First we stop the damage, and we save the evidence before cleaning up.",
        "If personal data is affected, we involve a lawyer at once. The GDPR generally gives at most 72 hours from becoming aware to notify the authority, unless a risk to people is unlikely.",
      ] },
      { title: "How do we test the defence?", paragraphs: [
        "At an agreed time and in a trial environment, we repeat known attacks: password guessing, someone else's order, too many requests. We check whether the block worked and whether the alert reached the right person.",
        "Attacks change, so this does not give complete safety. The aim is to make an attack harder, see it earlier and keep the damage small.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Related · What we check before going live" } },
    ],
    sourceLabels: ["Cloudflare: DDoS protection", "OWASP: preventing credential stuffing", "OWASP API Security: access to other users' data", "OWASP Top 10: logging and alerting", "GDPR, Article 33: notifying a data breach"],
  },
  "digitalna-privatnost": {
    category: "Privacy",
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
    sourceLabels: ["GrapheneOS: device support and security", "SimpleX: user guide", "XMPP Standards Foundation: OMEMO", "Whonix: Gateway and Workstation", "Tor Project: using Tor with a VPN", "Monero: offline signing and view-only wallets", "Monero: remote nodes", "Tor Project: traffic visibility with Tor and HTTPS", "Mullvad: example of what happens when a VPN disconnects", "Monero: what a full node does", "Monero: what a view-only wallet can see", "SimpleX: private message routing", "SimpleX: migrating data to a new device", "XMPP Standards Foundation: Message Archive Management (MAM)", "GrapheneOS: isolated user profiles", "GrapheneOS: access to files and contacts", "Whonix: risks of combining Tor and tunnels", "cloud-init: configuring a Linux machine on first boot", "Microsoft: PowerShell scripting", "Monero: pruning a node"],
  },
  "monolit-ili-mikroservisi": {
    category: "Infrastructure and DevOps",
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
    category: "Infrastructure and DevOps",
    title: "What do we check before going live?",
    description: "What we test, which security checks we run and how we prepare the release and maintenance, with simulations of a slow database and a failing outside service.",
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
        "For the former assistant on this site I built a shared evaluation tool. From December 7 to 18, 2026 it recorded 52 runs: 31 passed, 11 failed and 10 did not finish. All of them are published, including the bad ones.",
        "A pass does not mean every answer was right. In the run of December 18, 49 of 55 cases passed and the thresholds were met. We used the same questions while improving it and loosened some rules along the way, so it could do worse on new ones. That is why we publish the individual cases and a list of those changes beside the score.",
        "An unfinished run does not count as a pass. If the model does not respond or the daily limit runs out, we do not know how good the new version is.",
      ], solutions: [
        { title: "The assistant's results", href: "/projects/ask-boris/evals", detail: "Every run and its individual cases." },
        { title: "Why we retired it", href: "/blog/besplatan-ai-pretplata-ili-api", detail: "What the trial with free models showed." },
        { title: "Evals", href: "/projects/evals", detail: "How the shared tool works." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Related · How my projects work together" } },
    ],
    sourceLabels: ["OWASP ASVS", "PostgreSQL: reading an execution plan"],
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
    description: "What the price of a website, an app and AI depends on when you order them in Serbia, why quotes differ and what you pay for after launch.",
    sections: [
      { title: "What does the price of a website depend on?", paragraphs: [
        "Kibnet publishes no amounts: every price is on request and is confirmed in a written quote before work starts. For a website, it depends on the number of pages and languages, who prepares the text and photos, and whether the site has to do something, such as take bookings. These are the usual shapes of the job.",
      ], solutions: [
        { title: "One-page site", detail: "a design made for you, a contact form, a phone layout and your own domain." },
        { title: "Business site", detail: "up to 10 pages in two languages, content you edit yourself, a blog or booking." },
        { title: "Shop or custom features", detail: "products, payments and delivery, or code for what a standard site cannot do." },
      ] },
      { title: "What does the price of an app depend on?", paragraphs: [
        "Most of the cost is in what you don't see at first: who may see what, what happens when a payment fails, and how the app connects to the programs you already use. So we start with one process and add the rest once the first version is in use.",
      ], solutions: [
        { title: "Internal tool", detail: "sign-in, a database and 3–5 screens for one process, such as work orders." },
        { title: "App installed from the browser", detail: "accounts, a calendar and bookings, with no app stores." },
        { title: "Client portal", detail: "customer accounts, status tracking, files and messages." },
        { title: "iPhone and Android app", detail: "a first version with accounts, bookings and notifications. Payments and administration add to the scope." },
        { title: "Larger system", detail: "several user roles, connections to existing systems and reports." },
      ] },
      { title: "What does the price of AI and automation depend on?", paragraphs: [
        "If one rule can describe the job, ordinary automation is enough and you don't need AI. AI makes sense when someone has to read text, such as an email or an invoice. The price then also covers tests on your own examples and a step where a person approves the result.",
      ], solutions: [
        { title: "Simple automation", detail: "two connected tools, such as a form that fills a spreadsheet and sends an email." },
        { title: "Website chat assistant", detail: "answers from your FAQ and price list and hands the conversation to a person." },
        { title: "Workflow with an AI step", detail: "AI reads, sorts or drafts, and a person approves." },
        { title: "Assistant connected to your systems", detail: "books, checks orders or writes to your CRM, in chat or on the phone." },
        { title: "Connected workflows", detail: "one process across several systems, with monitoring." },
        { title: "Private AI and document processing", detail: "depends on the documents, the equipment and where the data may be kept." },
      ] },
      { title: "Why do quotes differ so much?", paragraphs: [
        "Published prices in Serbia vary widely. In one review of eight public packages from four local agencies, from March 2026, the dearest package costs many times the cheapest. The average range the business portal Biznis.rs gave for mobile apps in early 2023 is wide as well.",
        "A cheap package is often a ready-made theme filled with your details. If people only need to find you and call, that can be a good choice. Our quote is higher than such a package because we design and code for your business and test the result before launch.",
        "For companies in the EU the comparison is different: the usual reference there is an hourly rate, such as the ones in freelancermap's 2026 survey of IT freelancers in Germany, Austria and Switzerland. When you compare quotes, ask for the same scope in each: pages or screens, languages, integrations, testing and who maintains the result.",
      ] },
      { title: "What do you pay for after launch?", paragraphs: [
        "The build price is not the whole budget. Before work starts, ask for a list of monthly and yearly costs, and check that the domain and accounts are in your name.",
      ], solutions: [
        { title: "Domain and hosting", detail: "paid yearly or monthly, even when nothing on the site changes." },
        { title: "Payment fees", detail: "the bank or payment provider takes a part of every card payment." },
        { title: "AI usage", detail: "with an API it grows with the number of messages and documents. Set a monthly limit in advance." },
        { title: "App stores", detail: "Apple charges a yearly developer membership, Google a one-time registration." },
        { title: "Maintenance", detail: "fixes, security updates and small changes. Agreed separately." },
      ] },
      { title: "What goes into an estimate", budgetComparison: true, paragraphs: [
        "First we write down what the first version includes and how we will check that it works. Data cleanup, licences and support are listed separately, so you can see what can wait. The example below shows what happens when a new feature is added midway.",
        "If you don't know what you need yet, the first call of up to an hour is free. After it you get the scope and price in a written quote.",
      ] },
    ],
    sourceLabels: ["Website prices in Serbia, March 2026", "Biznis.rs: mobile app prices in Serbia, 2023 (in Serbian)", "freelancermap: IT freelance rates, 2026", "Apple: developer membership", "Google Play: developer registration"],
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
    sourceLabels: ["n8n: integrations and data processing", "n8n: extracting structured data from text", "n8n: scheduling a workflow", "n8n: reading CSV and XLSX files", "n8n: calling existing APIs", "n8n: code inside a workflow", "Make: scheduling automation", "Microsoft: approvals in Power Automate"],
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
    sourceLabels: ["Scout: documentation and source code", "GitHub: about pull requests"],
  },
  "vpn-provera-prekida": {
    category: "Privacy",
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
    sourceLabels: ["Mullvad: kill switch, lockdown and firewall rules", "Mullvad: known leaks by system", "libvirt: tying a network to one exit device", "Whonix: combining a VPN and Tor"],
  },
  "prenos-podataka-bez-rupa": {
    category: "Infrastructure and DevOps",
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
    sourceLabels: ["PostgreSQL: advisory locks and locking", "PostgreSQL: insert or update in one step", "Microservices.io: repeated messages and an idempotent receiver", "Debezium: changes, deletions and the starting snapshot from PostgreSQL"],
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
        { title: "Working", detail: "This site, most of the platform's first stage and the evals that checked the former assistant." },
        { title: "Being built", detail: "Odoo Copilot and Doc Intake." },
        { title: "Planned", detail: "Incident Agent. So far there is only a draft of the idea." },
        { title: "Retired", href: "/projects/ask-boris", detail: "The former assistant on this site. Its test results stay public." },
      ], relatedArticle: { slug: "besplatan-ai-pretplata-ili-api", label: "How far can free AI go?" } },
      { title: "What you can use in your own business", paragraphs: [
        "You do not need seven projects. One repetitive job is enough to start, such as entering invoices, with three rules: AI suggests, a person approves and every change leaves a trace.",
        "Then collect about twenty real examples and check the results before the tool gets access to live data. That small set later serves to check every new version.",
      ], relatedArticle: { slug: "n8n-ai-workflow", label: "Related · What can we automate?" } },
    ],
    sourceLabels: ["portfolio-workspace: the whole project on GitHub", "Architecture: diagrams and data flow", "Decisions: what was chosen and why", "Contracts: what the parts exchange"],
  },
  "besplatan-ai-pretplata-ili-api": {
    category: "AI and automation",
    title: "How far can free AI go?",
    description: "What you can do without paying, when a subscription is worth it, why an app needs an API and how AI is built into one.",
    sections: [
      { title: "Three ways to use AI", paragraphs: [
        "You can use the same model in three ways. They differ in who uses it, who pays and what happens when you reach the limit.",
      ], solutions: [
        { title: "A free account", detail: "open ChatGPT, Claude or Gemini and type. When you reach the limit, you wait." },
        { title: "A subscription", detail: "the same chat with higher limits and more features, for a person who uses it every day." },
        { title: "An API", detail: "your program sends a request to the model and gets an answer. You pay by the amount of text. This is how AI gets into an app." },
      ] },
      { title: "What can you do for free?", paragraphs: [
        "For learning and occasional tasks a free account is often enough: a draft email, an explanation of a contract you found online, a translation, ideas or help with a spreadsheet formula.",
        "Code can use free models too, while you build a first trial. Cloudflare gives a daily amount of processing for open models, and OpenRouter gives 50 requests a day to free models, or 1,000 once you have bought at least 10 dollars of credit. Limits change, so check them before you rely on them.",
      ], solutions: [
        { title: "The limit runs out mid-task", detail: "then you wait, and in an app your user waits." },
        { title: "Data", detail: "text from a personal account may be used to train models. In ChatGPT you can turn this off in settings. Don't enter confidential documents until you have checked the terms." },
        { title: "Nobody guarantees it will work", detail: "a free model can be busy, changed or withdrawn." },
      ] },
      { title: "When is a subscription worth it?", paragraphs: [
        "When you use AI almost every day and the limit interrupts you. ChatGPT Plus and Claude Pro cost about 20 dollars a month per person. If they save you an hour or two of work a month, they have paid for themselves.",
        "Before you buy, spend a week noting what you did with the free account and where you got stuck. For a team, take a business plan, because the company then manages accounts and data rules.",
      ] },
      { title: "Why does an app need an API?", paragraphs: [
        "A subscription is for a person typing in a window. An app works while you sleep and for many people at once, so it needs an API with its own account and billing. A ChatGPT or Claude subscription generally does not cover that cost. Some plans include API credits, but those are kept separately too.",
        "For users in the European Economic Area, Switzerland and the United Kingdom, Google explicitly requires the paid version of the Gemini API. So check the terms before you put a free quota in front of customers in the EU.",
      ], solutions: [
        { title: "Cost", detail: "it grows with the length of the question, the attached documents and the answer. Measure it on about twenty real examples, then multiply by the number you expect each month." },
        { title: "Limit", detail: "set a monthly limit and a limit per user before launch." },
        { title: "Choice of model", detail: "a smaller, cheaper model is often enough for sorting and extracting data. Take a larger one when a test on your own examples justifies it." },
      ] },
      { title: "How is AI built into an app?", flow: ["A report arrives", "The server sends the text needed", "The model returns fields", "Code checks them", "A person confirms"], paragraphs: [
        "Take a repair shop that receives fault reports by email. The app should recognise the device and the fault and prepare a work order.",
        "The request always goes through a server, because anyone could take an API key out of the browser. The server sends only what the model needs and asks for an answer in an agreed shape, for example: device, fault, phone number. Ordinary code then checks that the fields are filled in, and an employee confirms the order.",
        "Before launch we collect real examples with known answers and run them after every change. The app also has to work when the model does not answer: the report then stays in a queue for manual entry.",
      ] },
      { title: "What we learned from our own trial", paragraphs: [
        "We built an assistant for questions about my projects without a single paid call. Open models ran on Cloudflare, through its AI Gateway, with OpenRouter as a backup. The assistant was public on this site, and then we retired it.",
        "Of 55 test questions, the first run passed 29 and the last one 49. Read that jump with care: we improved it on the same questions and loosened some scoring rules along the way.",
        "Of 52 runs in total, 4 stopped because the provider had no capacity and 3 because the daily quota was used up. A visitor would have had no answer. So for questions about projects the studio's assistant now searches its own database of approved documents and shows the original passage with a link, without a model. We have not run it on the same 55 questions, so we do not claim it is more accurate. The studio's site is not public yet.",
      ] },
      { title: "Which one should you choose?", paragraphs: [
        "Start with the cheapest option that does the job, and move to the next one when you know what is missing.",
      ], solutions: [
        { title: "A free account", detail: "you are learning, trying things out and working with data that is not confidential." },
        { title: "A subscription", detail: "you or your team use AI every day by chatting." },
        { title: "An API", detail: "AI has to work inside your app, for customers or employees." },
        { title: "Search without a model", detail: "people need the exact document, not a retold answer." },
        { title: "A local model", detail: "the data has to stay with you. Plan for equipment and maintenance." },
      ], relatedArticle: { slug: "privatni-ai", label: "Related · Private AI on a computer or in a company" } },
    ],
    sourceLabels: ["Cloudflare Workers AI: free daily quota and prices", "OpenRouter: limits of free models", "OpenAI: how data is used", "OpenAI: ChatGPT Plus", "OpenAI: separate billing for ChatGPT and the API", "Anthropic: Claude Pro", "Google: Gemini API terms", "Our trial: all test results", "Our trial: what was changed after reading results"],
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
