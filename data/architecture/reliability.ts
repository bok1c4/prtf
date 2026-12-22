import type { Language } from "../locale";
import type { Scenario } from "./types";

const sr: Scenario = {
  title: "Usporena baza i pad spoljnog servisa",
  problem: "Portal obrađuje zahteve i pozadinske poslove. U probnom okruženju pratimo gde zahtev čeka i šta se događa kad jedna zavisnost prestane da radi.",
  phases: [
    {
      title: "Dogovaramo šta sistem mora da isporuči",
      caption: "Čitanje izveštaja i isporuka obaveštenja imaju različite rokove i posledice.",
      decisionTitle: "Šta sme da sačeka?",
      decision: "Izveštaj ima vremenski budžet. Kad sveži podaci kasne, portal može da prikaže prethodni izveštaj sa vremenom osvežavanja. Obaveštenje se čuva kao posao dok ne bude poslato.",
      artifactLabel: "Kriterijum prihvatanja",
      artifact: "Korisnik vidi stvarno stanje izveštaja ili posla, uključujući privremeni zastoj.",
      nodes: [
        { kind: "Korisnik", name: "Portal", detail: "Otvara izveštaj ili pokreće radnju koja šalje obaveštenje." },
        { kind: "Serverski API", name: "Vremenski budžet", detail: "Ograničava koliko zahtev čeka i vraća odgovarajući status." },
        { kind: "Podaci", name: "Izveštaj", detail: "Svaki prikaz ima poznato vreme poslednjeg osvežavanja." },
        { kind: "Pozadinski rad", name: "Obaveštenje", detail: "Posao može da se nastavi posle prekida." },
      ],
    },
    {
      title: "Razdvajamo brzi odgovor i pozadinski rad",
      caption: "Dijagram pokazuje koje zavisnosti su u putanji zahteva, a koje može da preuzme radnik.",
      decisionTitle: "Gde postavljamo granice?",
      decision: "Čitanje ima ograničeno čekanje na bazu. Slanje ide kroz trajan red poslova sa ograničenim brojem pokušaja. Portal može da prikaže status i dok spoljni servis ne radi.",
      artifactLabel: "Dizajn",
      artifact: "Mapa zavisnosti i pravila ponašanja za spor izveštaj i privremeno nedostupnu isporuku.",
      nodes: [
        { kind: "Interfejs", name: "Portal", detail: "Prikazuje svežinu izveštaja i stanje slanja." },
        { kind: "Aplikacija", name: "API", detail: "Čita izveštaj i trajno evidentira zahtev za slanje." },
        { kind: "Zavisnost", name: "Baza", detail: "Čuva izveštaj, status i red poslova." },
        { kind: "Odvojeni tok", name: "Radnik i pružalac", detail: "Preuzima posao iz reda i šalje obaveštenje.", separate: true },
      ],
    },
    {
      title: "Pratimo čekanje po koracima",
      caption: "Merenja moraju da razlikuju čekanje na konekciju, izvršavanje SQL-a i poziv drugom servisu.",
      decisionTitle: "Kako razdvajamo uzrok i posledice?",
      decision: "Dugi upiti mogu kasnije da popune konekcije. Pad pružaoca prvo se vidi na njegovom pozivu, a zatim kroz starost poslova u redu. Gledamo redosled rasta metrika.",
      artifactLabel: "Merne tačke",
      artifact: "Trajanje SQL-a, čekanje na konekciju, vreme poziva pružaoca i starost poslova.",
      nodes: [
        { kind: "Merenje", name: "Obrada u API-ju", detail: "Vreme aplikacionog koda bez čekanja na zavisnosti." },
        { kind: "Merenje", name: "Čekanje na konekciju", detail: "Koliko dugo zahtev čeka slobodnu konekciju." },
        { kind: "Merenje", name: "SQL upit", detail: "Trajanje upita odvojeno od čekanja na konekciju." },
        { kind: "Odvojeni tok", name: "Poziv pružaocu", detail: "Zasebno merimo vreme, greške i ponavljanja radnika.", separate: true },
      ],
    },
    {
      title: "Uvodimo grešku i pratimo oporavak",
      caption: "Prvo beležimo normalno stanje, zatim menjamo jednu zavisnost.",
      decisionTitle: "Šta proveravamo posle oporavka?",
      decision: "Upoređujemo merenja sa početnim stanjem, pratimo pražnjenje reda i proveravamo da li posao zadržava isti identifikator pri ponavljanju.",
      artifactLabel: "Uslov za puštanje",
      artifact: "Vreme se vraća na uobičajen nivo. Poslovi se završavaju bez duplih upisa ili slanja.",
      nodes: [
        { kind: "Priprema", name: "Početno merenje", detail: "Merimo isti tok pri uobičajenom radu." },
        { kind: "Proba", name: "Jedna zavisnost otkazuje", detail: "Usporimo SQL ili prekinemo pozive pružaocu." },
        { kind: "Provera", name: "Usko grlo", detail: "Tražimo prvu metriku koja odstupi, uz posledice na korisnika." },
        { kind: "Oporavak", name: "Ponovno merenje", detail: "Vratimo zavisnost i proverimo da li se posao završio jednom." },
      ],
      tests: ["Spor SQL se vidi pre rasta čekanja na konekciju.", "Zastoj pružaoca ne zaustavlja prijem novih poslova.", "Posle oporavka red se prazni uz stabilne ključeve poslova."],
    },
  ],
  edgeCases: [
    {
      label: "Baza uspori",
      input: "Izveštaj počne da čeka posle promene obima podataka. Korisniku treba da ostane jasan status dok tim traži uzrok.",
      rule: "Merimo SQL i čekanje na konekciju odvojeno. Ograničimo čekanje i prikažemo prethodni izveštaj uz vreme osvežavanja dok popravljamo spor upit.",
      check: "Uspori upit u simulatoru i prati koja metrika prva poraste. Zatim pokreni oporavak i uporedi oba vremena sa početnim merenjem.",
      reliability: {
        trigger: "Simuliraj usporenje baze",
        caption: "Primer trajanja jednog zahteva za izveštaj. Vrednosti su simulirane.",
        metrics: ["Obrada u API-ju", "Čekanje na konekciju", "SQL upit"],
        readings: [
          { latency: [24, 8, 62], diagnosis: "Nema primetnog čekanja na konekciju.", userImpact: "Portal prikazuje svež izveštaj.", operation: "Ovo je početno merenje." },
          { latency: [26, 430, 780], hotspot: 2, diagnosis: "Prvo raste trajanje SQL upita. Zauzete konekcije zatim stvaraju dodatno čekanje.", userImpact: "Portal prikazuje prethodni izveštaj i vreme poslednjeg osvežavanja.", operation: "Pregledamo plan sporog upita, zaključavanja i upotrebu indeksa. Ograničavamo čekanje novih zahteva." },
          { latency: [25, 12, 74], diagnosis: "SQL se vratio blizu početnog trajanja i čekanje na konekciju opada.", userImpact: "Portal ponovo prikazuje svež izveštaj.", operation: "Ponovimo merenje na istom opterećenju i proverimo da osvežavanje završava u dogovorenom roku." },
        ],
      },
    },
    {
      label: "Spoljni servis padne",
      input: "Spoljni pružalac obaveštenja prestane da odgovara dok korisnici i dalje pokreću radnje u portalu.",
      rule: "API potvrdi prijem tek posle trajnog upisa posla. Radnik ograniči vreme poziva i ponavlja neuspešan posao sa rastućim razmakom i istim identifikatorom.",
      check: "Prekini servis u simulatoru. Proveri koje vreme prvo raste, da li prijem ostaje dostupan i da li se red prazni posle oporavka.",
      reliability: {
        trigger: "Simuliraj pad servisa",
        caption: "API prijem i pokušaj isporuke su dva odvojena koraka. Trajanja su simulirana.",
        metrics: ["Prijem u API-ju", "Upis posla u bazu", "Poziv spoljnom servisu"],
        readings: [
          { latency: [34, 15, 110], diagnosis: "Red se obrađuje uobičajenom brzinom.", userImpact: "Portal potvrđuje prijem, a obaveštenje se šalje.", operation: "Red je prazan. Radnik beleži uspeh po identifikatoru posla." },
          { latency: [35, 17, 1500], hotspot: 2, diagnosis: "Poziv pružaocu dostiže rok. Prijem u API-ju je stabilan, a red raste na 24 posla.", userImpact: "Portal prikazuje da je zahtev primljen i obaveštenje čeka.", operation: "Radnik napravi odloženi ponovni pokušaj. Posao ostaje zabeležen sa istim identifikatorom." },
          { latency: [34, 16, 125], diagnosis: "Pružalac ponovo odgovara, a red je posle obrade na nuli.", userImpact: "Obaveštenje je poslato jednom.", operation: "Radnik obrađuje zaostatak kontrolisanom brzinom. Poredi potvrđena slanja sa identifikatorima poslova." },
        ],
      },
    },
  ],
  diagrams: [
    { title: "Put zahteva i posla", caption: "Dva toka sa zajedničkim trajnim zapisom.", steps: [
      ["Čitanje", "Portal, API, upit za izveštaj"], ["Slanje", "API, red, radnik, spoljni servis"], ["Evidencija", "Status i identifikator za svaki posao"],
    ], note: "Za svaki tok beležimo trajanje zavisnosti odvojeno od aplikacije." },
    { title: "Odgovornosti i granice", caption: "Svaki deo ima preciznu ulogu pri zastoju.", steps: [
      ["Portal", "Prikazuje svežinu i stanje slanja"], ["API i baza", "Ograničava čekanje i trajno čuva posao"], ["Radnik", "Ponovo pokušava slanje i beleži ishod"],
    ], note: "Potvrda prijema znači da je posao sačuvan, a isporuka ima poseban status." },
    { title: "Oporavak od zastoja", caption: "Redosled kojim proveravamo povratak sistema.", steps: [
      ["Prvo", "Vraćamo zavisnost i merimo vreme odgovora"], ["Zatim", "Puštamo radnike da obrade zaostatak"], ["Provera", "Poredimo stvarne ishode sa evidencijom poslova"],
    ], note: "Radnik zadržava isti ključ posla pri ponavljanju da se ranije potvrđen rezultat ne ponovi." },
  ],
};

