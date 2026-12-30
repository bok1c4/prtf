import { cvs, type Cv, type CvProject, type CvRole } from "./cvs";
import { portfolioRole } from "./site";

export const serbianCvHeader = {
  where: "Beograd, Srbija · Rad na daljinu (CET) · Otvoren za preseljenje u Evropi · Zaposlenje ili B2B ugovor",
  education: "Osnovne studije softverskog inženjerstva, Univerzitet Singidunum, Beograd (u toku)",
  languages: "Srpski: maternji · Engleski: tečno, svakodnevna poslovna komunikacija",
};

// The Fairphone entry of the owner's LinkedIn profile, in Serbian (owner's request, 2026-12-28).
const fairphone: CvRole = {
  heading: "Softverski inženjer (B2B ugovor) · Fairphone", period: "Sep 2025 – danas",
  meta: "Amsterdam, Severna Holandija, Holandija · Rad na daljinu · Angažman preko KIBNET-a · Python, Odoo, PostgreSQL, OWL, GitLab",
  bullets: [
    "Razvoj i održavanje Odoo ERP modula kompanije: sa korisnicima definišem zahteve, pregledam kod u GitLab-u i isporučujem izmene u produkciju.",
    "Osmislio i izradio FairMaterials, koji povezuje nabavku sa praćenjem odgovornog porekla materijala: svaka isporuka dobavljača pretvara se u grame zlata, kobalta, kalaja i volframa prema sastavu materijala svakog proizvoda kakav je bio u tom trenutku, zatim se raspodeljuje po programima odgovorne nabavke i beleži u potpisanoj evidenciji materijala.",
    "Razvio GHG modul, koji povezuje finansije i nabavku sa obračunom emisija: emisije (kgCO₂e) računa iz knjigovodstvenih stavki i porudžbina dobavljačima, pomoću pravila za izbor emisionih faktora i kursa za svaki period.",
    "Ova dva modula zajedno obrađuju 12–15 miliona knjigovodstvenih, nabavnih i skladišnih zapisa, mesečno, kvartalno ili godišnje.",
    "Omogućio da se ponovni obračuni nastave posle prekida i bezbedno ponove, uz PostgreSQL advisory zaključavanja, pa neuspeo obračun nikad ne ostavlja izveštajni period praznim.",
    "Napravio prototip CDC (change data capture) API-ja, preko kog drugi poslovni sistemi prate svaku izmenu u ERP-u po redu, bez preskakanja.",
  ],
};
const freelance = (...bullets: string[]): CvRole => ({
  heading: "Samostalni full-stack inženjer", period: "2024", bullets,
});
const founder: CvRole = {
  heading: "Osnivač i konsultant za razvoj softvera · Kibnet",
  period: "Trenutno",
  bullets: ["Vodim konsultacije sa klijentima, definišem obim projekta i sa timom dogovaram proveru i uvođenje poslovnih aplikacija, integracija i AI rešenja."],
};
const micro1: CvRole = {
  heading: "AI trener za softversko inženjerstvo (ugovor) · micro1", period: "Dec 2026 – danas",
  meta: "Sjedinjene Američke Države · Rad na daljinu · detalji ograničeni ugovorom",
  bullets: [
    "Pišem zadatke iz softverskog inženjerstva za obuku i proveru AI modela za programiranje. Svaki polazi od stvarne ispravke greške u projektu otvorenog koda.",
    "Za svaki zadatak pripremam ponovljivo Docker okruženje, referentno rešenje i testove koji prihvataju svaku ispravnu popravku i odbijaju pogrešnu. Kad model ne uspe, proveravam da li je zadatak težak ili test nije fer.",
    "Napravio Scout, lokalni alat koji proverava pull request-ove kandidate i prikazuje razlog za svaku ocenu (github.com/bok1c4/scout).",
  ],
};
const frontend: CvRole = {
  heading: "Frontend programer (nepuno radno vreme) · Partnerska firma škole, Zaječar", period: "2023",
  bullets: ["Razvijao React komponente i stilove prema specifikaciji u produkcijskom kodu. Pripremao API zahteve i obrađivao odgovore i stanje aplikacije."],
};
const intern: CvRole = {
  heading: "Praksa u veb razvoju · Školski program, Zaječar", period: "2022",
  bullets: ["Izrada i stilizovanje sajtova u HTML-u, CSS-u i JavaScript-u."],
};
const earlier = "Frontend programer (nepuno radno vreme), Zaječar, 2023. · Praksa u veb razvoju, školski program, Zaječar, 2022.";
const admin = "Izradio administraciju prodavnice u Next.js-u i TypeScript-u za proizvode, kategorije, porudžbine i istoriju.";
const events = "Go servis šalje nove porudžbine i izmene proizvoda administraciji u realnom vremenu preko WebSocket-a. PostgreSQL sa Prisma i GORM alatima.";
const repo = "github.com/bok1c4/portfolio-workspace";
const project = (title: string, rest: string, ...bullets: string[]): CvProject => ({ title, rest, bullets });
const copilot = project("odoo-copilot: Odoo agent sa odobravanjem izmena", `· Python · U izradi · ${repo}`,
  "Napravljeno: agent koji čita podatke iz probne Odoo instance, predlozi izmena, ljudsko odobrenje i evidencija radnji. Osmišljeno, još nije napravljeno: MCP server, aplikacija za razgovor i popravka odbijenih uvoznih fajlova.");
