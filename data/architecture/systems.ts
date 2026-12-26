// The blog's system diagrams (R-084): made-up systems that show an approach,
// not a record of a client's setup. Each is drawn on a grid of columns and
// rows by components/architecture/SystemDiagram.tsx. A label fits about 20
// characters and a note about 27, on one line.
import type { Language } from "@/data/locale";

type Text = string | Record<Language, string>;
export type Tone = "client" | "edge" | "app" | "data" | "ops";
export type Flow = "request" | "data" | "async" | "backup" | "signal" | "action";

export type SystemNode = { id: string; col: number; row: number; tone: Tone; label: Text; note?: Text; step?: number };
export type SystemZone = { label: Text; col: number; row: number; cols: number; rows: number };
/** `route`: h and v bend in the gap between the two boxes; hv leaves sideways and arrives from above or below; vh the reverse. `s` and `e` move the two ends along their sides. */
export type SystemEdge = { from: string; to: string; flow: Flow; label?: Text; route?: "h" | "v" | "hv" | "vh"; s?: number; e?: number };
export type SystemDiagram = {
  title: Text;
  summary: Text;
  cols: number;
  rows: number;
  zones?: SystemZone[];
  nodes: SystemNode[];
  edges: SystemEdge[];
  steps: Record<Language, string[]>;
};

export const flowNames: Record<Flow, Record<Language, string>> = {
  request: { sr: "Zahtev", en: "Request" },
  data: { sr: "Podaci", en: "Data" },
  async: { sr: "Poruka u redu", en: "Queued message" },
  backup: { sr: "Rezervna kopija", en: "Backup" },
  signal: { sr: "Signal nadzora", en: "Monitoring signal" },
  action: { sr: "Odluka", en: "Decision" },
};