const en: Scenario = {
  title: "Database slowdown and external service failure",
  problem: "A portal serves reports and runs background jobs. In staging, we trace where work waits and what happens when a dependency stops responding.",
  phases: [
    {
      title: "Define what each part must deliver",
      caption: "Report reads and notification delivery have different deadlines and failure modes.",
      decisionTitle: "What can wait?",
      decision: "Report reads have a time budget. The portal can show the last available report with its refresh time. Notifications stay in a durable job queue.",
      artifactLabel: "Acceptance criterion",
      artifact: "The user can see the real report or delivery state, including a temporary delay.",
      nodes: [
        { kind: "User", name: "Portal", detail: "Open a report or start an action that requires a notification." },
        { kind: "API", name: "Time budget", detail: "Limit how long a request waits and return an appropriate status." },
        { kind: "Data", name: "Report", detail: "Every report carries its last refresh time." },
        { kind: "Background work", name: "Notification", detail: "A durable job can resume after a failure." },
      ],
    },
    {
      title: "Separate the fast response from background work",
      caption: "The diagram distinguishes request-path dependencies from work a background worker can take over.",
      decisionTitle: "Where do we set limits?",
      decision: "Set a timeout on database reads. Put notification work in a durable queue with bounded retries. The portal can still show status while delivery is down.",
      artifactLabel: "Design",
      artifact: "A dependency map and rules for slow reports and temporarily unavailable delivery.",
      nodes: [
        { kind: "Interface", name: "Portal", detail: "Shows report freshness and delivery state." },
        { kind: "Application", name: "API", detail: "Reads the report and durably records the delivery job." },
        { kind: "Dependency", name: "Database", detail: "Stores the report, status and job queue." },
        { kind: "Separate path", name: "Worker and provider", detail: "Picks up queued jobs and sends notifications.", separate: true },
      ],
    },
    {
      title: "Measure wait time by stage",
      caption: "Separate time waiting for a connection, running SQL and calling an external service.",
      decisionTitle: "How do we separate cause from symptoms?",
      decision: "Slow queries can eventually exhaust the connection pool. A provider failure shows up at the external call first and later in queue age. Check which metric moves first.",
      artifactLabel: "Measurements",
      artifact: "SQL duration, connection wait, external call time and queue age.",
      nodes: [
        { kind: "Measure", name: "API processing", detail: "Application time excluding waits on dependencies." },
        { kind: "Measure", name: "Connection wait", detail: "How long a request waits for a free connection." },
        { kind: "Measure", name: "SQL query", detail: "Query execution time measured separately from pool wait." },
        { kind: "Separate path", name: "Provider call", detail: "Measure worker latency, failures and retries separately.", separate: true },
      ],
    },
    {
      title: "Inject a failure and watch recovery",
      caption: "Capture a baseline, then change one dependency.",
      decisionTitle: "What do we check after recovery?",
      decision: "Compare the new trace to the baseline, check that the queue drains and verify that retries keep the same job ID.",
      artifactLabel: "Release criterion",
      artifact: "Latency returns to its normal range and jobs finish without repeated writes or deliveries.",
      nodes: [
        { kind: "Setup", name: "Baseline", detail: "Measure the same workflow during normal operation." },
        { kind: "Exercise", name: "One dependency fails", detail: "Slow a SQL query or interrupt provider calls." },
        { kind: "Check", name: "Bottleneck", detail: "Find the first metric to change and the user impact." },
        { kind: "Recovery", name: "Measure again", detail: "Restore the dependency and verify that work completed once." },
      ],
      tests: ["Slow SQL appears before connection wait increases.", "A provider outage does not block intake.", "After recovery the queue drains with stable job IDs."],
    },
  ],
  edgeCases: [
    {
      label: "Database slowdown",
      input: "Report reads slow down as the data grows. The user needs a clear status while the team investigates.",
      rule: "Measure SQL time and connection wait separately. Bound the wait and show the previous report with its refresh time while the slow query is addressed.",
      check: "Slow the query in the simulation and see which metric rises first. Then recover and compare both readings with the baseline.",
      reliability: {
        trigger: "Simulate database slowdown",
        caption: "Example timings for one report request. The measurements are simulated.",
        metrics: ["API processing", "Connection wait", "SQL query"],
        readings: [
          { latency: [24, 8, 62], diagnosis: "There is no material connection wait.", userImpact: "The portal shows a fresh report.", operation: "This is the baseline." },
          { latency: [26, 430, 780], hotspot: 2, diagnosis: "The SQL query slows first. Busy connections then add a second wait.", userImpact: "The portal shows the previous report with its last refresh time.", operation: "Review the slow query's plan, locks and indexes. Bound the wait for new requests." },
          { latency: [25, 12, 74], diagnosis: "SQL is close to baseline again and connection waits have dropped.", userImpact: "The portal shows a fresh report again.", operation: "Measure again under the same load and verify that refresh meets the agreed deadline." },
        ],
      },
    },
    {
      label: "External service outage",
      input: "The notification provider stops responding while users continue to start actions in the portal.",
      rule: "Acknowledge intake after a durable job write. The worker times out calls and retries with backoff and the same job ID.",
      check: "Interrupt the service in the simulation. See which times rise first, check that intake stays available and watch the queue drain after recovery.",
      reliability: {
        trigger: "Simulate service outage",
        caption: "API intake and delivery are separate operations. The timings are simulated.",
        metrics: ["API intake", "Database job write", "External service call"],
        readings: [
          { latency: [34, 15, 110], diagnosis: "Jobs are delivered at their usual pace.", userImpact: "The portal acknowledges intake and the notification is sent.", operation: "The queue is empty. The worker records delivery under the job ID." },
          { latency: [35, 17, 1500], hotspot: 2, diagnosis: "The provider call reaches its deadline. API intake holds steady and the queue grows to 24 jobs.", userImpact: "The portal shows Accepted and Delivery pending.", operation: "The worker schedules a retry. The job remains recorded with the same ID." },
          { latency: [34, 16, 125], diagnosis: "The provider responds again and the queue has drained to zero.", userImpact: "The notification is delivered once.", operation: "The worker drains the backlog at a controlled rate and reconciles confirmed deliveries with job IDs." },
        ],
      },
    },
  ],
  diagrams: [
    { title: "Request and job paths", caption: "Two paths sharing a durable record.", steps: [
      ["Read", "Portal, API, report query"], ["Delivery", "API, queue, worker, external provider"], ["Record", "Status and a stable ID for each job"],
    ], note: "For each path, measure time in dependencies separately from application code." },
    { title: "Responsibilities and limits", caption: "Each component has a role when a dependency slows down.", steps: [
      ["Portal", "Shows data freshness and delivery state"], ["API and database", "Bound waits and persist jobs"], ["Worker", "Retries delivery and records the result"],
    ], note: "An intake confirmation means the job was saved. Delivery has its own status." },
    { title: "Recover after the outage", caption: "Check the order in which the system returns to service.", steps: [
      ["First", "Restore the dependency and measure response time"], ["Then", "Let workers drain the backlog"], ["Verify", "Reconcile results with the job records"],
    ], note: "A retry retains the job key so a confirmed delivery is not repeated." },
  ],
};

export function reliabilityArchitecture(language: Language): Scenario {
  return language === "sr" ? sr : en;
}