const platform = project("platform: zajednička infrastruktura", `· Python, Go, TypeScript · Delovi u produkciji · ${repo}`,
  "CI blokira izdanje ako testovi ili evaluacije padnu. Railway pokreće izdanje nakon tih provera. Cloudflare AI Gateway i D1 ograničavaju upotrebu, a OpenTelemetry šalje tragove, metrike i logove u Grafana Cloud.");
const insight = project("Insightify: analiza veb-sajta uz AI", "· Privatna aplikacija, javni servisi · Next.js, Go, NestJS, OpenAI · website-scraper, Message-Queue",
  "GPT-4o analizira dizajn, sadržaj i korisničko iskustvo. Go servis snima stranice u Chromium-u i šalje napredak preko WebSocket-a. NestJS periodično čita PostgreSQL i šalje događaje preko RabbitMQ-a.");
const vault = project("MindLockr: lokalni šifrovani trezor", "· Go, Wails, React, OpenPGP · github.com/bok1c4/MindLockr",
  "Desktop aplikacija generiše PGP ključeve, šifruje i potpisuje poruke i proverava potpise. Podaci ostaju u fascikli na uređaju korisnika.");
const studioAssistant = project("Asistent za pripremu opisa projekta", "· Sajt studija · Astro, TypeScript",
  "Razvijen sa timom studija. Posetilac opisuje ideju, odgovara na dodatna pitanja i priprema opis koji može da pošalje pre konsultacije.");

type Content = Omit<Cv, "slug" | "path" | "file">;

