type Entry = [slug: string, name: string, problem: string, approach: string, outcome: string];

export const projectGroups: { title: string; entries: Entry[] }[] = [
  { title: "Poslovne aplikacije", entries: [
    ["tokos-admin-panel", "Tokos · Administracija prodavnice", "Operateri moraju da prate proizvode, kategorije i porudžbine na jednom mestu.", "Administracija u Next.js-u i servis u Go-u za ažuriranja preko WebSocket-a.", "Nove porudžbine i izmene proizvoda prikazuju se bez ručnog osvežavanja."],
    ["toy_store", "Univerzitetska onlajn prodavnica", "Kupovina treba da ima jasan tok i kad deo podataka o proizvodima nije dostupan.", "Studentski projekat istražuje katalog, porudžbine i ponašanje pri grešci.", "Projekat daje mesto za probu alternativnih tokova kupovine."],
    ["cross-shop", "cross-shop", "Pretraga više prodavnica traži ponavljanje istog upita.", "SearchApi vraća rezultate iz Amazon-a, eBay-a i Shein-a kao strukturisane podatke.", "Jedan prikaz okuplja rezultate pretrage iz više prodavnica."],
    ["rootkit", "RootKit · Katalog biljaka", "Posetiocu treba način da pronađe i rezerviše biljke na svom jeziku.", "Prototip kataloga i asistenta za pretragu na srpskom i engleskom.", "Prototip prikazuje tok od najave dostupnosti do rezervacije."],
  ] },
  { title: "Skripte i obrada podataka", entries: [
    ["scout", "Scout", "Autorima zadataka treba pregled spojenih izmena koje mogu da posluže kao vežba.", "Lokalni alat pregledava spojene pull request-ove i izdvaja kandidate.", "Izbor kandidata dobija jasan početni korak i trag do izvora."],
    ["insightify", "Insightify", "Vlasniku sajta treba pregled dizajna, sadržaja i korisničkog iskustva.", "AI analiza uz servis za snimanje stranice i poseban red pozadinskih poslova.", "Glavna aplikacija je privatna. Tehnički rad prikazan je kroz javne prateće servise."],
    ["pgpkeytypedetector", "PGPKeyTypeDetector", "Tip PGP ključa treba prepoznati pre obrade fajla.", "Mali Go alat za identifikaciju tipa ključa.", "Tip je dostupan iz komandne linije za dalju obradu."],
  ] },
  { title: "AI i automatizacija", entries: [
    ["doc-intake", "Doc Intake", "Podatke iz PDF-ova i skenova treba proveriti pre uvoza u poslovni sistem.", "Ekstrakcija, red za ljudski pregled i predaja nacrta kao posebni koraci.", "Projekat dokumentuje tok i proveru tačnosti, uz status u arhivi."],
    ["odoo-copilot", "Odoo Copilot", "Zaposlenima trebaju odgovori iz Odoo-a i kontrola nad izmenama.", "MCP servis i asistent sa čitanjem podataka i ljudskim odobrenjem pre upisa.", "Probna implementacija za demo instancu."],
    ["evals", "Evaluacije", "Tim treba da vidi koje primere model rešava pre objave izmena.", "Zajedničke metrike, CI provere i istorija rezultata.", "Prolazni i neuspešni rezultati dostupni su u arhivi."],
    ["snapsyncai", "SnapSyncAi", "Česte obrade fotografija mogu da traže više nepovezanih alata.", "Istraživanje obrade slika uz AI iz pregledača.", "Privatni projekat."],
  ] },
  { title: "Infrastruktura i privatnost", entries: [
    ["platform", "Platforma", "Odvojeni demoi ponavljaju sličan rad oko objave, pristupa modelu i praćenja izvršavanja.", "Zajedničke komponente za CI, ograničenja upotrebe, pristup modelu i telemetriju.", "Komponente dele isti pristup isporuci i nadzoru."],
    ["incident-agent", "Incident Agent", "Tragovi problema mogu biti razdvojeni između metrika, logova i tragova zahteva.", "Projekat istražuje povezivanje dokaza o probnim incidentima.", "Status razvoja i obim probe opisani su u dokumentaciji."],
    ["http-proxy", "HTTP-Proxy", "Učenje mrežnog rutiranja zahteva primer sa vidljivim ulogama svakog čvora.", "Mali C++ projekat usmerava HTTP kroz više proksi čvorova.", "Testovi pokrivaju više dužina lanca."],
    ["micro-http-server", "micro-http-server", "Rad sa TCP konekcijama teže se uči kroz veliki veb okvir.", "Mali C primeri za DNS upit, sokete i više konekcija.", "Primeri pokrivaju životni ciklus konekcije i paralelne klijente."],
    ["server-client-communication", "Server-Client-Communication", "Potreban je jednostavan primer dvosmerne TCP komunikacije.", "C klijent i server naizmenično razmenjuju poruke.", "Vežba prikazuje tok poruka na jednoj vezi."],
    ["password-manager", "Password-Manager", "Lozinke treba čuvati i koristiti sa odobrenih uređaja.", "Terminalski menadžer lozinki u C++-u sa šifrovanim zapisima.", "Projekat pokriva dodavanje uređaja, rotaciju ključeva i testove."],
    ["mindlockr", "MindLockr", "Osetljive beleške treba da ostanu na računaru korisnika.", "Lokalni desktop trezor u Go-u i React-u.", "Korisnik bira fasciklu u kojoj se čuvaju šifrovani podaci."],
  ] },
  { title: "Veb i prototipi", entries: [
    ["site", "bok1c4.com · Portfolio", "Posetioci treba da na jednom mestu nađu biografiju, zapise i poreklo tvrdnji o radu.", "Statički Next.js sajt sa dokumentacijom i rezultatima vezanim za verziju izvora.", "Blog, CV i javna projektna arhiva dostupni su kroz portfolio."],
    ["fp-arena", "Arena", "Nepromenljivo stanje igre treba isprobati kroz ponavljanje i premotavanje toka.", "Studentska igra u JavaScript-u sa funkcionalnim ECS sistemom.", "Prototip prikazuje kako se od zapisa komandi ponavlja tok igre."],
  ] },
];

export const localizedProjects = projectGroups.flatMap(({ entries }) => entries);