export const systems = {
  monolith: {
    title: { sr: "Monolit u produkciji", en: "A monolith in production" },
    summary: {
      sr: "Zahtev ide od korisnika kroz mrežu za filtriranje i load balancer do dve kopije iste aplikacije. Iza njih su primarna baza sa replikom, red poslova sa radnikom, skladište fajlova i rezervne kopije na drugoj lokaciji.",
      en: "A request goes from the user through a filtering network and a load balancer to two copies of the same application. Behind them are a primary database with a replica, a job queue with a worker, file storage, and backups in another location.",
    },
    cols: 4,
    rows: 4,
    zones: [
      { label: { sr: "Privatna mreža", en: "Private network" }, col: 0, row: 1, cols: 4, rows: 2 },
      { label: { sr: "Druga lokacija", en: "Another location" }, col: 1, row: 3, cols: 2, rows: 1 },
    ],
    nodes: [
      { id: "users", col: 0, row: 0, tone: "client", step: 1, label: { sr: "Korisnici", en: "Users" }, note: { sr: "pregledač i telefon", en: "browser and phone" } },
      { id: "cdn", col: 1, row: 0, tone: "edge", step: 2, label: { sr: "CDN i filter", en: "CDN and filter" }, note: { sr: "gotovi fajlovi, WAF", en: "static files, WAF" } },
      { id: "lb", col: 2, row: 0, tone: "edge", step: 3, label: "Load balancer", note: { sr: "TLS, provere zdravlja", en: "TLS, health checks" } },
      { id: "app1", col: 1, row: 1, tone: "app", step: 4, label: { sr: "Aplikacija · kopija 1", en: "Application · copy 1" }, note: { sr: "isti paket", en: "the same package" } },
      { id: "app2", col: 2, row: 1, tone: "app", label: { sr: "Aplikacija · kopija 2", en: "Application · copy 2" }, note: { sr: "isti paket", en: "the same package" } },
      { id: "worker", col: 3, row: 1, tone: "app", label: { sr: "Radnik", en: "Worker" }, note: { sr: "mejlovi, izveštaji, uvoz", en: "email, reports, imports" } },
      { id: "files", col: 0, row: 2, tone: "data", label: { sr: "Skladište fajlova", en: "File storage" }, note: { sr: "slike i dokumenti", en: "images and documents" } },
      { id: "db", col: 1, row: 2, tone: "data", step: 5, label: "PostgreSQL", note: { sr: "primarna baza", en: "primary database" } },
      { id: "replica", col: 2, row: 2, tone: "data", label: { sr: "Replika", en: "Replica" }, note: { sr: "prati izmene, zamena", en: "follows changes, failover" } },
      { id: "queue", col: 3, row: 2, tone: "data", step: 6, label: { sr: "Red poslova", en: "Job queue" }, note: { sr: "trajan, sa ponavljanjem", en: "durable, with retries" } },
      { id: "backup", col: 1, row: 3, tone: "ops", step: 7, label: { sr: "Rezervne kopije", en: "Backups" }, note: { sr: "puna kopija i izmene", en: "full copy and changes" } },
      { id: "restore", col: 2, row: 3, tone: "ops", label: { sr: "Proba vraćanja", en: "Restore test" }, note: { sr: "mesečno, odvojena baza", en: "monthly, separate database" } },
    ],
    edges: [
      { from: "users", to: "cdn", flow: "request" },
      { from: "cdn", to: "lb", flow: "request" },
      { from: "lb", to: "app1", flow: "request", s: -24 },
      { from: "lb", to: "app2", flow: "request", s: 24 },
      { from: "app1", to: "files", flow: "data", s: -40 },
      { from: "app1", to: "db", flow: "data" },
      { from: "app2", to: "db", flow: "data", s: -36, e: 40 },
      { from: "db", to: "replica", flow: "data" },
      { from: "app2", to: "queue", flow: "async", s: 36, e: -36 },
      { from: "queue", to: "worker", flow: "async", s: 30, e: 30 },
      { from: "db", to: "backup", flow: "backup" },
      { from: "backup", to: "restore", flow: "backup" },
    ],
    steps: {
      sr: [
        "Korisnik otvara portal. Gotovi fajlovi stižu iz mreže servera blizu njega, pa do aplikacije dolaze samo zahtevi za podatke.",
        "Filter ispred servera odbija poznate napade i previše zahteva sa iste adrese.",
        "Load balancer završava TLS i šalje zahtev samo kopiji koja prolazi proveru zdravlja.",
        "Dve kopije rade iz istog paketa. Pri objavi menjamo jednu po jednu, pa portal ostaje dostupan.",
        "Upisi idu u primarnu bazu. Replika prati izmene i može da preuzme čitanje ili ceo posao.",
        "Spore poslove aplikacija ostavlja u red, a radnik ih obrađuje odvojeno i ponavlja bez duplog slanja.",
        "Kopije baze idu na drugu lokaciju. Jednom mesečno probamo da iz njih vratimo bazu.",
      ],
      en: [
        "A user opens the portal. Static files come from servers close to them, so only requests for data reach the application.",
        "The filter in front of the servers rejects known attacks and too many requests from one address.",
        "The load balancer ends TLS and sends a request only to a copy that passes its health check.",
        "Two copies run from the same package. A release replaces them one at a time, so the portal stays available.",
        "Writes go to the primary database. The replica follows the changes and can take over reads or the whole job.",
        "The application leaves slow work in a queue. A worker handles it separately and retries without sending twice.",
        "Copies of the database go to another location. Once a month we try to restore the database from them.",
      ],
    },
  },
  microservices: {
    title: { sr: "Isti portal kao mikroservisi", en: "The same portal as microservices" },
    summary: {
      sr: "Sve spolja ulazi kroz API gateway. Servis kupaca i servis naloga imaju svaki svoju bazu. Servis naloga ostavlja poruku u trajan red, a servis obaveštenja je odatle čita i šalje mejl ili SMS.",
      en: "Everything from outside enters through an API gateway. The customers service and the work orders service each have their own database. The work orders service leaves a message in a durable queue, and the notifications service reads it there and sends an email or SMS.",
    },
    cols: 4,
    rows: 3,
    zones: [{ label: { sr: "Privatna mreža", en: "Private network" }, col: 0, row: 1, cols: 4, rows: 2 }],
    nodes: [
      { id: "users", col: 0, row: 0, tone: "client", label: { sr: "Korisnici", en: "Users" }, note: { sr: "pregledač i telefon", en: "browser and phone" } },
      { id: "cdn", col: 1, row: 0, tone: "edge", label: { sr: "CDN i filter", en: "CDN and filter" }, note: { sr: "gotovi fajlovi, WAF", en: "static files, WAF" } },
      { id: "gateway", col: 2, row: 0, tone: "edge", step: 1, label: "API gateway", note: { sr: "prijava, rute, ograničenja", en: "sign-in, routes, limits" } },
      { id: "trace", col: 3, row: 0, tone: "ops", step: 2, label: { sr: "Praćenje zahteva", en: "Request tracing" }, note: { sr: "isti broj kroz sve servise", en: "one id across services" } },
      { id: "customers", col: 0, row: 1, tone: "app", step: 3, label: { sr: "Servis kupaca", en: "Customers service" }, note: { sr: "svoj paket i ritam", en: "own package and pace" } },
      { id: "orders", col: 1, row: 1, tone: "app", step: 4, label: { sr: "Servis naloga", en: "Work orders service" }, note: { sr: "pozivi imaju rok", en: "calls have a deadline" } },
      { id: "queue", col: 2, row: 1, tone: "data", step: 5, label: { sr: "Red poruka", en: "Message queue" }, note: { sr: "trajan", en: "durable" } },
      { id: "notify", col: 3, row: 1, tone: "app", step: 6, label: { sr: "Servis obaveštenja", en: "Notifications service" }, note: { sr: "čita red svojim tempom", en: "reads at its own pace" } },
      { id: "customersDb", col: 0, row: 2, tone: "data", label: { sr: "Baza kupaca", en: "Customers database" } },
      { id: "ordersDb", col: 1, row: 2, tone: "data", label: { sr: "Baza naloga", en: "Work orders database" } },
      { id: "provider", col: 3, row: 2, tone: "client", label: { sr: "Mejl i SMS", en: "Email and SMS" }, note: { sr: "spoljni servis", en: "outside provider" } },
    ],
    edges: [
      { from: "users", to: "cdn", flow: "request" },
      { from: "cdn", to: "gateway", flow: "request" },
      { from: "gateway", to: "trace", flow: "signal" },
      { from: "gateway", to: "customers", flow: "request", s: -30 },
      { from: "gateway", to: "orders", flow: "request", s: -8, e: 20 },
      { from: "orders", to: "customers", flow: "request" },
      { from: "customers", to: "customersDb", flow: "data" },
      { from: "orders", to: "ordersDb", flow: "data" },
      { from: "orders", to: "queue", flow: "async" },
      { from: "queue", to: "notify", flow: "async" },
      { from: "notify", to: "provider", flow: "request" },
    ],
    steps: {
      sr: [
        "Sve spolja ulazi kroz API gateway, pa su prijava, rute i ograničenja na jednom mestu.",
        "Gateway dodeljuje zahtevu broj koji ga prati kroz sve servise. Po njemu kasnije nalazimo ceo tok.",
        "Svaki servis ima svoj paket, svoj ritam objave i svoju bazu. Tuđu bazu ne čita.",
        "Kad servis naloga zove servis kupaca, poziv ima rok i jasno ponašanje ako odgovor ne stigne.",
        "Spreman uređaj je poruka u trajnom redu, pa nalog ne čeka na slanje obaveštenja.",
        "Servis obaveštenja čita red svojim tempom. Ako padne, poruke čekaju, a nalozi rade dalje.",
      ],
      en: [
        "Everything from outside enters through the API gateway, so sign-in, routes and limits live in one place.",
        "The gateway gives a request an id that follows it through every service. We later find the whole path by it.",
        "Each service has its own package, its own release pace and its own database. It does not read another's.",
        "When the work orders service calls the customers service, the call has a deadline and a defined behaviour if no answer comes.",
        "A device that is ready is a message in a durable queue, so the work order does not wait for the notification.",
        "The notifications service reads the queue at its own pace. If it goes down, messages wait and work orders carry on.",
      ],
    },
  },
  canary: {
    title: { sr: "Postepena objava", en: "A gradual release" },
    summary: {
      sr: "Load balancer šalje veći deo zahteva staroj verziji, a mali deo novoj. Greške i brzina obe verzije se porede, a pravilo objave odlučuje da li nova dobija više saobraćaja ili se sve vraća staroj.",
      en: "The load balancer sends most requests to the old version and a small share to the new one. Errors and speed of both are compared, and the release rule decides whether the new version gets more traffic or everything goes back to the old one.",
    },
    cols: 4,
    rows: 3,
    nodes: [
      { id: "users", col: 0, row: 0, tone: "client", label: { sr: "Korisnici", en: "Users" } },
      { id: "lb", col: 1, row: 0, tone: "edge", step: 1, label: "Load balancer", note: { sr: "deli saobraćaj", en: "splits the traffic" } },
      { id: "old", col: 2, row: 0, tone: "app", step: 2, label: { sr: "Stara verzija", en: "Old version" }, note: { sr: "proverena u radu", en: "proven in use" } },
      { id: "new", col: 2, row: 1, tone: "app", label: { sr: "Nova verzija", en: "New version" }, note: { sr: "isti paket kao na probi", en: "the package we tested" } },
      { id: "compare", col: 3, row: 0.5, tone: "ops", step: 3, label: { sr: "Poređenje", en: "Comparison" }, note: { sr: "greške i brzina", en: "errors and speed" } },
      { id: "rule", col: 3, row: 2, tone: "ops", step: 4, label: { sr: "Pravilo objave", en: "Release rule" }, note: { sr: "granica dogovorena unapred", en: "limit agreed in advance" } },
    ],
    edges: [
      { from: "users", to: "lb", flow: "request" },
      { from: "lb", to: "old", flow: "request", s: -9, e: -9, label: { sr: "veći deo", en: "most" } },
      { from: "lb", to: "new", flow: "request", route: "h", s: 9, label: { sr: "mali deo", en: "a small share" } },
      { from: "old", to: "compare", flow: "signal", route: "h", e: -10 },
      { from: "new", to: "compare", flow: "signal", route: "h", e: 10 },
      { from: "compare", to: "rule", flow: "signal" },
      { from: "rule", to: "lb", flow: "action", route: "hv", label: { sr: "više saobraćaja ili povratak", en: "more traffic, or back" } },
    ],
    steps: {
      sr: [
        "Load balancer šalje mali deo zahteva novoj verziji, a ostatak staroj.",
        "Obe verzije rade istovremeno nad istom bazom. Zato šemu menjamo u koracima koje obe razumeju.",
        "Poredimo udeo grešaka i brzinu odgovora nove i stare verzije pri istom saobraćaju.",
        "Granica je dogovorena unapred. Ako je nova verzija unutar nje, dobija veći deo. Ako nije, saobraćaj se vraća staroj.",
      ],
      en: [
        "The load balancer sends a small share of requests to the new version and the rest to the old one.",
        "Both versions run at once on the same database. That is why we change the schema in steps both understand.",
        "We compare the error rate and response time of the new and the old version under the same traffic.",
        "The limit is agreed in advance. Inside it, the new version gets a larger share. Outside it, traffic goes back to the old one.",
      ],
    },
  },
  observability: {
    title: { sr: "Od signala do upozorenja", en: "From a signal to an alert" },
    summary: {
      sr: "Servisi šalju metrike, logove i tragove sakupljaču. Odatle idu u odvojena skladišta, iz kojih se pune pregledi i pravila upozorenja. Jedna provera dolazi spolja, sa druge mreže.",
      en: "Services send metrics, logs and traces to a collector. From there they go to separate stores that feed the dashboards and the alert rules. One check comes from outside, from another network.",
    },
    cols: 4,
    rows: 3,
    nodes: [
      { id: "probe", col: 0, row: 0, tone: "client", step: 5, label: { sr: "Spoljna provera", en: "Outside check" }, note: { sr: "sa druge mreže", en: "from another network" } },
      { id: "services", col: 0, row: 1, tone: "app", step: 1, label: { sr: "Servisi", en: "Services" }, note: { sr: "frontend, backend, radnik", en: "frontend, backend, worker" } },
      { id: "collector", col: 1, row: 1, tone: "ops", step: 2, label: { sr: "Sakupljač", en: "Collector" }, note: { sr: "van servera aplikacije", en: "off the application server" } },
      { id: "metrics", col: 2, row: 0, tone: "data", step: 3, label: { sr: "Metrike", en: "Metrics" }, note: { sr: "brojevi kroz vreme", en: "numbers over time" } },
      { id: "logs", col: 2, row: 1, tone: "data", label: { sr: "Logovi", en: "Logs" }, note: { sr: "zapisi o događajima", en: "records of events" } },
      { id: "traces", col: 2, row: 2, tone: "data", label: { sr: "Tragovi", en: "Traces" }, note: { sr: "put jednog zahteva", en: "the path of one request" } },
      { id: "alerts", col: 3, row: 0, tone: "ops", step: 4, label: { sr: "Upozorenja", en: "Alerts" }, note: { sr: "stižu dežurnoj osobi", en: "reach the person on call" } },
      { id: "boards", col: 3, row: 1, tone: "ops", label: { sr: "Pregledi i pretraga", en: "Dashboards and search" }, note: { sr: "za jutarnji pregled", en: "for the morning review" } },
    ],
    edges: [
      { from: "probe", to: "services", flow: "request" },
      { from: "services", to: "collector", flow: "signal" },
      { from: "collector", to: "metrics", flow: "signal", route: "h", s: -10 },
      { from: "collector", to: "logs", flow: "signal" },
      { from: "collector", to: "traces", flow: "signal", route: "h", s: 10 },
      { from: "metrics", to: "alerts", flow: "signal" },
      { from: "logs", to: "boards", flow: "signal" },
      { from: "traces", to: "boards", flow: "signal", route: "h", e: 12 },
    ],
    steps: {
      sr: [
        "Svaki zahtev dobija broj, pa metrike, logovi i tragovi istog zahteva mogu da se povežu.",
        "Servisi šalju signale sakupljaču, van svog servera. Tako ostaju dostupni i kad server padne ili ga neko preuzme.",
        "Metrike kažu da nešto nije u redu i od kada. Logovi kažu šta se desilo. Tragovi kažu gde se čekalo.",
        "Upozorenje se pali kad korisnik ima problem ili će ga uskoro imati, i stiže osobi koja zna šta da uradi.",
        "Jedna provera dolazi spolja, sa druge mreže. Server koji je pao ne može sam da javi da je pao.",
      ],
      en: [
        "Every request gets an id, so the metrics, logs and traces of one request can be tied together.",
        "Services send signals to a collector, off their own server. They stay available when the server goes down or is taken over.",
        "Metrics say that something is wrong and since when. Logs say what happened. Traces say where the time went.",
        "An alert fires when a user has a problem or soon will, and it reaches a person who knows what to do.",
        "One check comes from outside, from another network. A server that is down cannot report that it is down.",
      ],
    },
  },
  backup: {
    title: { sr: "Rezervna kopija i proba vraćanja", en: "A backup and its restore test" },
    summary: {
      sr: "Primarna baza se replicira na repliku u produkciji. Na drugu lokaciju neprekidno ide arhiva izmena i, po rasporedu, puna kopija. Iz njih se baza jednom mesečno vraća na odvojeno mesto, meri se trajanje i proveravaju podaci.",
      en: "The primary database replicates to a replica in production. A continuous archive of changes and a scheduled full copy go to another location. Once a month the database is restored from them into a separate place, the time is measured and the data checked.",
    },
    cols: 4,
    rows: 3,
    zones: [
      { label: { sr: "Produkcija", en: "Production" }, col: 0, row: 0, cols: 2, rows: 2 },
      { label: { sr: "Druga lokacija", en: "Another location" }, col: 2, row: 0, cols: 2, rows: 3 },
    ],
    nodes: [
      { id: "app", col: 0, row: 0, tone: "app", label: { sr: "Aplikacija", en: "Application" } },
      { id: "db", col: 1, row: 0, tone: "data", label: "PostgreSQL", note: { sr: "primarna baza", en: "primary database" } },
      { id: "replica", col: 1, row: 1, tone: "data", step: 1, label: { sr: "Replika", en: "Replica" }, note: { sr: "preuzima kad primarna stane", en: "takes over on failure" } },
      { id: "wal", col: 2, row: 0, tone: "ops", step: 2, label: { sr: "Arhiva izmena", en: "Archive of changes" }, note: { sr: "WAL, neprekidno", en: "WAL, continuous" } },
      { id: "full", col: 2, row: 1, tone: "ops", label: { sr: "Puna kopija", en: "Full copy" }, note: { sr: "po rasporedu", en: "on a schedule" } },
      { id: "restore", col: 3, row: 0.5, tone: "ops", step: 3, label: { sr: "Proba vraćanja", en: "Restore test" }, note: { sr: "odvojena baza, mesečno", en: "separate database, monthly" } },
      { id: "proof", col: 3, row: 2, tone: "ops", step: 4, label: { sr: "Dokaz", en: "Proof" }, note: { sr: "trajanje i provera podataka", en: "duration and a data check" } },
    ],
    edges: [
      { from: "app", to: "db", flow: "data" },
      { from: "db", to: "replica", flow: "data", label: { sr: "replikacija", en: "replication" } },
      { from: "db", to: "wal", flow: "backup", s: -8, e: -8 },
      { from: "db", to: "full", flow: "backup", route: "h", s: 10 },
      { from: "wal", to: "restore", flow: "backup", route: "h", e: -10 },
      { from: "full", to: "restore", flow: "backup", route: "h", e: 10 },
      { from: "restore", to: "proof", flow: "signal" },
    ],
    steps: {
      sr: [
        "Replika prati primarnu bazu i preuzima kad ona stane. To nije rezervna kopija: pogrešno brisanje stiže i do replike.",
        "Zato izmene neprekidno idu u arhivu na drugoj lokaciji, uz punu kopiju po rasporedu.",
        "Iz pune kopije i arhive baza može da se vrati na trenutak pre greške. Jednom mesečno je zaista vratimo, na odvojeno mesto.",
        "Izmerimo koliko vraćanje traje i proverimo podatke. Kopija koju niko nije probao da vrati još nije dokaz.",
      ],
      en: [
        "The replica follows the primary database and takes over when it stops. It is not a backup: a wrong delete reaches the replica too.",
        "So changes go continuously to an archive in another location, next to a full copy made on a schedule.",
        "From the full copy and the archive, the database can be brought back to the moment before a mistake. Once a month we do restore it, into a separate place.",
        "We measure how long the restore takes and check the data. A copy nobody has tried to restore is not yet proof.",
      ],
    },
  },
  defense: {
    title: { sr: "Šta je javno, a šta nije", en: "What is public and what is not" },
    summary: {
      sr: "Javni saobraćaj prolazi kroz mrežu za filtriranje i API gateway do aplikacije. Aplikacija, baza, administracija i nadzor su u privatnoj mreži, a tim im prilazi kroz VPN.",
      en: "Public traffic passes through a filtering network and an API gateway to the application. The application, the database, administration and monitoring sit in a private network, and the team reaches them through a VPN.",
    },
    cols: 4,
    rows: 2,
    zones: [{ label: { sr: "Privatna mreža", en: "Private network" }, col: 1, row: 1, cols: 3, rows: 1 }],
    nodes: [
      { id: "internet", col: 0, row: 0, tone: "client", label: { sr: "Korisnici i napadači", en: "Users and attackers" }, note: { sr: "isti internet", en: "the same internet" } },
      { id: "filter", col: 1, row: 0, tone: "edge", step: 1, label: { sr: "Mreža za filtriranje", en: "Filtering network" }, note: { sr: "DDoS zaštita i keš", en: "DDoS protection, cache" } },
      { id: "gateway", col: 2, row: 0, tone: "edge", step: 2, label: "API gateway", note: { sr: "ograničenja zahteva", en: "request limits" } },
      { id: "team", col: 0, row: 1, tone: "client", label: { sr: "Tim", en: "Team" }, note: { sr: "pristup kroz VPN", en: "access through a VPN" } },
      { id: "admin", col: 1, row: 1, tone: "ops", step: 4, label: { sr: "Administracija", en: "Administration" }, note: { sr: "i nadzor", en: "and monitoring" } },
      { id: "app", col: 2, row: 1, tone: "app", step: 3, label: { sr: "Aplikacija", en: "Application" }, note: { sr: "provera kod svakog zahteva", en: "a check on every request" } },
      { id: "db", col: 3, row: 1, tone: "data", label: { sr: "Baza", en: "Database" }, note: { sr: "bez javne adrese", en: "no public address" } },
    ],
    edges: [
      { from: "internet", to: "filter", flow: "request" },
      { from: "filter", to: "gateway", flow: "request", label: { sr: "jedini ulaz", en: "the only way in" } },
      { from: "gateway", to: "app", flow: "request" },
      { from: "app", to: "db", flow: "data" },
      { from: "team", to: "admin", flow: "request" },
    ],
    steps: {
      sr: [
        "Sav javni saobraćaj prvo prolazi kroz mrežu koja filtrira napade i služi javne stranice iz keša. Server prima zahteve samo iz nje, pa napadač ne može da je zaobiđe pravom adresom servera.",
        "Gateway ograničava broj zahteva po korisniku, ključu i adresi. Skupe radnje imaju strože granice.",
        "Aplikacija kod svakog zahteva proverava kome podatak pripada.",
        "Baza, administracija i nadzor nemaju javnu adresu. Tim im prilazi kroz VPN.",
      ],
      en: [
        "All public traffic first passes through a network that filters attacks and serves public pages from its cache. The server accepts requests only from it, so an attacker cannot go around it with the server's real address.",
        "The gateway limits requests by user, key and address. Expensive actions have stricter limits.",
        "The application checks on every request whose data it is.",
        "The database, administration and monitoring have no public address. The team reaches them through a VPN.",
      ],
    },
  },
  detection: {
    title: { sr: "Od loga do reakcije", en: "From a log to a response" },
    summary: {
      sr: "Logovi i metrike idu u pravila za poznate napade i u model za odstupanja. Zajedno sa mamcem daju ocenu rizika. Lako povratne mere idu automatski, a teže odluke donosi osoba.",
      en: "Logs and metrics feed rules for known attacks and a model for anomalies. Together with a decoy they give a risk score. Easily reversed measures run automatically, and harder decisions go to a person.",
    },
    cols: 4,
    rows: 3,
    nodes: [
      { id: "signals", col: 0, row: 0.5, tone: "data", step: 1, label: { sr: "Logovi i metrike", en: "Logs and metrics" }, note: { sr: "prijave, zahtevi, greške", en: "sign-ins, requests, errors" } },
      { id: "rules", col: 1, row: 0, tone: "app", step: 2, label: { sr: "Pravila", en: "Rules" }, note: { sr: "poznati napadi", en: "known attacks" } },
      { id: "model", col: 1, row: 1, tone: "app", step: 3, label: { sr: "Model", en: "Model" }, note: { sr: "odstupanja, prvo u senci", en: "anomalies, shadow mode first" } },
      { id: "decoy", col: 1, row: 2, tone: "data", step: 4, label: { sr: "Mamac", en: "Decoy" }, note: { sr: "ključ koji niko ne koristi", en: "a key nobody uses" } },
      { id: "risk", col: 2, row: 0.5, tone: "ops", label: { sr: "Ocena rizika", en: "Risk score" }, note: { sr: "sa razlogom", en: "with its reason" } },
      { id: "auto", col: 3, row: 0, tone: "ops", step: 5, label: { sr: "Automatski", en: "Automatic" }, note: { sr: "usporavanje, blokada adrese", en: "slow down, block an address" } },
      { id: "person", col: 3, row: 1, tone: "client", label: { sr: "Osoba odlučuje", en: "A person decides" }, note: { sr: "gašenje naloga ili servisa", en: "closing an account or service" } },
    ],
    edges: [
      { from: "signals", to: "rules", flow: "signal", route: "h", s: -10 },
      { from: "signals", to: "model", flow: "signal", route: "h", s: 10 },
      { from: "rules", to: "risk", flow: "signal", route: "h", e: -10 },
      { from: "model", to: "risk", flow: "signal", route: "h", e: 10 },
      { from: "decoy", to: "risk", flow: "signal", route: "hv" },
      { from: "risk", to: "auto", flow: "action", route: "h", s: -10 },
      { from: "risk", to: "person", flow: "action", route: "h", s: 10 },
    ],
    steps: {
      sr: [
        "Sve polazi od logova i metrika. Bez njih ni pravilo ni model nemaju šta da gledaju.",
        "Pravila hvataju poznato, na primer mnogo neuspelih prijava na jedan nalog.",
        "Model traži odstupanje od običnog dana. Prvo radi u senci: beležimo šta bi prijavio i poredimo sa stvarnim događajima.",
        "Mamac je lažan ključ koji niko ne koristi, pa je svaki pokušaj da se upotrebi sumnjiv.",
        "Mere koje se lako vraćaju idu automatski. Gašenje naloga ili servisa odobrava osoba koja vidi razlog.",
      ],
      en: [
        "Everything starts from logs and metrics. Without them neither a rule nor a model has anything to look at.",
        "Rules catch what is known, such as many failed sign-ins to one account.",
        "The model looks for a departure from an ordinary day. It first runs in shadow mode: we record what it would report and compare that with real events.",
        "The decoy is a fake key nobody uses, so every attempt to use it is suspicious.",
        "Measures that are easy to undo run automatically. Closing an account or a service is approved by a person who sees the reason.",
      ],
    },
  },
  erpMap: {
    title: { sr: "SAP i sistemi oko njega", en: "SAP and the systems around it" },
    summary: {
      sr: "U sredini je SAP S/4HANA sa prodajom, magacinom, finansijama i nabavkom. Iznad njega je integracioni sloj: EDI prevodilac, API prevoznika, bankarski kanal i prijem faktura. Spolja su distributeri, prevoznici, banka i dobavljači, a ispod izveštaji, HR sa zaradama i evidencija odobrenja.",
      en: "In the middle is SAP S/4HANA with sales, warehouse, finance and purchasing. Above it is the integration layer: an EDI translator, the carrier API, the bank channel and invoice intake. Outside are distributors, carriers, the bank and suppliers, and below are reports, HR with payroll, and the record of approvals.",
    },
    cols: 4,
    rows: 4,
    zones: [
      { label: { sr: "Integracioni sloj", en: "Integration layer" }, col: 0, row: 1, cols: 4, rows: 1 },
      { label: "SAP S/4HANA", col: 0, row: 2, cols: 4, rows: 1 },
    ],
    nodes: [
      { id: "distributors", col: 0, row: 0, tone: "client", step: 1, label: { sr: "Distributeri", en: "Distributors" }, note: { sr: "porudžbine i najave", en: "orders and notices" } },
      { id: "carriers", col: 1, row: 0, tone: "client", label: { sr: "Prevoznici", en: "Carriers" }, note: { sr: "preuzimanje, isporuka", en: "pickup, delivery" } },
      { id: "bank", col: 2, row: 0, tone: "client", label: { sr: "Banka", en: "Bank" }, note: { sr: "izvodi, nalozi", en: "statements, payments" } },
      { id: "suppliers", col: 3, row: 0, tone: "client", label: { sr: "Dobavljači", en: "Suppliers" }, note: { sr: "fakture, SEF i PDF", en: "invoices, SEF and PDF" } },
      { id: "edi", col: 0, row: 1, tone: "edge", step: 2, label: { sr: "EDI prevodilac", en: "EDI translator" }, note: "ORDERS, DESADV, INVOIC" },
      { id: "carrierApi", col: 1, row: 1, tone: "edge", step: 4, label: { sr: "API prevoznika", en: "Carrier API" }, note: { sr: "nalog, status, potvrda", en: "order, status, proof" } },
      { id: "bankChannel", col: 2, row: 1, tone: "edge", step: 5, label: { sr: "Bankarski kanal", en: "Bank channel" }, note: "camt.053, pain.001" },
      { id: "intake", col: 3, row: 1, tone: "edge", step: 6, label: { sr: "Prijem faktura", en: "Invoice intake" }, note: { sr: "AI čita, čovek odobrava", en: "AI reads, a person checks" } },
      { id: "sales", col: 0, row: 2, tone: "app", step: 3, label: { sr: "Prodaja · SD", en: "Sales · SD" }, note: { sr: "porudžbina, isporuka", en: "order, delivery" } },
      { id: "warehouse", col: 1, row: 2, tone: "app", label: { sr: "Magacin · EWM", en: "Warehouse · EWM" }, note: { sr: "zalihe, otprema", en: "stock, shipping" } },
      { id: "finance", col: 2, row: 2, tone: "app", label: { sr: "Finansije · FI", en: "Finance · FI" }, note: { sr: "knjiženje, plaćanje", en: "posting, payment" } },
      { id: "purchasing", col: 3, row: 2, tone: "app", label: { sr: "Nabavka · MM", en: "Purchasing · MM" }, note: { sr: "narudžbenica, prijem", en: "purchase order, receipt" } },
      { id: "reports", col: 0, row: 3, tone: "data", label: { sr: "Izveštaji", en: "Reports" }, note: { sr: "prodaja, zalihe, novac", en: "sales, stock, cash" } },
      { id: "hr", col: 2, row: 3, tone: "data", step: 7, label: { sr: "HR i zarade", en: "HR and payroll" }, note: "SAP SuccessFactors" },
      { id: "approvals", col: 3, row: 3, tone: "ops", label: { sr: "Evidencija", en: "Audit trail" }, note: { sr: "ko je šta odobrio", en: "who approved what" } },
    ],
    edges: [
      { from: "distributors", to: "edi", flow: "request" },
      { from: "edi", to: "sales", flow: "data" },
      { from: "sales", to: "warehouse", flow: "data", label: { sr: "otprema", en: "shipping" } },
      { from: "warehouse", to: "finance", flow: "data", label: { sr: "izdata roba", en: "goods issue" } },
      { from: "purchasing", to: "finance", flow: "data", label: { sr: "obaveza", en: "payable" } },
      { from: "warehouse", to: "carrierApi", flow: "request", s: -30, e: -30 },
      { from: "carrierApi", to: "warehouse", flow: "async", s: 30, e: 30 },
      { from: "carrierApi", to: "carriers", flow: "request", s: -30, e: -30 },
      { from: "carriers", to: "carrierApi", flow: "async", s: 30, e: 30 },
      { from: "bank", to: "bankChannel", flow: "data", s: -30, e: -30 },
      { from: "bankChannel", to: "bank", flow: "action", s: 30, e: 30 },
      { from: "bankChannel", to: "finance", flow: "data", s: -30, e: -30 },
      { from: "finance", to: "bankChannel", flow: "action", s: 30, e: 30 },
      { from: "suppliers", to: "intake", flow: "data" },
      { from: "intake", to: "purchasing", flow: "data" },
      { from: "sales", to: "reports", flow: "data" },
      { from: "hr", to: "finance", flow: "data", label: { sr: "zarade", en: "payroll" } },
      { from: "purchasing", to: "approvals", flow: "action" },
    ],
    steps: {
      sr: [
        "Distributer šalje porudžbinu kao EDI poruku ili je unosi kroz portal.",
        "Prevodilac proverava poruku i pretvara je u porudžbinu u SAP-u. Poruku koja ne prođe proveru ne odbacuje, nego je ostavlja čoveku.",
        "Prodaja potvrđuje količine i rok, a magacin dobija nalog za otpremu.",
        "Prevoznik dobija nalog za preuzimanje. Status isporuke se vraća u SAP, pa prodaja i kupac vide isto.",
        "Izvod iz banke stiže svakog jutra i zatvara plaćene račune. Nalog za plaćanje odlazi tek kad ga čovek potpiše.",
        "Fakturu dobavljača čita AI, a pravila je porede sa narudžbenicom i prijemom robe. Razlike idu čoveku, i ostaje zapisano ko je šta odobrio.",
        "Obračun zarada stiže iz HR sistema kao knjiženje, bez ličnih podataka koji finansijama ne trebaju.",
      ],
      en: [
        "A distributor sends an order as an EDI message or enters it in a portal.",
        "The translator checks the message and turns it into a sales order in SAP. A message that fails the check is not dropped: it waits for a person.",
        "Sales confirms quantities and the date, and the warehouse gets the order to ship.",
        "The carrier gets the pickup order. The delivery status comes back into SAP, so sales and the customer see the same thing.",
        "The bank statement arrives every morning and clears the invoices that were paid. A payment order leaves only once a person has signed it.",
        "AI reads the supplier's invoice, and rules compare it with the purchase order and the goods receipt. Differences go to a person, and who approved what stays on record.",
        "Payroll arrives from the HR system as a posting, without the personal data finance does not need.",
      ],
    },
  },
  erpInvoice: {
    title: { sr: "Faktura dobavljača: AI predlaže, čovek odobrava", en: "A supplier invoice: AI proposes, a person approves" },
    summary: {
      sr: "Faktura stiže kroz SEF ili mejl. AI čita polja, pa pravila porede fakturu sa narudžbenicom i prijemom robe iz SAP-a. Kad se sve slaže, faktura se knjiži; razlike odobrava čovek. SAP je zatim stavlja u predlog plaćanja, a nalog banci odlazi posle potpisa. Svaki korak je zapisan.",
      en: "An invoice arrives through SEF or email. AI reads the fields, then rules compare the invoice with the purchase order and the goods receipt from SAP. When everything matches the invoice is posted; a person approves the differences. SAP then puts it in the payment proposal, and the order to the bank leaves after a signature. Every step is recorded.",
    },
    cols: 4,
    rows: 3,
    zones: [{ label: "SAP S/4HANA", col: 2, row: 1, cols: 2, rows: 2 }],
    nodes: [
      { id: "arrival", col: 0, row: 0, tone: "client", step: 1, label: { sr: "SEF ili mejl", en: "SEF or email" }, note: { sr: "e-faktura ili PDF", en: "e-invoice or PDF" } },
      { id: "reading", col: 1, row: 0, tone: "edge", step: 2, label: { sr: "AI čitanje", en: "AI reading" }, note: { sr: "polja i stavke", en: "fields and lines" } },
      { id: "matching", col: 2, row: 0, tone: "edge", step: 3, label: { sr: "Uparivanje", en: "Matching" }, note: { sr: "tri dokumenta, isti iznos", en: "three documents agree" } },
      { id: "approval", col: 3, row: 0, tone: "ops", step: 4, label: { sr: "Odobrenje", en: "Approval" }, note: { sr: "čovek potvrđuje razlike", en: "a person signs off" } },
      { id: "record", col: 0, row: 1, tone: "ops", label: { sr: "Evidencija", en: "Audit trail" }, note: { sr: "svaki korak je zapisan", en: "every step is recorded" } },
      { id: "order", col: 2, row: 1, tone: "data", label: { sr: "Narudžbenica, prijem", en: "Order and receipt" }, note: { sr: "čita se preko API-ja", en: "read through the API" } },
      { id: "posting", col: 3, row: 1, tone: "app", step: 5, label: { sr: "Knjiženje fakture", en: "Invoice posting" }, note: { sr: "tek posle provere", en: "only after the check" } },
      { id: "bank", col: 1, row: 2, tone: "client", step: 7, label: { sr: "Banka", en: "Bank" }, note: { sr: "nalog pain.001", en: "pain.001 payment order" } },
      { id: "proposal", col: 3, row: 2, tone: "app", step: 6, label: { sr: "Predlog plaćanja", en: "Payment proposal" }, note: { sr: "po roku dospeća", en: "by due date" } },
    ],
    edges: [
      { from: "arrival", to: "reading", flow: "data" },
      { from: "reading", to: "matching", flow: "data" },
      { from: "matching", to: "approval", flow: "action" },
      { from: "order", to: "matching", flow: "data", s: -34, e: -34 },
      { from: "matching", to: "posting", flow: "data", s: 36, e: -36, label: { sr: "sve se slaže", en: "all matches" } },
      { from: "approval", to: "posting", flow: "action", s: 30, e: 30 },
      { from: "posting", to: "proposal", flow: "data" },
      { from: "proposal", to: "bank", flow: "action" },
      { from: "reading", to: "record", flow: "signal", s: -30 },
    ],
    steps: {
      sr: [
        "Faktura stiže kroz SEF ili kao PDF u mejlu.",
        "AI čita dobavljača, broj, iznose i stavke, i za svako polje kaže koliko je siguran.",
        "Faktura se poredi sa narudžbenicom i prijemom robe iz SAP-a: ista roba, ista količina, ista cena.",
        "Ako se sve slaže, faktura ide dalje sama. Razlike vidi čovek i odlučuje.",
        "Tek tada program knjiži fakturu u SAP, kroz njegov API, kao da ju je uneo knjigovođa.",
        "SAP je uvrštava u predlog plaćanja prema roku dospeća.",
        "Nalog banci odlazi kad ga potpiše ovlašćena osoba. AI nema pristup plaćanju.",
      ],
      en: [
        "An invoice arrives through SEF or as a PDF in an email.",
        "AI reads the supplier, the number, the amounts and the lines, and says for each field how sure it is.",
        "The invoice is compared with the purchase order and the goods receipt from SAP: the same goods, the same quantity, the same price.",
        "If everything matches, the invoice goes on by itself. A person sees the differences and decides.",
        "Only then does a program post the invoice in SAP, through its API, as if an accountant had entered it.",
        "SAP puts it in the payment proposal by its due date.",
        "The order to the bank leaves once an authorised person signs it. AI has no access to payments.",
      ],
    },
  },
} satisfies Record<string, SystemDiagram>;

export type SystemId = keyof typeof systems;