const translated: Record<Cv["slug"], Content> = {
  ai: {
    label: "Osnivač i konsultacije",
    headline: portfolioRole.sr,
    summary: "Radim sa timovima da utvrdimo gde posao zapinje, šta vredi automatizovati i šta možemo da povežemo sa sistemima koje već koriste. Razvijam poslovne aplikacije, integracije i AI rešenja. Sam postavljam hosting, baze i praćenje izvršavanja za svoje projekte.",
    skills: [
      ["AI i LLM", "RAG, hibridna pretraga, vektorski prikazi bge-m3, evaluacije LLM-a u CI-ju, strukturisani JSON, OpenAI API, OpenRouter, Cloudflare AI Gateway, Claude Code, Codex"],
      ["Jezici", "Python, Go, TypeScript, JavaScript, SQL, C, C++"],
      ["Backend i podaci", "PostgreSQL, Redis, RabbitMQ, REST API, WebSocket, Go (Gin, chi), NestJS, Starlette, Odoo"],
      ["Korisnički interfejs", "React, Next.js, Tailwind CSS, Odoo OWL"],
      ["Cloud i DevOps", "Docker, GitHub Actions, GitLab CI, Vercel, Heroku, Neon, Supabase, AWS, Railway, Cloudflare Workers i D1, Firebase, Grafana, Azure (studije), OpenTelemetry, Linux"],
    ],
    experience: [founder, fairphone, micro1, freelance(admin, events)],
    earlier,
    projects: [studioAssistant, {
      ...platform,
      title: "evals i platform: evaluacije i infrastruktura za LLM",
      bullets: [...platform.bullets, "Jedanaest determinističkih provera. Ocena modela se koristi posle najmanje 90% slaganja sa mojim oznakama na najmanje 20 slučajeva."],
    }, {
      ...copilot,
      after: { label: "Povezani projekti", text: "doc-intake pretvara PDF-ove i skenove u strukturisane podatke i probne Odoo zapise za ljudsku proveru. incident-agent istražuje probne incidente iz metrika, logova i tragova." },
    }, insight],
  },
  systems: {
    label: "Sistemi i mreže",
    headline: "Sistemski inženjer · Pouzdanost i infrastruktura",
    summary: "Razvijam i održavam sisteme koji mogu da nastave rad posle prekida i bezbedno ponove obradu. Za Fairphone sam razvio takve pozadinske poslove u produkcijskim Odoo modulima. Javni rad pokriva mreže na Linuxu i konkurentne servise u C-u, C++-u i Go-u.",
    skills: [
      ["Jezici", "C, C++17/20, Go, Python, SQL, TypeScript, Rust"],
      ["Sistemi i mreže", "POSIX soketi, TCP, poll(), select(), niti, HTTP, TLS, Tor onion servisi, Linux"],
      ["Kriptografija", "AES-256-GCM, OpenSSL, GnuPG, OpenPGP"],
      ["Podaci", "PostgreSQL, PL/pgSQL, libpqxx, Redis, RabbitMQ, CDC"],
      ["Izgradnja i rad", "Make, CMake, sanitizatori, Docker, GitHub Actions, GitLab CI, Railway, Neon, AWS, Cloudflare Workers, Azure (studije), Prometheus, Grafana i OpenTelemetry"],
    ],
    experience: [fairphone, founder, micro1, freelance(events)],
    earlier,
    projects: [
      project("HTTP-Proxy: višeslojni šifrovani proksi", "· C++17, OpenSSL, niti · github.com/bok1c4/HTTP-Proxy", "HTTP putuje kroz 1–5 proksi čvorova uz AES-256-GCM po slojevima. CI pokriva jedinice mrežnog koda i end-to-end testove sa 1, 2 i 5 čvorova."),
      project("Password-Manager: šifrovan trezor za više uređaja", "· C++20, OpenSSL, GnuPG, PostgreSQL", "Zaseban ključ po zapisu dostupan je odobrenim uređajima; PostgreSQL čuva šifrovane podatke. Uređaji pristupaju servisu preko TLS-a ili Tor onion servisa. Promene ključeva koriste transakcije. CI obuhvata ASan, UBSan i Docker provere."),
      project("Programiranje soketa u C-u", "· C, POSIX soketi · micro-http-server, Server-Client-Communication", "TCP čet za više klijenata u varijantama poll() i select(), IPv4 i IPv6 preko getaddrinfo i klijent i server na zajedničkom TCP soketu. Provereno u CI-ju."),
      vault, platform,
    ],
  },
  backend: {
    label: "Backend",
    headline: "Backend softverski inženjer · API-ji i integracije",
    summary: "Pretvaram poslovna pravila u API-je i tokove podataka u Pythonu, Go-u i PostgreSQL-u. Za Fairphone razvijam i održavam Odoo module i napravio sam prototip API-ja koji spoljnim sistemima dostavlja izmene. Sam postavljam hosting, baze i praćenje izvršavanja za svoje projekte.",
    skills: [
      ["Jezici", "Python, Go, TypeScript, SQL, C++, PHP (Laravel)"],
      ["Backend", "REST API, Go (Gin, chi), NestJS, Odoo, Starlette, JWT, RBAC, WebSocket, SSE"],
      ["Podaci i poruke", "PostgreSQL, materijalizovani prikazi, parcijalni indeksi, zaključavanja, PL/pgSQL, tekstualna i vektorska pretraga, Redis, RabbitMQ, MongoDB, CDC, Prisma, GORM"],
      ["DevOps", "Docker, Compose, Nginx, GitHub Actions, GitLab CI, Heroku, Neon, Supabase, AWS, Railway, Cloudflare, Firebase, Azure (studije), OpenTelemetry, Prometheus, Grafana, Linux"],
      ["AI", "OpenAI API, RAG, evaluacije LLM-a, Claude Code, Codex"],
    ],
    experience: [fairphone, founder, micro1, freelance(admin, events, "Izradio i NestJS REST servise sa autentikacijom, PostgreSQL-om i React interfejsom.")],
    earlier,
    projects: [
      studioAssistant,
      { ...platform, bullets: [...platform.bullets, "Provera tajni u CI-ju, poseban posao pred izdanje i dnevna provera Railway konfiguracije."] },
      copilot, insight,
    ],
    also: "Password-Manager · C++20, PostgreSQL preko TLS-a i ključevi po zapisu · sales-report-system (2024) · dnevni izveštaji u NestJS-u, MongoDB-u i RabbitMQ-u",
  },
  "full-stack": {
    label: "Full stack",
    headline: "Full-stack softverski inženjer · Poslovne aplikacije",
    summary: "Razvijam poslovnu aplikaciju od zahteva, preko baze i serverskih poslova, do korisničkog interfejsa. Za onlajn prodavnicu sam izradio administraciju i servis za ažuriranje porudžbina u realnom vremenu. Sam postavljam hosting, baze i praćenje izvršavanja za svoje projekte.",
    skills: [
      ["Jezici", "Python, Go, TypeScript, JavaScript, SQL, PHP (Laravel), C++"],
      ["Korisnički interfejs", "React, Next.js, Tailwind CSS, shadcn/ui, Zustand, Redux Toolkit, Angular, Odoo OWL"],
      ["Backend", "REST API, Go (Gin, chi), NestJS, Odoo, JWT, RBAC, WebSocket"],
      ["Podaci", "PostgreSQL, PL/pgSQL, materijalizovani prikazi, Redis, RabbitMQ, Prisma, GORM"],
      ["DevOps i AI", "Docker, Compose, Nginx, GitHub Actions, GitLab CI, Vercel, Heroku, AWS, Railway, Cloudflare, Firebase, Azure (studije), Linux, MCP, RAG, OpenAI API"],
    ],
    experience: [fairphone, founder, micro1, freelance(admin, events), frontend],
    earlier: "Praksa u veb razvoju, školski program, Zaječar, 2022.",
    projects: [studioAssistant, copilot, insight],
    also: "MindLockr · Go, Wails, React, TypeScript, Zustand · desktop trezor za lokalno OpenPGP šifrovanje.",
  },
  web: {
    label: "Veb",
    headline: "Veb inženjer · Portali i izveštaji",
    summary: "Razvijam veb interfejse za svakodnevni rad u React-u, Next.js-u i TypeScript-u. Za Fairphone razvijam izveštajne prikaze nad produkcijskim podacima. Za onlajn prodavnicu sam napravio administraciju koja prikazuje nove porudžbine u realnom vremenu.",
    skills: [
      ["Korisnički interfejs", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Zustand, Redux Toolkit, Vite, Angular, Odoo OWL"],
      ["Testiranje", "Vitest, jedinični testovi, GitHub Actions"],
      ["Serverska podrška", "REST API, WebSocket, SSE, Go (Gin, chi), NestJS, Python, JWT"],
      ["Podaci", "PostgreSQL, Redis, Prisma"],
      ["Platforme", "Vercel, Heroku, Supabase, AWS, Cloudflare, Firebase, GitHub Pages, Railway, Azure (studije), Docker, Nginx, Linux"],
    ],
    experience: [fairphone, founder, micro1, freelance(admin, events), frontend, intern],
    projects: [
      project("bok1c4.com: lični portfolio", "· Next.js 15, React 19, TypeScript, Tailwind CSS · github.com/bok1c4/prtf",
        "Statički sajt iz fiksiranih verzija repozitorijuma prikazuje dokumentaciju i rezultate evaluacija. Browser testovi proveravaju privatnost, a build priprema verzije CV-ja za štampu na jednoj strani."),
      copilot, insight, vault,
    ],
  },
};

export const serbianCvs: Cv[] = cvs.map(({ slug, path, file }) => ({
  slug, path: `/sr${path}`, file: file.replace(/\.pdf$/, "_SR.pdf"), ...translated[slug],
}));

export const serbianCvBySlug = (slug: string) => serbianCvs.find((cv) => cv.slug === slug);
