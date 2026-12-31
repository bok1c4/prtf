import type { ArchitectureId } from "./architecture/types";
import type { SystemId } from "./architecture/systems";

type Section = {
  title: string;
  paragraphs: string[];
  flow?: string[];
  architecture?: ArchitectureId;
  architectureComparison?: true;
  privateAiComparison?: true;
  budgetComparison?: true;
  designWorkflow?: true;
  moneroWorkflow?: true;
  messagingComparison?: true;
  grapheneProfiles?: true;
  supplierWorkflow?: true;
  invoiceWorkflow?: true;
  calendarReminderWorkflow?: true;
  inventoryIntegration?: true;
  pullRequestReview?: true;
  notesFilter?: true;
  /** System diagrams drawn after the section's text. */
  systems?: SystemId[];
  solutions?: { title: string; detail: string; anchor?: string; href?: string }[];
  relatedArticle?: { slug: string; label: string };
};
type Source = { label: string; url: string };
export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  sections: Section[];
  sources?: Source[];
  project?: { label: string; href: string };
};

export const journal: Article[] = [
  {
    slug: "web-ili-mobilna-aplikacija",
    category: "Poslovne aplikacije",
    title: "Sajt, veb aplikacija ili mobilna aplikacija?",
    description: "Tri praktična primera: zakazivanje treninga, portal za servis računara i radni nalozi na terenu.",
    sections: [
      { title: "Sajt · Trener koji zakazuje preko poruka", architecture: "web", flow: ["Pogledaj ponudu", "Izaberi termin", "Dobij potvrdu"], paragraphs: [
        "Klijent na telefonu vidi vrste treninga, cenu i slobodne termine. Trener dobija rezervaciju u postojećem kalendaru i može da oslobodi termin ako klijent otkaže. Square Appointments je javni primer zakazivanja koje može da radi samostalno ili u okviru sajta.",
        "Za prvu verziju pravimo responzivan sajt u Astrou i povezujemo kalendar ili platformu za rezervacije koju trener može da održava. Pre objave probamo rezervaciju, otkazivanje i dva pokušaja zakazivanja istog termina. Ako trener kasnije želi praćenje paketa i napretka, to planiramo kao sledeću celinu.",
      ] },
      { title: "Veb aplikacija · Portal za servis računara", architecture: "app", relatedArticle: { slug: "monolit-ili-mikroservisi", label: "Povezano · Isti portal kao monolit ili mikroservis" }, flow: ["Prijem uređaja", "Odobrenje ponude", "Obaveštenje za preuzimanje"], paragraphs: [
        "Na prijemu se otvara radni nalog. Serviser upisuje dijagnozu i ponudu, kupac preko linka vidi odgovor na pitanje „Da li je gotovo?“ i može da odobri cenu popravke. Na kraju servis označi uređaj spremnim za preuzimanje.",
        "Prva verzija može da koristi React ili Next.js za ekrane, serverski API za pravila i PostgreSQL za naloge i istoriju izmena. Dogovaramo šta vidi kupac, a šta tim. Proveravamo da link otvara samo odgovarajući nalog i da promena ponude traži novo odobrenje.",
      ] },
      { title: "Mobilna aplikacija · Održavanje opreme na terenu", flow: ["Otvori nalog", "Zabeleži stanje i fotografiju", "Pošalji izveštaj"], paragraphs: [
        "Tehničar u podrumu bez signala otvara ranije preuzet nalog, slika stanje i beleži šta je zamenio. Kancelarija vidi izveštaj kada uređaj ponovo dobije vezu. Odoo Field Service je javni primer radnih listova za terenske intervencije.",
        "Za zajedničku iOS i Android aplikaciju možemo da koristimo React Native i Expo, kameru uređaja i SQLite za lokalne nacrte. Na stvarnom telefonu proveravamo prekid veze tokom slanja, ponovno slanje i izmene istog naloga sa dva uređaja. Ako posao uglavnom teče iz pregledača, proveravamo da li instalabilna veb aplikacija (PWA) pokriva potrebne funkcije.",
      ] },
    ],
    sources: [
      { label: "Square Appointments: zakazivanje sa sajta", url: "https://squareup.com/help/us/en/article/5355-set-up-online-booking-with-square-appointments" },
      { label: "Astro: stranice sajta", url: "https://docs.astro.build/en/basics/astro-pages/" },
      { label: "Next.js: serverski API", url: "https://nextjs.org/docs/app/getting-started/route-handlers" },
      { label: "Odoo: radni listovi za terenske intervencije", url: "https://www.odoo.com/documentation/20.0/applications/services/field_service/worksheet.html" },
      { label: "Expo: kamera", url: "https://docs.expo.dev/versions/latest/sdk/camera/" },
      { label: "Expo: lokalna SQLite baza", url: "https://docs.expo.dev/versions/latest/sdk/sqlite/" },
      { label: "MDN: instalabilne veb aplikacije", url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps" },
    ],
  },
  {
    slug: "erp-banka-distributeri-logistika",
    category: "Poslovne aplikacije",
    title: "Kako se ERP povezuje sa bankom, distributerima i logistikom?",
    description: "Mapa jednog SAP sistema i svega oko njega: šta teče između njih, kojim kanalom, i gde AI pomaže, a čovek odobrava.",
    sections: [
      { title: "Šta je zapravo povezano?", systems: ["erpMap"], paragraphs: [
        "Uzmimo veleprodaju koja posao vodi u SAP S/4HANA. Porudžbine stižu od distributera, roba ide preko prevoznika, novac preko banke, a fakture dobavljača kroz SEF ili kao PDF. ERP je u sredini, ali većina posla se dešava na njegovim ivicama.",
        "Dijagram ispod je mapa tog sistema. Svaka linija je jedna integracija: ima svoj format, svoj kanal i svoj način da zakaže.",
      ], solutions: [
        { title: "Distributeri", detail: "šalju porudžbine kao EDI poruke ili kroz portal. Prevodilac ih pretvara u porudžbinu u SAP-u." },
        { title: "Prevoznici", detail: "dobijaju nalog za preuzimanje i vraćaju status isporuke." },
        { title: "Banka", detail: "izvodi stižu kao camt.053, a nalozi za plaćanje odlaze kao pain.001." },
        { title: "Dobavljači", detail: "fakture stižu kroz SEF ili kao PDF. AI čita polja, a razlike odobrava čovek." },
        { title: "HR", detail: "obračun zarada stiže u finansije kao knjiženje, bez ličnih podataka koji tamo ne trebaju." },
      ] },
      { title: "Zašto integracioni sloj, a ne direktne veze?", paragraphs: [
        "Spoljni sistem nikad ne upisuje pravo u bazu ERP-a. Sve ide kroz dokumentovane API-je, a između stoji sloj koji prevodi formate, pamti svaku poruku i ponavlja slanje kad druga strana ne odgovara.",
        "Tako nadogradnja SAP-a ne ruši veze. Kad banka promeni format, menja se jedan prevodilac, a ne ceo sistem.",
      ], solutions: [
        { title: "Svaka poruka ima trag", detail: "vidi se kad je stigla, šta je postala u ERP-u i ko ju je odobrio." },
        { title: "Ponavljanje bez duplikata", detail: "ista poruka poslata dva puta pravi jednu porudžbinu, a ne dve." },
        { title: "Greška ide čoveku", detail: "poruka koja ne prođe proveru čeka u redu sa razlogom, umesto da nestane." },
      ] },
      { title: "Gde AI pomaže, a gde čovek odlučuje?", systems: ["erpInvoice"], paragraphs: [
        "AI je dobar u čitanju dokumenata. Poređenje sa narudžbenicom i prijemom robe rade obična pravila, a o novcu odlučuje čovek. Zato AI predlaže polja, a razlike i plaćanje potvrđuje čovek.",
        "AI ovde nikad ne poziva SAP. SAP-ova pravila ne dozvoljavaju da se njegovi API-ji koriste sa AI sistemima koji sami biraju i izvršavaju nizove poziva, osim kroz puteve koje je SAP za to predvideo. Zato poziv šalje običan program, uvek istim redom, tek pošto čovek odobri.",
        "Isti oblik važi za izvode banke i za porudžbine koje stižu mejlom: dokument ulazi, AI predlaže, čovek odobrava, a rezultat upisuje program kroz API ERP-a.",
      ], relatedArticle: { slug: "n8n-ai-workflow", label: "Povezano · Šta možemo da automatizujemo" } },
      { title: "Na čemu se ovakav primer pravi?", paragraphs: [
        "Ovo je prikaz pristupa, a ne opis projekta kod klijenta. SAP S/4HANA je licenciran sistem, ali su njegovi API-ji javno dokumentovani, a probno okruženje za njih je besplatno i služi samo za probu. Radni primer se zato pravi prema lažnom SAP servisu sa istim API-jima i izmišljenim podacima.",
        "Isti obrazac važi za svaki ERP sa dokumentovanim API-jem. U svom radu ga primenjujem na Odoo: Doc Intake pretvara ulazni račun u nacrt u Odoo-u, a osoba ga pregleda pre nego što išta ode dalje. Dizajn je završen, a prvi deo je u izradi.",
      ], solutions: [
        { title: "Doc Intake", href: "/sr/projects/doc-intake", detail: "Stranica projekta i trenutna faza." },
      ] },
    ],
    sources: [
      { label: "SAP: šta je SAP Business Accelerator Hub", url: "https://help.sap.com/docs/business-accelerator-hub/sap-business-accelerator-hub/what-is-sap-business-accelerator-hub" },
      { label: "SAP: isprobavanje API-ja u probnom okruženju", url: "https://help.sap.com/docs/business-accelerator-hub/sap-business-accelerator-hub/trying-out-apis-in-sandbox-environment" },
      { label: "SAP: pravila za korišćenje API-ja", url: "https://help.sap.com/doc/sap-api-policy/latest/en-US/API_Policy_latest.pdf" },
      { label: "SAP: EDI i IDoc interfejs u prodaji", url: "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/3854b753128eb44ce10000000a174cb4.html" },
      { label: "SAP Multi-Bank Connectivity: poruke koje se obrađuju automatski", url: "https://help.sap.com/docs/SAP_S4HANA_CLOUD/b8e68a90bfff4ff0906d5db5342bdece/aed382d64352443b987e43d91e001da6.html" },
      { label: "ISO 20022: definicije poruka", url: "https://www.iso20022.org/iso-20022-message-definitions" },
      { label: "SAP: knjiženje zarada iz SuccessFactors Employee Central Payroll", url: "https://help.sap.com/docs/SAP_S4HANA_CLOUD/6b39bd1d0e5e4099a5b65d835c29c696/25d820f179854df1ac53c0dd50fb1c12.html" },
      { label: "Sistem e-faktura: specifikacija API-ja", url: "https://www.efaktura.gov.rs/tekst/368/specifikacija-aplikativnog-interfejsa-za-neposredan-pristup-sistemu-elektronskih-faktura.php" },
    ],
  },
  {
    slug: "ai-u-svakodnevnom-radu",
    category: "AI i automatizacija",
    title: "Gde AI stvarno štedi vreme?",
    description: "Primeri za podršku kupcima, sastanke i učenje, uz način da proverite koliko vam AI pomaže.",
    sections: [
      { title: "Firma · Od poruke kupca do nacrta odgovora", architecture: "ai", flow: ["Upit kupca", "Provera pravila i statusa", "Nacrt za operatera"], paragraphs: [
        "Kupac pita da li može da vrati proizvod. U ovom primeru povezujemo alat u kome tim već prima upite sa sistemom prodavnice. Operater dobija nacrt sa linkom do važeće politike povraćaja i statusom dostave, pa ga pregleda i odlučuje šta šalje.",
        "Počinjemo od jedne vrste upita i odobrenih izvora. Pristup podacima za pilot može da bude samo za čitanje. Merimo koliko minuta ode na jedan odgovor i koliko nacrta operateri menjaju, uključujući slučajeve kad podatak o porudžbini ili pravilo nedostaje.",
      ] },
      { title: "Sastanci · Ko je šta preuzeo?", flow: ["Dogovorena transkripcija", "Nacrt odluka i obaveza", "Potvrda učesnika"], paragraphs: [
        "Tim se dogovori o obradi pre snimanja. Iz transkripta izdvajamo odluke, ljude zadužene za zadatke i otvorena pitanja. Ko vodi sastanak proverava imena i rokove, pa potvrđene stavke šalje u alat za zadatke. Za poverljive sastanke biramo gde se transkript obrađuje i koliko dugo se čuva.",
        "U probnom radu upoređujemo nacrt sa sopstvenim beleškama sa nekoliko sastanaka. Posebno proveravamo slučajeve kada se pominje više datuma, kada rok ostane otvoren ili kada se iz razgovora samo naslućuje ko je zadužen.",
      ] },
      { title: "Učenje · Vežba iz sopstvenih beležaka", flow: ["Dodaj beleške", "Dobij pitanja za vežbu", "Proveri odgovor u materijalu"], paragraphs: [
        "Student unese beleške sa jednog predavanja i dobije pet pitanja za ponavljanje, uz odlomak na kojem se svako zasniva. Kad asistent nema dovoljno materijala za odgovor, to treba jasno da označi. Prvi test je kratka provera da pitanja zaista pokrivaju gradivo i da objašnjenje odgovara izvoru.",
      ] },
      { title: "Kako prelazimo od zadatka do integracije", paragraphs: [
        "U Kibnetu radimo kao softverski inženjeri i konsultanti uz tim klijenta. Prvo posmatramo kako ljudi danas završavaju stvaran zadatak. Zatim proveravamo šta postojeći alati mogu, pa biramo API, SDK, adapter za stariji sistem ili razvoj po meri. AI koristimo i za brži prototip i pripremu testova. Za uvođenje planiramo probni rad, proveru dozvola i proces odobravanja promena.",
      ] },
      { title: "Kada biramo API, lokalni AI ili rešenje po meri", paragraphs: [
        "Posmatrajmo isti zadatak: tim želi da iz novog dokumenta izvuče kratak sažetak i predloži sledeći korak. Izbor zavisi od toga gde dokument sme da se obradi, da li je sažetak dovoljan i šta se dešava ako pogrešimo.",
      ], solutions: [
        { title: "API kompanije Anthropic ili OpenAI", detail: "Ima smisla kada tim želi brzo da proba sažimanje ili izvlačenje polja, a obrada odobrenih podataka kod provajdera je dozvoljena. Isti uzorak isprobamo oba puta i uporedimo tačnost, vreme odgovora i trošak. Pre slanja proverimo uslove obrade i pošaljemo samo potreban odlomak." },
        { title: "Lokalni AI", detail: "Ima smisla kada dokument ili indeks mora da ostane na računaru ili u mreži firme. Na sopstvenoj opremi merimo koliko dobro model radi na stvarnim dokumentima i koliko prostora, memorije i održavanja traži." },
        { title: "Rešenje po meri", detail: "Ako iz sažetka treba da nastane zahtev za nabavku, razvijamo pravila za mapiranje polja, proveru dozvola, odobrenje i evidenciju upisa. Model može da pripremi nacrt. Aplikacija sprovodi pravila, a osoba odobrava radnju. Za precizno definisane provere, poput duplikata, dovoljan je kod." },
      ], relatedArticle: { slug: "privatni-ai", label: "Uporedi gde se obrađuju podaci za privatni AI" } },
      { title: "Šta smo naučili o osvežavanju baze znanja", paragraphs: [
        "Dok smo upoređivali revizije GitHub repozitorijuma, videli smo da nova revizija može da promeni link do izvora iako je tekst dokumenta ostao isti. Zato u planu za lokalnu bazu odvojeno čuvamo sadržaj i njegovu tačnu reviziju. Kolektor povlači izmene iz odobrenih izvora, pretraga pronalazi pasus i njegov link, a eventualni model može da sastavi odgovor iz tih odlomaka. Isti pregled promena može da posluži za nacrt blog beleške koju autor proverava pre objave.",
      ] },
      { title: "Iz mog rada · Pitanja i izmene u Odoo-u", flow: ["Pitanje običnim rečima", "Odgovor sa linkom do zapisa", "Predlog izmene", "Čovek odobrava"], paragraphs: [
        "„Koji kupci kasne sa plaćanjem?“ Odoo Copilot projektujem da na takvo pitanje odgovori iz podataka u Odoo-u i pokaže zapise iz kojih je odgovor nastao. Kad predloži izmenu, osoba vidi tačno šta će se promeniti pre nego što odobri. Model ne može sam da pokrene odobrenje.",
        "Drugi zadatak je fajl za uvoz koji Odoo odbija. Alat treba da pokrene Odoo-ovu proveru uvoza, objasni grešku, predloži ispravljen fajl i ponovo ga proveri. Projekat je u ranoj izradi, za probni Odoo sa izmišljenom firmom.",
      ], solutions: [
        { title: "Odoo Copilot", href: "/sr/projects/odoo-copilot", detail: "Stranica projekta i trenutna faza." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Povezano · Kako moji projekti rade zajedno" } },
    ],
    sources: [
      { label: "Open WebUI: odgovori uz pretragu dokumenata", url: "https://docs.openwebui.com/getting-started/essentials/" },
      { label: "Anthropic: Claude Messages API", url: "https://platform.claude.com/docs/en/api/messages" },
      { label: "OpenAI: strukturisani odgovori", url: "https://developers.openai.com/api/docs/guides/structured-outputs" },
    ],
  },
  {
    slug: "privatni-ai",
    category: "AI i automatizacija",
    title: "Privatni AI na računaru ili u firmi",
    description: "Šta lokalni asistent može da radi sa vašim beleškama i kako tim može da pretražuje interne procedure.",
    sections: [
      { title: "Za pojedinca · Beleške i transkripti na sopstvenom računaru", flow: ["Izaberi fasciklu", "Postavi pitanje", "Otvori izvor"], paragraphs: [
        "Samostalni konsultant može da pita „Šta sam obećao na prošlom sastanku?“ i dobije nacrt obaveza uz odlomak iz svojih beležaka. Student može da napravi pitanja za učenje iz materijala koji već ima. Za konsultaciju oko podešavanja ponesite nekoliko tipičnih dokumenata i pitanja.",
        "Jedna opcija je lokalni model kroz Ollama i interfejs poput Open WebUI. Na Mac mini-ju ili radnoj stanici proveravamo brzinu odgovora i da li model može da obradi tipičan dokument. Ako sadržaj treba da ostane na uređaju, proveravamo gde rade i pretraga, obrada dokumenata, transkripcija i dodaci.",
      ] },
      { title: "Za firmu · Asistent za interne procedure", flow: ["Prijava zaposlenog", "Pretraga dozvoljenih dokumenata", "Odgovor sa izvorom"], paragraphs: [
        "Zaposleni pita „Ko odobrava nabavku preko određenog iznosa?“ i dobije odgovor sa linkom do važeće procedure. Član finansijskog tima može da vidi dodatne izvore za svoju ulogu. Pozadinski posao povlači odobrene izmene i osvežava indeks, pa tim može da proveri koju verziju pravila asistent koristi.",
        "Pilot može da krene od jedne fascikle i jedne grupe korisnika. Dokumente indeksiramo za pretragu, odvojimo dozvole po ulozi i testiramo odgovor na pitanje za koje korisnik nema pristup izvoru. Tim dobija pregled šta je indeksirano, kada i gde se obrađuju pitanja i dokumenti.",
      ] },
      { title: "Sopstvena mašina ili iznajmljeni GPU?", privateAiComparison: true, paragraphs: [
        "Zahtevniji model prvo možemo da testiramo na iznajmljenom GPU-u sa odobrenim ili probnim podacima. Merimo vreme odgovora, memoriju i koliko zadataka prođe proveru. Obrada osam sati dnevno znači do 240 sati uključene instance u mesecu od 30 dana, uz moguće troškove skladišta i prenosa. Posle gašenja dostupnost istog tipa kartice zavisi od provajdera.",
        "Ako podaci treba da ostanu u mreži firme, biramo model i prateće servise koji mogu tamo da rade. Ako se koristi privatni cloud server ili iznajmljena grafička, unapred dogovaramo lokaciju, pristup, zadržavanje i brisanje podataka. Odluku o kupovini opreme donosimo posle merenja na stvarnom zadatku.",
      ] },
    ],
    sources: [
      { label: "Ollama: pretraga i priprema dokumenata za RAG", url: "https://docs.ollama.com/capabilities/embeddings" },
      { label: "Open WebUI: povezivanje lokalnog modela", url: "https://docs.openwebui.com/getting-started/quick-start/connect-a-provider/" },
      { label: "Open WebUI: rad bez interneta", url: "https://docs.openwebui.com/tutorials/maintenance/offline-mode/" },
      { label: "Apple Mac mini: tehničke specifikacije", url: "https://www.apple.com/mac-mini/specs/" },
      { label: "Runpod: dostupnost GPU-a posle gašenja instance", url: "https://docs.runpod.io/pods/troubleshooting/zero-gpus" },
    ],
  },
  {
    slug: "baza-znanja-u-beleskama",
    category: "AI i automatizacija",
    title: "Kako smo znanje studija složili u beleške koje čita i AI?",
    description: "Projekti, iskustvo, repozitorijumi i studio na jednom mestu, u običnim fajlovima na našem računaru.",
    sections: [
      { title: "Gde znanje male firme obično nestane", paragraphs: [
        "Odluka zašto je nešto urađeno baš tako ostane u prepisci. Stanje projekta je u repozitorijumu, opis usluga na sajtu, a ono što je klijent rekao u glavi onoga ko je vodio razgovor. Kad zatreba odgovor, traži se na pet mesta.",
        "Isto je bilo i kod nas. Zato smo sve što znamo o svom radu složili u jedan folder običnih tekstualnih fajlova, povezanih linkovima. Ovde opisujemo kako je složen, šta u njega ne ulazi i kako ga koristi AI asistent.",
      ] },
      { title: "Šta je u beležnici", systems: ["knowledgeNotes"], paragraphs: [
        "Koristimo Obsidian, program koji beleške čuva kao Markdown fajlove u folderu na disku. Te fajlove otvara bilo koji uređivač teksta, pa beleške ne zavise od jednog programa.",
        "Folder ima nekoliko celina: projekte, teme i alate koji ih povezuju, studio, razgovore sa klijentima i kratko znanje koje nam treba tokom razgovora. Dijagram pokazuje taj raspored: odakle znanje ulazi, kako se povezuje i čemu služi.",
      ] },
      { title: "Jedna beleška po projektu, ista svojstva", notesFilter: true, paragraphs: [
        "Svaki projekat ima belešku sa istim svojstvima na vrhu: kategorija, tip, status, vidljivost repozitorijuma i tehnologije. Veći projekat dobija i sekciju: kako izgleda, arhitekturu i šta smo iz njega izdvojili.",
        "Pošto su svojstva ista, beleške mogu da se gledaju kao tabela: svi aktivni projekti, sav rad za klijente ili sve što koristi istu bazu. Tabela je samo pogled na fajlove, pa nema posebne baze koju treba održavati.",
      ] },
      { title: "Odakle je svaka tvrdnja", flow: ["Pročitaj repozitorijum", "Sažmi u belešku", "Navedi izvore", "Čovek pregleda"], paragraphs: [
        "Beleška ne prepisuje repozitorijum. U nekoliko rečenica kaže čime se projekat bavi i u kom je stanju, a na dnu navodi fajlove iz kojih je to pročitano. Kad se repozitorijum promeni, znamo šta treba ponovo pročitati.",
        "Isto važi i za ostalo. Radni put je u beleške prepisan iz CV-ja na ovom sajtu, a opis studija iz tekstova na sajtu studija. Beleška je mesto gde se stvari nalaze, a izvor ostaje tamo gde je i bio.",
      ] },
      { title: "Teme i alati povezuju projekte", paragraphs: [
        "Beleška projekta linkuje teme kojih se dotiče i alate kojima je pravljena. Tema i alat su takođe beleške, i svaka ima spisak mesta na kojima se javlja.",
        "Tako pitanje „gde smo sve radili sa ovom bazom?“ ili „šta smo naučili o prenosu podataka?“ ima odgovor na jednoj strani, sa linkovima do projekata. Te spiskove pravi skripta iz postojećih linkova, pa ih posle veće izmene treba napraviti ponovo.",
      ] },
      { title: "Lekcija ima pet polja", paragraphs: [
        "Najkorisniji deo sekcije je beleška o tome šta smo iz projekta izdvojili. Svaka lekcija u njoj ima istih pet polja.",
        "Poslednje polje kaže šta sme na blog. Lekcija označena sa „da“ može da postane članak. Iz one označene sa „samo uopšteno“ uzimamo pouku, bez detalja o klijentu.",
      ], solutions: [
        { title: "Šta se desilo", detail: "činjenice, bez tumačenja." },
        { title: "Šta smo naučili", detail: "jedna ili dve rečenice koje važe i za sledeći projekat." },
        { title: "Tema", detail: "link do teme, da lekcija ne ostane vezana za jedan projekat." },
        { title: "Izvor", detail: "fajl ili dokument u kom to piše." },
        { title: "Za javni sadržaj", detail: "da, samo uopšteno ili ne." },
      ] },
      { title: "Nacrt dok ga čovek ne pročita", paragraphs: [
        "Većinu beleški je iz repozitorijuma napisao AI asistent. Zato svaka takva beleška nosi oznaku da je nacrt i ko ju je napisao, sve dok je ne pročitamo.",
        "Oznaka menja način na koji beleške koristimo. Nacrt je dobar za snalaženje: brzo kaže gde šta stoji. Pre nego što nešto iz njega kažemo klijentu ili objavimo, proverimo to u izvoru koji beleška navodi.",
        "Većina naših beleški je još nacrt, i tako ih i čitamo.",
      ] },
      { title: "Šta ne ulazi u beleške", paragraphs: [
        "Pravila su zapisana u fajlu u istom folderu, pa važe i za nas i za asistenta.",
        "Folder nema udaljeni repozitorijum. Istoriju izmena čuva Git na jednom računaru, automatski na svaki sat. Fajlove između naših uređaja prenosi Syncthing, direktno, bez čuvanja u oblaku.",
      ], solutions: [
        { title: "Lozinke i ključevi", detail: "nikad, ni u belešci ni u primeru." },
        { title: "Rad za klijente", detail: "beleška nosi upozorenje i ne ulazi u javni sadržaj bez naše izričite potvrde." },
        { title: "Imena osoba", detail: "u beleškama o drugim firmama stoji ime firme, bez imena ljudi." },
        { title: "Zapisi razgovora", detail: "piše ih samo alat za razgovore. Asistent ih čita, ali ih ne menja." },
        { title: "Javni repozitorijumi", detail: "iz beleški se u njih ništa ne upisuje." },
      ] },
      { title: "Kako je AI koristi, i šta ne sme", flow: ["Pročitaj beleške", "Predloži izmenu", "Čovek potvrdi", "Upiši"], paragraphs: [
        "Asistent radi nad istim fajlovima kao i mi. Nema posebnu bazu ni indeks: čita beleške koje mu zadatak traži i pravila iz foldera.",
        "Za poslove koji se ponavljaju imamo kratke komande. Jedna priprema razgovor sa klijentom na jednoj strani, sa beleškom uz svaku tvrdnju. Druga posle razgovora predlaže dopunu beleške klijenta i čeka potvrdu. Treća pravi nedeljni pregled, a četvrta predlaže gde da ide beleška koja je ostala nerazvrstana.",
        "Za razgovore smo napravili odvojen alat. On beleži šta je rečeno i na pitanje odgovara iz malog foldera sa opisom usluga i podsetnicima po temama. U tom folderu stoji samo ono što treba tokom razgovora, jer ceo ide uz svako pitanje.",
      ], relatedArticle: { slug: "beleznik-za-google-meet", label: "Povezano · Beležnik za Google Meet na našoj mašini" } },
      { title: "Primer · Firma od deset ljudi počinje sa tri foldera", flow: ["Napravi tri foldera", "Jedan šablon po folderu", "Zapiši pravila", "AI dodaj kasnije"], paragraphs: [
        "Uzmimo servis sa deset zaposlenih. Za početak su dovoljna tri foldera: poslovi, klijenti i procedure. Svaki dobija šablon sa nekoliko svojstava, na primer status, odgovorna osoba i datum poslednje izmene.",
        "Pravilo je jedno: beleška kaže odakle je podatak. Ponuda ostaje u programu za fakturisanje, a u belešci stoji link do nje i šta je dogovoreno. Tek kad beleške neko stvarno otvara, ima smisla dodati AI asistenta, sa pisanim pravilima šta sme da čita, a šta ne sme da menja.",
      ] },
      { title: "Gde su granice", paragraphs: [
        "Beleške zastarevaju. Sažetak repozitorijuma važi do sledeće veće izmene, a spiskovi po temama do sledećeg novog linka. Zato beleška nosi datum poslednje izmene i izvore, da se vidi koliko joj se može verovati.",
        "AI ubrzava pisanje, ali ne i proveru. Nacrt koji niko nije pročitao ostaje nacrt, koliko god uredno izgledao.",
        "Beležnica ne zamenjuje sistem u kom se posao vodi. Fakture, nalozi i kod ostaju tamo gde jesu. Beleške kažu gde šta stoji, zašto je tako odlučeno i šta smo iz toga naučili.",
      ], relatedArticle: { slug: "privatni-ai", label: "Povezano · Privatni AI na računaru ili u firmi" } },
    ],
    sources: [
      { label: "Obsidian: kako se čuvaju beleške", url: "https://obsidian.md/help/data-storage" },
      { label: "Obsidian: svojstva beleške", url: "https://obsidian.md/help/properties" },
      { label: "Obsidian: tabele nad beleškama", url: "https://obsidian.md/help/bases" },
      { label: "Obsidian: linkovi između beleški", url: "https://obsidian.md/help/links" },
      { label: "Git: o praćenju verzija", url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control" },
      { label: "Syncthing: česta pitanja", url: "https://docs.syncthing.net/users/faq.html" },
    ],
  },
  {
    slug: "beleznik-za-google-meet",
    category: "AI i automatizacija",
    title: "Kako smo napravili beležnika za Google Meet na kartici od 8 GB?",
    description: "Bot ulazi u razgovor, transkript teče uživo, a odgovor stiže na dugme. Zvuk se obrađuje na našoj mašini, a modelu u oblaku ide samo tekst.",
    sections: [
      { title: "Šta beležnik radi tokom razgovora", flow: ["Pošalji bota", "Pusti ga u poziv", "Prati transkript", "Pritisni dugme"], paragraphs: [
        "Razgovor otvaramo u Google Meet-u kao i inače. U panel nalepimo link i pošaljemo bota, koji traži ulazak kao vidljiv učesnik pod imenom „Beležnik“. Na početku pitamo sagovornika: „Ovaj razgovor se transkribuje radi beleški, da li je to u redu?“",
        "Transkript zatim teče u panelu, sa imenom govornika i vremenom. Kad zatreba, pritisnemo dugme. Odgovor počinje onim što je klijent rekao, sa najviše tri doslovna citata i vremenom uz svaki. Sve što ne potiče iz transkripta ili iz naših beleški nosi oznaku PROVERITI.",
        "Četiri dugmeta daju gotove vrste odgovora, a peto prima pitanje koje sami upišemo.",
      ], solutions: [
        { title: "Pitanja", detail: "tri sledeća pitanja za klijenta, najvažnije prvo." },
        { title: "Na šta paziti", detail: "do četiri stvari: rizici, nejasnoće i protivrečnosti u onome što je klijent rekao." },
        { title: "Skica", detail: "gruba skica rešenja u najviše šest koraka, označena kao pretpostavka, sa nabrojanim pretpostavkama." },
        { title: "Činjenice", detail: "do tri proverljive činjenice sa interneta, svaka sa izvorom. Jedino dugme koje pretražuje internet." },
      ] },
      { title: "Zašto bot, i zašto na našoj mašini", systems: ["callNotetaker"], paragraphs: [
        "Bot u pozivu ne zavisi od uređaja sa kog razgovaramo. U probi smo razgovor vodili sa telefona, a panel držali otvoren na laptopu. Ako bot stane, razgovor ide dalje, jer Meet ne zavisi od našeg alata. I to smo probali: bota smo ugasili usred poziva, a poziv se nastavio.",
        "Bota pokreće Vexa, alat otvorenog koda koji radi na istoj mašini. Govor u tekst pretvara Whisper, model za prepoznavanje govora, na grafičkoj kartici te mašine. Dijagram pokazuje put jednog razgovora: šta radi na našoj mašini, a šta van nje.",
      ] },
      { title: "Šta odlazi sa mašine, a šta ne", paragraphs: [
        "Sa mašine odlaze dve stvari: sam poziv, koji ide na Google Meet kao i svaki drugi, i tekst koji pošaljemo modelu u oblaku kad pritisnemo dugme.",
        "Tekst razgovora dakle ipak stiže do spoljnog servisa. Kome ni to ne odgovara, za odgovore mu treba model koji radi lokalno.",
      ], solutions: [
        { title: "Zvuk", detail: "obrađuje se na našoj grafičkoj kartici i ne napušta mašinu." },
        { title: "Tekst", detail: "deo transkripta, naše beleške i beleška o klijentu idu modelu u oblaku, i to tek na dugme. Posle razgovora, kad to izaberemo, idu i raniji razgovori sa istim klijentom." },
        { title: "Snimak", detail: "posle razgovora ostaje na disku i briše se sam posle 30 dana." },
        { title: "Transkript i odgovori", detail: "ostaju u arhivi na disku dok ih ne obrišemo." },
        { title: "Panel", detail: "nema prijavu, pa se otvara samo na toj mašini i sa naše privatne mreže." },
      ], relatedArticle: { slug: "privatni-ai", label: "Povezano · Privatni AI na računaru ili u firmi" } },
      { title: "Šta staje na 8 GB", paragraphs: [
        "Kartica je RTX 4060 sa 8 GB memorije. Radna površina i otvorene aplikacije već drže oko 2,1 GB. Whisper koji radi tokom razgovora uzima još oko 2 GB, pa je pre bilo čega drugog zauzeto oko 4,1 GB.",
        "Posle razgovora ceo snimak obrađujemo još jednom, drugim primerkom istog modela. U punoj preciznosti taj primerak nije stao: obrada je pala jer je nestalo memorije. Sa modelom zapisanim u 8 bita staje. Kartica tada drži najviše 6,6 GB, a slobodno ostaje oko 1,6 GB. Snimak od 451 sekunde obrađen je za 7 sekundi.",
        "Procena pre gradnje je predvidela da puna preciznost neće stati, ali smo odluku doneli tek posle merenja. Koliko se kraćim zapisom gubi na tačnosti nismo merili, jer puna preciznost pod istim uslovima nije mogla da se pokrene.",
      ] },
      { title: "Zašto transkript nastaje dva puta", flow: ["Tekst uživo", "Kraj razgovora", "Ponovna obrada snimka", "Konačan zapis"], paragraphs: [
        "U probnom pozivu je nacrt rečenice u polovini slučajeva stizao za najviše 1,8 sekundi posle izgovorenog, a završena rečenica za najviše 4,1 sekundu. To je dovoljno da pratimo razgovor.",
        "Tačnost uživo je osrednja. Bilo je grešaka u srpskom, a u tišini se pojavila rečenica koju niko nije izgovorio: „Hvala što pratite kanal.“ Nacrti su povremeno stizali ćirilicom, u 11 od 442 čitanja, pa sav tekst preslovljavamo u latinicu.",
        "Zato konačan zapis nastaje posle razgovora, ponovnom obradom celog snimka. U njemu se izmišljena rečenica nije pojavila. Rezime, predlog arhitekture i imejl posle razgovora pišemo iz tog zapisa. Ako ponovna obrada ne uspe, u arhivi ostaje transkript nastao uživo.",
      ] },
      { title: "Srpski sa engleskim izrazima", paragraphs: [
        "U našim razgovorima usred srpske rečenice stoje engleski stručni izrazi. Na istom snimku uporedili smo opšti model large-v3 i model dotreniran za srpski.",
        "Dotrenirani model je na nekoliko mesta dao čistiji srpski, ali je izostavljao poštapalice i delove rečenica. Engleske izraze je pisao po izgovoru, pa je „deploy-a“ postalo „diploja“. Tekst je delio na odlomke od oko 30 sekundi.",
        "Opšti model piše engleske izraze izvorno, a u srpskom pravi sitne greške. Daje odlomke od oko 9 sekundi, a kraći odlomak znači tačnije vreme uz citat i tačnije ime govornika. Izabrali smo njega. Odluku nije donela metrika: pročitali smo oba transkripta.",
      ] },
      { title: "Koliko se čeka odgovor na dugme", paragraphs: [
        "Odgovore piše Claude, model kompanije Anthropic. Cilj je bio da prvi tekst stigne za najviše 20 sekundi. Izmerili smo tri pokretanja sa upitom od 1.530 reči. Srednje od tri merenja: prvi tekst za 1,7 sekundi, ceo odgovor za 5,2 sekunde.",
        "Model odgovara samo kad pritisnemo dugme, i piše jedan odgovor u isto vreme, pa se ne oglašava sam usred razgovora. Biramo i koliko razgovora dobija: poslednjih pet minuta ili ceo poziv.",
        "Pravila su ista za svako dugme: bez izmišljanja činjenica o proizvodima, cenama i rokovima, a skica rešenja je uvek označena kao pretpostavka.",
      ] },
      { title: "Šta smo ispravili pre prvog razgovora sa klijentom", paragraphs: [
        "Pregledali smo sve što može da pokvari transkript ili odgovor usred razgovora. Našli smo 17 stvari. Svaka je dobila ispravku i proveru, testom ili na pravom servisu. Sam razgovor u Meet-u ne zavisi ni od jedne od njih.",
        "Tri primera:",
      ], solutions: [
        { title: "Lažan kraj razgovora", detail: "dva prazna odgovora servisa zatvarala su zapis dok je bot još bio u pozivu. Kraj sada važi tek kad ga servis potvrdi, ili posle deset praznih odgovora zaredom." },
        { title: "Tih izlazak bota", detail: "bot je sam izlazio posle 10 minuta tišine, bez poruke. Rok je sada 20 minuta, a izlazak koji nismo tražili ostavlja poruku." },
        { title: "Transkripcija stane", detail: "bot ostaje u pozivu, a tekst ne stiže. Panel to proverava na 30 sekundi i prikazuje crvenu poruku." },
      ] },
      { title: "Gde su granice", paragraphs: [
        "Radi jedan razgovor u isto vreme, jer je kartica jedna. Dok traje ponovna obrada snimka, na kartici ne pokrećemo ništa drugo.",
        "Na besplatnom Google nalogu poziv sa tri ili više učesnika traje najviše 60 minuta, a bot se računa kao učesnik. Panel upozorava u 50. minutu. Sam prekid još nismo probali, kao ni novi rok od 20 minuta tišine.",
        "Brojevi u ovom tekstu su sa jedne mašine, iz probnih poziva i jednog snimka. U probama je govorio jedan čovek. Citate sagovornika sa vremenom proverili smo na probnom transkriptu sa dva govornika, a u pravom razgovoru još ne.",
        "Alat je za jednog korisnika, na sopstvenoj mašini. Kod, uputstvo i dnevnik proba su javni.",
      ], relatedArticle: { slug: "baza-znanja-u-beleskama", label: "Povezano · Kako smo znanje studija složili u beleške" } },
    ],
    sources: [
      { label: "Beležnik: kod, uputstvo i dnevnik proba", url: "https://github.com/bok1c4/second-brain" },
      { label: "Vexa: bot za sastanke otvorenog koda", url: "https://github.com/Vexa-ai/vexa" },
      { label: "faster-whisper: Whisper sa 8-bitnim zapisom modela", url: "https://github.com/SYSTRAN/faster-whisper" },
      { label: "Whisper: model za prepoznavanje govora", url: "https://github.com/openai/whisper" },
      { label: "Google Meet: koliko poziv može da traje", url: "https://support.google.com/meet/answer/7317473" },
    ],
  },
  {
    slug: "online-naplata",
    category: "Plaćanja",
    title: "Kako online naplata izgleda u praksi?",
    description: "Kartice, IPS, link za uplatu i kripto, uz simulacije kašnjenja i ponovljene potvrde.",
    sections: [
      { title: "Avans za termin · Link za uplatu", architecture: "payment-link", flow: ["Dogovor o terminu", "Link za avans", "Potvrđen termin"], paragraphs: [
        "Fotograf pošalje link za avans uz ponudu. Klijent otvori stranicu za plaćanje na telefonu. Rezervacija ide u stanje „potvrđeno“ posle provere uplate, a klijent dobija uputstva za termin. Ako je dovoljno nekoliko uplata nedeljno, prvo proveravamo da li postojeća usluga plaćanja već daje link i pregled uplata.",
      ] },
      { title: "Domaća prodavnica · IPS pri kupovini i QR na fakturi", architecture: "payment-ips", flow: ["Porudžbina ili faktura", "Uplata u aplikaciji banke", "Uparivanje sa porudžbinom"], paragraphs: [
        "Kod IPS SKENIRAJ na veb prodajnom mestu kupac plaća kroz aplikaciju banke. Drugi scenario je servis koji šalje fakturu sa NBS IPS QR kodom za lakše popunjavanje naloga. Za oba procesa dogovaramo izvor potvrde. Kod uplate po fakturi, na primer, izvod možemo da uparimo po referenci i iznosu.",
        "Kupcu prikazujemo stanje porudžbine, a timu red uplata koje treba ručno proveriti. U pilotu testiramo pogrešan iznos, izostavljenu referencu i uplatu koja stigne posle otkazivanja.",
      ] },
      { title: "Prodaja kursa · Kartični checkout i pristup posle uplate", architecture: "payment-card", flow: ["Checkout kod pružaoca", "Serverska potvrda plaćanja", "Otključan kurs"], paragraphs: [
        "Kupac ide na stranicu za kartično plaćanje koju hostuje pružalac. Serverski događaj (webhook) obaveštava aplikaciju o plaćanju. Proveravamo događaj i status transakcije, pa aktiviramo nalog tačno jednom. Kupac vidi potvrdu i ako je posle uplate zatvorio prozor.",
        "Pružaoca biramo prema zemlji registracije trgovca, valuti, isplati i podršci za povraćaj novca. U testnom okruženju prolazimo uspešnu, neuspelu i odloženu uplatu, ponovljeni webhook i povraćaj. Stripe Checkout je primer tehnologije za ovaj tok tamo gde je dostupan trgovcu.",
      ] },
      { title: "Kripto uplata · Faktura sa rokom važenja", architecture: "payment-crypto", paragraphs: [
        "U edukativnoj prodavnici kreiramo zahtev sa iznosom i rokom. Aplikacija proverava potvrde i povezuje uplatu sa porudžbinom. Pre produkcije dogovaramo kako se obrađuju pogrešan iznos, uplata posle roka i evidencija za trgovca. Ključevi za trošenje ostaju odvojeni od sistema koji prati uplate.",
      ] },
    ],
    sources: [
      { label: "Stripe: linkovi za plaćanje", url: "https://docs.stripe.com/payment-links" },
      { label: "NBS: IPS na internet prodajnim mestima", url: "https://ips.nbs.rs/sr_lat/ips-mesta-i-nacini-placanja/ips-na-internet-prodajnim-mestima" },
      { label: "NBS: plaćanje računa pomoću NBS IPS QR koda", url: "https://ips.nbs.rs/sr_lat/ips-mesta-i-nacini-placanja/placanje-racuna-putem-nbs-ips-qr-koda" },
      { label: "Stripe Checkout: potvrda i isporuka porudžbine", url: "https://docs.stripe.com/checkout/fulfillment" },
      { label: "Stripe: dostupnost po državama", url: "https://stripe.com/global" },
    ],
  },
  {
    slug: "od-koda-do-produkcije",
    category: "Infrastruktura i DevOps",
    title: "Kako servis bezbedno stiže u produkciju?",
    description: "Put od izmene koda do korisnika: monolit i mikroservisi, provere, postepena objava i povratak na staru verziju, uz dijagrame sistema.",
    sections: [
      { title: "Šta sve objavljujemo?", paragraphs: [
        "Uzmimo portal za servis računara: kupac prati popravku, a serviser vodi naloge. Za korisnika je to jedna aplikacija, a mi objavljujemo nekoliko delova koji se različito ponašaju.",
      ], solutions: [
        { title: "Frontend", detail: "ekrani koje korisnik vidi. Često su to gotovi fajlovi na mreži servera blizu korisnika, pa se stara verzija vraća brzo." },
        { title: "Backend", detail: "pravila, prijava i API. Radi kao proces ili kontejner i mora da dobije ključeve iz okruženja, nikad iz koda." },
        { title: "Baza", detail: "podaci kupaca. Kod možemo da vratimo na staru verziju, a obrisanu kolonu ne možemo bez rezervne kopije." },
        { title: "Pozadinski poslovi", detail: "slanje mejlova, izveštaji i uvoz. Ako prekinemo posao usred objave, mora da nastavi bez duplog slanja." },
      ] },
      { title: "Jedan put za svaku izmenu", flow: ["Izmena i pregled koda", "Testovi i bezbednosne provere", "Jedan paket", "Proba na okruženju nalik produkciji", "Postepena objava", "Provera posle objave"], paragraphs: [
        "Niko ne kopira fajlove na server ručno. Svaka izmena ide istim putem, pa se zna ko je šta promenio, šta je provereno i koja verzija radi.",
        "Paket napravimo jednom i isti taj paket ide na probu i u produkciju. Ako ga pravimo ponovo za produkciju, objavili bismo nešto što nismo testirali.",
      ] },
      { title: "Monolit i mikroservisi se objavljuju drugačije", systems: ["monolith", "microservices"], paragraphs: [
        "Monolit je jedna aplikacija i jedna objava. Mikroservisi su više malih aplikacija koje se objavljuju odvojeno. Za većinu manjih firmi krećemo od monolita, jer je lakše objaviti i nadzirati jednu stvar.",
        "Dijagrami ispod pokazuju isti portal za servis računara na oba načina.",
      ], solutions: [
        { title: "Objava monolita", detail: "jedan paket i jedan redosled. Greška u izveštajima može da obori i naloge, pa pokrećemo bar dve kopije i menjamo ih jednu po jednu." },
        { title: "Objava mikroservisa", detail: "svaki servis ima svoj paket i svoj ritam. Zato stara i nova verzija moraju neko vreme da se razumeju, a to proveravaju testovi ugovora između servisa." },
        { title: "Šta mikroservisi traže dodatno", detail: "praćenje zahteva kroz sve servise, rok za svaki poziv i jasno ponašanje kad drugi servis ne odgovori." },
        { title: "Kada razdvajamo", detail: "kad jedan deo ima bitno veće opterećenje, poseban tim ili strože bezbednosne zahteve." },
      ], relatedArticle: { slug: "monolit-ili-mikroservisi", label: "Simulacija · Šta se desi kad deo sistema padne" } },
      { title: "Kako menjamo bazu dok ljudi rade?", paragraphs: [
        "Promenu baze delimo na male korake. Prvo dodamo novu kolonu, pa objavimo kod koji upisuje i u staru i u novu, prenesemo postojeće podatke i proverimo ih. Staru kolonu brišemo tek kad je ništa više ne čita.",
        "Tako u svakom trenutku možemo da vratimo prethodnu verziju aplikacije. Pre veće promene napravimo rezervnu kopiju i probamo da je vratimo.",
      ] },
      { title: "Kako objavljujemo bez velikog rizika?", systems: ["canary"], paragraphs: [
        "Novu verziju prvo dobija mali deo saobraćaja. Poredimo greške i brzinu sa starom verzijom, pa povećavamo udeo. Ako brojke postanu lošije, saobraćaj se vraća na staru verziju.",
        "Za mali sajt to može da bude jednostavnije: dve verzije jedna pored druge i prebacivanje kad nova prođe proveru.",
      ], solutions: [
        { title: "Granica je dogovorena unapred", detail: "na primer: vraćamo staru verziju ako se udeo grešaka udvostruči u prvih deset minuta." },
        { title: "Povratak je uvežban", detail: "komandu probamo pre objave, a ne prvi put u toku kvara." },
        { title: "Nova funkcija može da se isključi", detail: "prekidač u podešavanjima gasi je bez nove objave." },
      ] },
      { title: "Kada je spremno za produkciju?", paragraphs: [
        "Sto posto siguran sistem ne postoji. Zato pre objave tražimo dokaz za svaku stavku, a ne osećaj da će biti u redu.",
      ], solutions: [
        { title: "Radi posao", detail: "ljudi koji će ga koristiti prošli su svoje stvarne zadatke." },
        { title: "Izdržava opterećenje", detail: "probali smo više korisnika nego što očekujemo i ostavili ga da radi nekoliko dana." },
        { title: "Zatvoren je", detail: "proverene su dozvole, ključevi i poznate ranjivosti u bibliotekama." },
        { title: "Može da se vrati", detail: "probali smo prethodnu verziju i vraćanje baze iz kopije." },
        { title: "Neko zna kad stane", detail: "upozorenje stiže osobi koja zna šta da uradi." },
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Povezano · Šta proveravamo pre puštanja u rad" } },
      { title: "Primer · Objava ovog sajta", paragraphs: [
        "Ovaj portfolio ide istim putem. Izmena prvo prolazi testove, zatim se sajt pravi iz stvarnih podataka i proverava u pregledaču. Tek onda poseban korak šalje gotove fajlove.",
        "Samo taj korak ima ključ za objavu i ne pokreće kod sajta. Kad bi neka biblioteka bila zlonamerna, u koracima gde se izvršava ne bi našla ključ za produkciju.",
      ] },
    ],
    sources: [
      { label: "Google SRE: postepena objava (canary)", url: "https://sre.google/workbook/canarying-releases/" },
      { label: "Martin Fowler: promena u paralelnim koracima", url: "https://martinfowler.com/bliki/ParallelChange.html" },
      { label: "Kubernetes: zamena kopija jednu po jednu", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/update/update-intro/" },
      { label: "GitHub: bezbedno korišćenje Actions-a", url: "https://docs.github.com/en/actions/reference/security/secure-use" },
    ],
  },
  {
    slug: "nadzor-i-oporavak-servisa",
    category: "Infrastruktura i DevOps",
    title: "Kako znamo da servis radi dobro i pod opterećenjem?",
    description: "Koliko ljudi sistem podnosi, gde prvo popusti i šta korisnik vidi kad se granica pređe, uz kvarove koji se pojave tek kad sistem radi danima.",
    sections: [
      { title: "Šta znači „pod opterećenjem“?", paragraphs: [
        "Servis koji radi za deset ljudi ne mora da radi za hiljadu. Opterećenje dolazi u tri oblika: mnogo ljudi u istom trenutku, mnogo podataka u bazi i dug rad bez prekida. Svaki otkriva drugačiji kvar.",
        "Pre probe dogovaramo tri broja: koliko ljudi očekujemo u najprometnijem satu, koliko sme da se čeka i koliko zahteva sme da ne uspe. Bez tog dogovora proba nema ni prolaz ni pad.",
      ] },
      { title: "Šta merimo?", systems: ["observability"], paragraphs: [
        "Krećemo od četiri stvari koje korisnik oseti: koliko se čeka, koliko ima zahteva, koliko njih ne uspe i koliko je sistem blizu granice.",
        "Čekanje ne gledamo kao prosek. Ako 95 od 100 zahteva stigne za pola sekunde, a pet čeka osam sekundi, prosek izgleda dobro, a petoro ljudi odlazi. Zato pratimo koliko čeka najsporijih pet odsto zahteva.",
        "Na to dodajemo brojku važnu za posao. Ako prodavnica obično ima porudžbinu svakih deset minuta, a dva sata nema nijedne, nešto nije u redu i kad svi serveri izgledaju zdravo.",
      ], solutions: [
        { title: "Metrike", detail: "brojevi kroz vreme. Kažu da nešto nije u redu i od kada." },
        { title: "Logovi", detail: "zapisi o događajima. Kažu šta se desilo u jednom zahtevu." },
        { title: "Tragovi", detail: "put zahteva kroz frontend, backend, bazu i spoljne servise. Kažu gde se čekalo." },
      ] },
      { title: "Koje probe radimo?", paragraphs: [
        "Svaka proba odgovara na jedno pitanje. Krećemo od najkraće.",
        "Probu radimo na okruženju koje liči na produkciju i sa količinom podataka kakvu sistem ima u radu. Upit koji je brz nad hiljadu redova može da bude spor nad milion.",
      ], solutions: [
        { title: "Kratka proba", detail: "nekoliko korisnika, par minuta. Pokazuje da skripta probe i sistem rade pre nego što potrošimo sate." },
        { title: "Običan dan", detail: "očekivan broj korisnika, uz postepen rast i pad. Pokazuje da li sistem ispunjava dogovorene brojeve." },
        { title: "Preko granice", detail: "više korisnika nego što očekujemo, dok nešto ne popusti. Pokazuje gde je granica i šta prvo puca." },
        { title: "Nagli skok", detail: "saobraćaj poraste višestruko za minut, kao posle objave ili kampanje. Pokazuje da li sistem stigne da se prilagodi." },
        { title: "Duga proba", detail: "običan dan, ali satima ili danima. Hvata ono što se polako troši." },
      ] },
      { title: "Šta pukne tek posle nekoliko dana?", paragraphs: [
        "Aplikacija koja radi na dan objave može da stane kasnije, bez ijedne izmene koda. Obično se nešto polako troši ili ističe. Zato duga proba traje danima, a ne minutima.",
      ], solutions: [
        { title: "Disk se napuni", detail: "logovi i privremeni fajlovi rastu. Ograničavamo im veličinu i trajanje i šaljemo upozorenje pre nego što ponestane mesta." },
        { title: "Memorija raste", detail: "proces je ne oslobađa. Vidi se na višednevnoj probi, a ne na testu od pet minuta." },
        { title: "Ponestane konekcija ka bazi", detail: "zahtevi ih otvaraju i ne vraćaju. Pratimo koliko ih je zauzeto i koliko se čeka." },
        { title: "Istekne sertifikat ili pristup", detail: "obnavljanje je automatsko, a upozorenje stiže nedeljama ranije." },
        { title: "Red poslova raste", detail: "novi poslovi stižu brže nego što se obrađuju. Pratimo starost najstarijeg posla." },
      ] },
      { title: "Gde sistem prvo popusti?", paragraphs: [
        "Granica je retko tamo gde je očekujemo. Kad čekanje poraste, pratimo jedan spor zahtev kroz ceo sistem i gledamo gde je stajao.",
        "Posle ispravke ponavljamo istu probu. Jedna izmena, jedno merenje.",
      ], solutions: [
        { title: "Konekcije ka bazi", detail: "baza prima ograničen broj konekcija. Kad ih aplikacija sve zauzme, novi zahtevi čekaju iako procesor miruje." },
        { title: "Spor upit", detail: "nedostaje indeks ili upit čita celu tabelu. Na malo podataka se to ne vidi." },
        { title: "Spoljni servis", detail: "naplata, slanje pošte ili AI model imaju svoja ograničenja. Naš sistem čeka njih." },
        { title: "Zajednički deo", detail: "dodavanje kopija servisa pomaže dok baza ili zajednički red ne postanu usko grlo." },
        { title: "Red poslova", detail: "poslovi stižu brže nego što se obrađuju, pa potvrde i izveštaji kasne." },
      ] },
      { title: "Šta korisnik vidi kad se granica pređe?", paragraphs: [
        "Sistem preko granice ne sme da stane za sve. Unapred dogovaramo šta radi kad zahteva ima više nego što može da obradi.",
      ], solutions: [
        { title: "Odbija ranije", detail: "višak zahteva odmah dobija jasnu poruku, umesto da svi čekaju i svi propadnu." },
        { title: "Rok za čekanje", detail: "svaki poziv baze i spoljnog servisa ima rok. Zahtev koji predugo čeka oslobađa mesto." },
        { title: "Manje, ali radi", detail: "sporedne stvari, kao što su preporuke i izveštaji, isključuju se da bi kupovina ostala dostupna." },
        { title: "Posao u red", detail: "ono što može da sačeka ide u red i obrađuje se kad gužva prođe." },
      ] },
      { title: "Kako se sistem sam oporavlja?", flow: ["Provera ne prolazi", "Kopija ne dobija saobraćaj", "Ponovno pokretanje", "Provera prolazi", "Saobraćaj se vraća"], paragraphs: [
        "Automatski oporavak rešava poznate i kratke kvarove. Servis sam sebe proverava, a okruženje reaguje na odgovor.",
      ], solutions: [
        { title: "Da li je živ?", detail: "ako se proces zaglavi i ne prođe nekoliko provera, pokreće se ponovo." },
        { title: "Da li je spreman?", detail: "ako nema vezu sa bazom, ne dobija nove zahteve dok se veza ne vrati, ali se ne gasi." },
        { title: "Ponovni pokušaj", detail: "uz sve dužu pauzu i ograničen broj, da ne dotučemo servis koji se oporavlja." },
        { title: "Prekid poziva", detail: "kad spoljni servis stalno greši, neko vreme ga ne zovemo i korisniku prikazujemo ono što još radi." },
        { title: "Nastavak posla", detail: "posao iz reda se ponavlja sa istim ključem, pa se mejl ili uplata ne obrade dvaput." },
      ] },
      { title: "Kakav log zaista pomaže?", paragraphs: [
        "Svaki zahtev dobije broj koji se vidi u svim delovima sistema. Kad kupac prijavi grešku, po tom broju nalazimo ceo tok, umesto da pogađamo po vremenu.",
        "U log ne upisujemo lozinke, ključeve, podatke o kartici ni ceo sadržaj poruka. Logove držimo odvojeno od servera, sa rokom čuvanja, da ostanu dostupni i ako server padne ili ga neko preuzme.",
      ] },
      { title: "Gde automatika mora da stane?", paragraphs: [
        "Ponovno pokretanje može i da sakrije kvar. Ako se servis podigne deset puta za sat, korisnici ga i dalje osećaju, a uzrok ostaje. Zato brojimo ponovna pokretanja i posle dogovorene granice zovemo osobu.",
        "Bazu ne vraćamo automatski iz kopije, jer bismo mogli da obrišemo ispravne nove podatke. Tu odluku donosi čovek, uz uputstvo napisano pre kvara.",
      ] },
      { title: "Kada zvoni telefon?", paragraphs: [
        "Upozorenje šaljemo kad korisnik ima problem ili će ga uskoro imati, i kad neko može nešto da uradi. Ostalo čeka jutarnji pregled. Ako telefon zvoni zbog svake sitnice, ljudi prestanu da ga gledaju.",
        "Bar jedna provera dolazi spolja, sa druge mreže. Kad padne ceo server, on ne može sam da javi da je pao.",
      ] },
      { title: "Primer · Prodavnica pred kampanju", flow: ["Dogovorimo brojeve", "Pustimo probu", "Nađemo usko grlo", "Ispravimo i ponovimo"], paragraphs: [
        "Brojevi u ovom primeru su izmišljeni. Prodavnica na običan dan ima 40 posetilaca u isto vreme. Za kampanju očekuje 400. Dogovor: 95 odsto stranica se otvara za manje od sekunde, a ne uspe manje od jednog zahteva na sto.",
        "Proba običnog dana prolazi. U probi preko granice, kod 250 posetilaca, čekanje skače na šest sekundi. Trag sporog zahteva pokazuje da stranica kataloga drži konekciju ka bazi dok čeka spoljni servis za cene.",
        "Posle ispravke cene se kratko pamte, a poziv tog servisa ima rok. Ista proba sada prolazi do 450 posetilaca. Duga proba od dva dana pokazuje da memorija jednog procesa polako raste, pa i to ispravljamo pre kampanje.",
      ] },
      { title: "Iz mog rada · Posao nad milionima zapisa", paragraphs: [
        "U radu na FairMaterials-u skratio sam učitavanje izveštaja sa 2,8 na 0,55 sekundi, prebacivanjem dela rada sa otvaranja ekrana na osvežavanje izveštaja. Dva modula na kojima radim obrađuju 12 do 15 miliona zapisa iz računovodstva, nabavke i zaliha. Ponovna računanja mogu da se nastave posle prekida i bezbedno ponove, pa neuspeo prolaz ne ostavlja izveštajni period prazan.",
        "Kod tolike količine podataka opterećenje nisu posetioci, nego posao koji traje dugo. Tada je važno koliko traje ceo prolaz, a ne jedan zahtev.",
      ] },
      { title: "Provera koju ponavljamo", systems: ["backup"], paragraphs: [
        "Probu opterećenja ponavljamo posle svake veće izmene, istom skriptom, i poredimo je sa prethodnim rezultatom.",
        "Jednom mesečno vratimo bazu iz rezervne kopije na odvojeno mesto i izmerimo koliko traje. Povremeno namerno ugasimo jednu kopiju servisa i gledamo da li korisnik nešto primeti.",
        "Posle svakog ozbiljnog kvara zapišemo šta se desilo i dodamo test ili upozorenje koje bi ga sledeći put uhvatilo ranije.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Povezano · Simulacija usporene baze i oporavka" } },
    ],
    sources: [
      { label: "Google SRE: četiri osnovna signala", url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
      { label: "k6: vrste proba opterećenja", url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/" },
      { label: "Google SRE: kad zahteva ima previše", url: "https://sre.google/sre-book/handling-overload/" },
      { label: "PostgreSQL: broj konekcija", url: "https://www.postgresql.org/docs/current/runtime-config-connection.html" },
      { label: "Kubernetes: provere zdravlja servisa", url: "https://kubernetes.io/docs/concepts/workloads/pods/probes/" },
      { label: "OpenTelemetry: metrike, logovi i tragovi", url: "https://opentelemetry.io/docs/concepts/signals/" },
      { label: "OWASP: šta upisati u log", url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html" },
      { label: "PostgreSQL: rezervne kopije i vraćanje", url: "https://www.postgresql.org/docs/current/backup.html" },
    ],
  },
  {
    slug: "kako-prepoznati-napad",
    category: "Infrastruktura i DevOps",
    title: "Kako prepoznajemo i zaustavljamo napad?",
    description: "DDoS, pogađanje lozinki, zloupotreba API-ja i ukraden ključ: kako se vide, šta reaguje automatski i gde pomažu modeli za detekciju.",
    sections: [
      { title: "Prvo smanjujemo ono što može da se napadne", paragraphs: [
        "Najlakše je odbraniti ono što nije javno. Na internetu su samo sajt i API, a baza, administracija i nadzor ostaju u privatnoj mreži.",
        "Svaki servis dobija samo dozvole koje mu trebaju. Ako neko preuzme servis za slanje mejlova, ne sme time da dobije i bazu kupaca.",
      ] },
      { title: "DDoS: kad saobraćaj zatrpa servis", systems: ["defense"], paragraphs: [
        "Kod DDoS napada mnogo računara istovremeno šalje zahteve da pravi korisnici ne bi mogli da uđu. Veliki napad zauzme vezu pre nego što stigne do vaše aplikacije, pa kod sam ne može da ga zaustavi.",
      ], solutions: [
        { title: "Zaštita ispred servera", detail: "saobraćaj prvo prolazi kroz mrežu koja filtrira napade. Cloudflare takvu zaštitu daje na svim planovima, i na besplatnom." },
        { title: "Skrivena adresa servera", detail: "server prima saobraćaj samo iz te mreže. U suprotnom napadač može da je zaobiđe." },
        { title: "Ograničenje broja zahteva", detail: "po korisniku, ključu i adresi. Pretraga i izveštaji imaju strože granice, jer jedan zahtev troši mnogo više." },
        { title: "Keš i lakši režim", detail: "javne stranice se služe iz keša, a skupe funkcije privremeno isključujemo da naručivanje ostane dostupno." },
        { title: "Granica troška", detail: "automatsko dodavanje servera ima maksimum, da napad ne postane račun." },
      ] },
      { title: "Napadi koji liče na običan saobraćaj", paragraphs: [
        "Oni ne obaraju sajt, pa se bez dobrih logova lako propuste.",
      ], solutions: [
        { title: "Pogađanje lozinki", detail: "mnogo neuspelih prijava sa raznih adresa na više naloga. Pomažu dvostepena prijava, usporavanje i provera procurelih lozinki." },
        { title: "Tuđi podaci", detail: "jedan nalog redom otvara porudžbine 1001, 1002, 1003. Server mora kod svakog zahteva da proveri kome podatak pripada." },
        { title: "Ubacivanje komandi", detail: "neobičan tekst u poljima i nagli rast grešaka baze. Osnovna odbrana su upiti sa parametrima, a filter ispred je dodatak." },
        { title: "Ukraden ključ", detail: "poznat ključ radi sa nove lokacije ili u neobično vreme. Zato ključevi imaju male dozvole, rok i mogu odmah da se povuku." },
        { title: "Zlonamerna biblioteka", detail: "kod koji nismo pisali šalje podatke napolje. Zaključavamo verzije, proveravamo ih i ograničavamo gde servis sme da se poveže." },
      ] },
      { title: "Pravila ili model za detekciju?", systems: ["detection"], flow: ["Logovi i metrike", "Pravila za poznate napade", "Model za odstupanja", "Ocena rizika", "Blokada ili pregled osobe"], paragraphs: [
        "Krećemo od pravila, jer se lako objasne i provere. Primer: 20 neuspelih prijava na jedan nalog za pet minuta usporava prijavu i šalje upozorenje.",
        "Model ima smisla kad znamo kako izgleda običan dan i imamo dovoljno podataka. Tada može da primeti odstupanje koje nismo predvideli, na primer nalog koji inače preuzme deset dokumenata dnevno, a danas dve hiljade. Čudno ne znači uvek napad: možda je kraj meseca u računovodstvu.",
        "Zato model prvo radi u senci. Beležimo šta bi prijavio i poredimo sa stvarnim događajima, pa merimo koliko napada propušta i koliko puta uzbuni bez razloga. Mamac je često jednostavniji: lažan ključ koji niko ne koristi, pa je svaki pokušaj sumnjiv.",
      ] },
      { title: "Šta sistem sme sam da uradi?", paragraphs: [
        "Automatski radimo ono što se lako vraća i malo košta ako pogrešimo. Teže odluke donosi osoba koja vidi razlog upozorenja.",
      ], solutions: [
        { title: "Automatski", detail: "usporavanje, dodatna provera pri prijavi, privremena blokada adrese i odjava sumnjive sesije." },
        { title: "Uz odobrenje", detail: "gašenje naloga kupca, blokada cele države ili isključivanje servisa." },
        { title: "Uvek zapisano", detail: "šta je pokrenulo reakciju, koliko traje i kako se poništava." },
      ] },
      { title: "Šta radimo kad napad uspe?", flow: ["Izoluj pogođeni deo", "Sačuvaj logove", "Zameni ključeve", "Vrati iz proverene kopije", "Obavesti koga treba", "Zatvori uzrok"], paragraphs: [
        "Plan pišemo pre napada, sa imenima i brojevima telefona. Prvo zaustavljamo štetu, a dokaze čuvamo pre čišćenja.",
        "Ako su ugroženi lični podaci, odmah uključujemo pravnika. GDPR za prijavu nadležnom organu po pravilu daje najviše 72 sata od saznanja, osim kad rizik za ljude nije verovatan.",
      ] },
      { title: "Kako proveravamo odbranu?", paragraphs: [
        "U dogovorenom terminu i na probnom okruženju ponavljamo poznate napade: pogađanje lozinki, tuđu porudžbinu, previše zahteva. Gledamo da li je blokada proradila i da li je upozorenje stiglo pravoj osobi.",
        "Napadi se menjaju, pa ovo ne daje potpunu sigurnost. Cilj je da napad bude teži, da ga ranije vidimo i da šteta ostane mala.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Povezano · Šta proveravamo pre puštanja u rad" } },
    ],
    sources: [
      { label: "Cloudflare: zaštita od DDoS napada", url: "https://developers.cloudflare.com/ddos-protection/" },
      { label: "OWASP: zaštita od tuđih procurelih lozinki", url: "https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html" },
      { label: "OWASP API Security: pristup tuđim podacima", url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/" },
      { label: "OWASP Top 10: beleženje i upozorenja", url: "https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/" },
      { label: "GDPR, član 33: prijava povrede podataka", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
    ],
  },
  {
    slug: "monolit-ili-mikroservisi",
    category: "Infrastruktura i DevOps",
    title: "Monolit ili mikroservisi? Šta se desi kad deo sistema padne?",
    description: "Poređenje dve arhitekture portala za servis računara. Simulirajte spor upit ili pad radnika i pratite naloge, obaveštenja i oporavak.",
    sections: [
      { title: "Dve verzije istog portala", architectureComparison: true, paragraphs: [
        "Servis prima uređaje i vodi radne naloge. Kad se nalog označi kao spreman, obaveštenje ide u trajan red za slanje. U oba primera postoji isti red i ista funkcija portala. Jedina razlika koju uvodimo jeste gde radi radnik za slanje: u procesu portala ili u zasebnom servisu.",
      ] },
      { title: "Šta nam poređenje govori", paragraphs: [
        "U simulaciji pad radnika ruši monolit zato što taj radnik i API dele proces. Modularni monolit može imati i zaseban proces za pozadinski rad. To je uža promena koju vredi probati ako je cilj samo izolacija slanja. Zaseban mikroservis ima smisla kada obaveštenja traže sopstveni ritam objave, skaliranje ili odgovornost drugog tima.",
        "Kad uspori upit u bazi naloga, problem se vidi u obe varijante. Prvo proveravamo plan upita, čekanje na konekciju i zaključavanja. Tek onda biramo promenu i ponavljamo merenje pri istom opterećenju.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Povezano · Simulacije usporene baze i pada spoljnog servisa" } },
      { title: "Oporavak proveravamo do kraja", paragraphs: [
        "Ponovno pokretanje procesa je prvi korak. Zatim proveravamo da li su upisani nalozi sačuvani, da li se red prazni i da li daje najviše jedno slanje po poslu u dogovorenom toku isporuke. Za zaseban servis planiramo i nadzor reda, ugovor između delova i pravila ponavljanja.",
      ] },
      { title: "Iz mog rada · Zajednička osnova za više servisa", flow: ["Opis servisa", "Testovi", "Objava", "Logovi i merenja na jednom mestu"], paragraphs: [
        "Kad ima više servisa, svakom trebaju objava, ključevi, ograničenje potrošnje i praćenje rada. Da se to ne pravi svaki put iznova, napravio sam zajedničku platformu. Servis jednom opiše šta mu treba, a platforma ga objavljuje tek kad testovi prođu.",
        "Pozivi AI modela idu kroz jednu tačku, gde se broje i ograničavaju. Veći deo prve faze je napravljen i proveren na probnom servisu. Cena ovog pristupa je dodatno održavanje, pa za jednu aplikaciju obično nije potreban.",
      ], solutions: [
        { title: "Platforma", href: "/sr/projects/platform", detail: "Stranica projekta i trenutna faza." },
      ] },
      { title: "Ideja · Agent koji traži uzrok kvara", flow: ["Namerno izazvan kvar", "Agent čita logove i merenja", "Poređenje sa pravim uzrokom"], paragraphs: [
        "Kad stane jedan od više servisa, trag je često razbacan. Incident Agent je zamišljen da ga skupi i predloži uzrok. Kvar izazivamo namerno, agentu ne kažemo koji je, pa njegov odgovor možemo da uporedimo sa istinom. Pristup je samo za čitanje i ništa ne popravlja sam.",
        "Ovo je za sada nacrt ideje, bez koda i rezultata.",
      ], solutions: [
        { title: "Incident Agent", href: "/sr/projects/incident-agent", detail: "Stranica projekta i trenutna faza." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Povezano · Kako moji projekti rade zajedno" } },
    ],
  },
  {
    slug: "provera-pre-produkcije",
    category: "Infrastruktura i DevOps",
    title: "Šta proveravamo pre puštanja u rad?",
    description: "Šta testiramo, koje bezbednosne provere radimo i kako pripremamo objavu i održavanje, uz simulacije usporene baze i pada spoljnog servisa.",
    sections: [
      { title: "Provera funkcija i integracija", paragraphs: ["Jedinični testovi pokrivaju pravila poput obračuna ili promene statusa. Integracioni testovi proveravaju bazu, naplatu i spoljne sisteme. U pregledniku prolazimo ključne korisničke tokove i pristupačnost, a probno okruženje koristimo za prihvatne testove sa ljudima koji će raditi u sistemu."] },
      { title: "Pristup, greške i oporavak", paragraphs: ["Kod bezbednosnog pregleda proveravamo uloge, tajne, konfiguraciju, zavisnosti i zapis događaja. U opsegu koristimo OWASP ASVS kao osnovu za proveru relevantnih kontrola. Za izdanje dogovaramo monitoring, opterećenje koje sistem treba da podnese, povratak prethodne verzije i probu vraćanja rezervne kopije."] },
      { title: "Kako nalazimo usko grlo", flow: ["Pratimo spor zahtev", "Merimo čekanje po delu sistema", "Ponovimo merenje posle izmene"], paragraphs: [
        "Kada je ekran spor, prvo pratimo koliko vremena odlazi na spoljne servise, čekanje na konekciju, SQL upite i aplikaciju. Ako merenje ukaže na bazu, pregledamo plan upita, indekse, zaključavanja i opterećenje. Ako posao čeka u redu, gledamo njegovu starost i koliko ga brzo radnici preuzimaju.",
        "U radu na FairMaterials-u skratio sam učitavanje izveštaja sa 2,8 na 0,55 sekundi. OWL prikaz dobija podatke preko JSON ruta sa materijalizovanih SQL prikaza koji se osvežavaju po redosledu zavisnosti. Takva odluka prebacuje deo rada sa otvaranja ekrana na osvežavanje izveštaja, pa je važno dogovoriti i pratiti koliko sveži podaci treba da budu.",
      ] },
      { title: "Kako projektujemo za otkaz", architecture: "reliability", flow: ["Prekinemo zavisnost u probi", "Proverimo šta korisnik vidi", "Vratimo sistem i ponovimo posao"], paragraphs: [
        "Pre objave dogovaramo koji deo sistema sme da sačeka, kako se vidi delimičan neuspeh i šta mora da se sačuva pre potvrde korisniku. U probnom okruženju simuliramo nedostupnu bazu ili spoljni servis, merimo gde se zahtevi gomilaju i proveravamo oporavak bez duplog upisa.",
        "Na primer, kad je uvoz podataka podeljen u manje poslove, čuvamo napredak za nastavak posle prekida. U naplati koristimo stabilnu referencu potvrde i ključ porudžbine za isporuku. Cilj je da ponovno izvršavanje vrati posao u ispravno stanje.",
      ] },
      { title: "Lekcija iz projekata", paragraphs: ["Kod asistenta primeri lepih odgovora pokrivaju samo deo posla. Vredi isprobati pitanja bez izvora, dvosmislene upite i nedostupan servis, pa pogledati i neuspele rezultate. Sličan princip važi za poslovne aplikacije: testiramo ponovljenu fakturu, prekid veze i korisnika bez dozvole, pre nego što stvarni posao zavisi od tog toka."] },
      { title: "Iz mog rada · 52 provere jednog asistenta", flow: ["Pitanja sa poznatim očekivanjima", "Ocena odgovora", "Prolaz ili zabrana objave"], paragraphs: [
        "Za raniji asistent na ovom sajtu napravio sam zajednički alat za evaluacije. Od 7. do 18. decembra 2026. zabeležene su 52 provere: 31 je prošla, 11 je palo, a 10 nije završeno. Sve su objavljene, i one loše.",
        "Prolaz ne znači da je svaki odgovor bio tačan. U proveri od 18. decembra 49 od 55 primera je prošlo, a granice su bile ispunjene. Ista pitanja smo koristili i dok smo ga popravljali, a neka pravila smo usput ublažili, pa bi na novim pitanjima mogao da prođe slabije. Zato uz ocenu objavljujemo pojedinačne primere i spisak tih izmena.",
        "Nezavršenu proveru ne računamo kao prolaz. Ako model ne odgovori ili se potroši dnevni limit, ne znamo koliko je nova verzija dobra.",
      ], solutions: [
        { title: "Rezultati asistenta", href: "/projects/ask-boris/evals", detail: "Sve provere i pojedinačni primeri, na engleskom." },
        { title: "Zašto smo ga povukli", href: "/sr/blog/besplatan-ai-pretplata-ili-api", detail: "Šta je pokazala proba sa besplatnim modelima." },
        { title: "Evaluacije", href: "/sr/projects/evals", detail: "Kako radi zajednički alat." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Povezano · Kako moji projekti rade zajedno" } },
    ],
    sources: [
      { label: "OWASP ASVS", url: "https://owasp.org/projects/asvs/" },
      { label: "PostgreSQL: čitanje plana upita", url: "https://www.postgresql.org/docs/current/using-explain.html" },
    ],
    project: { label: "Primeri objavljenih evaluacija", href: "/projects/ask-boris/evals" },
  },
  {
    slug: "od-brenda-do-objave",
    category: "Dizajn i sadržaj",
    title: "Od vizuelnog identiteta do prve objave",
    description: "Kako se dizajn, fotografija i video povezuju oko konkretnog poslovnog cilja.",
    sections: [
      { title: "Dizajn i vizuelni identitet", designWorkflow: true, paragraphs: ["Za novi salon ili prodavnicu brend identitet uključuje znak, tipografiju i pravila primene. Grafički dizajn pretvara identitet u cenovnike, ambalažu i materijale za mreže. UI/UX pokriva tok poput zakazivanja ili uplate, od skice u Figmi do provere na telefonu. Za lični brend biramo portret i materijal za profil koji su dosledni načinu na koji osoba radi."] },
      { title: "Fotografija", paragraphs: ["Prodavnici hardvera trebaju dosledni kadrovi proizvoda za katalog, a uslužnoj firmi fotografije tima i prostora za sajt. Portretna sesija ima jasan kadar i format primene. Za događaj ili venčanje unapred dogovaramo listu trenutaka i način isporuke. Za restauraciju stare fotografije prvo procenjujemo oštećenja i dogovaramo nivo obrade."] },
      { title: "Video montaža", paragraphs: ["Kratki formati prenose jedan savet ili proizvod po objavi. Duži intervju traži strukturu, čist zvuk i poglavlja. Za lansiranje kanala pripremamo prvu seriju i formate. Promo montaža u alatu kao što je DaVinci Resolve prati cilj kampanje, a porodični film prati priču iz odobrenih snimaka. AI može pomoći u titlovima, obradi ili generisanju kadra uz dogovor o pravima i ljudski pregled."] },
    ],
  },
  {
    slug: "budzet-za-softver",
    category: "Planiranje i budžet",
    title: "Kako proceniti budžet za softver i AI?",
    description: "Od čega zavisi cena sajta, aplikacije i AI-ja kad ih naručujete u Srbiji, zašto se ponude razlikuju i šta plaćate posle objave.",
    sections: [
      { title: "Od čega zavisi cena sajta?", paragraphs: [
        "Kibnet ne objavljuje iznose: svaka cena je na upit i potvrđuje se pisanom ponudom pre početka rada. Kod sajta zavisi od broja stranica i jezika, od toga ko priprema tekstove i fotografije i od toga da li sajt treba nešto da radi, na primer da prima rezervacije. Ovo su uobičajeni oblici posla.",
      ], solutions: [
        { title: "Sajt od jedne stranice", detail: "dizajn za vas, kontakt forma, prikaz na telefonu i vaš domen." },
        { title: "Poslovni sajt", detail: "do 10 stranica na dva jezika, sadržaj koji sami menjate, blog ili zakazivanje." },
        { title: "Prodavnica ili posebne funkcije", detail: "proizvodi, naplata i dostava, ili kod za ono što običan sajt ne može." },
      ] },
      { title: "Od čega zavisi cena aplikacije?", paragraphs: [
        "Najviše košta ono što se na prvi pogled ne vidi: ko šta sme da vidi, šta se dešava kad uplata ne prođe i kako se aplikacija povezuje sa programima koje već koristite. Zato krećemo od jednog procesa, a ostalo dodajemo kad prva verzija bude u upotrebi.",
      ], solutions: [
        { title: "Interni alat", detail: "prijava, baza podataka i 3–5 ekrana za jedan proces, na primer za radne naloge." },
        { title: "Aplikacija koja se instalira iz pregledača", detail: "nalozi, kalendar i zakazivanje, bez prodavnica aplikacija." },
        { title: "Portal za klijente", detail: "nalozi za kupce, praćenje statusa, fajlovi i poruke." },
        { title: "Aplikacija za iPhone i Android", detail: "prva verzija sa nalozima, zakazivanjem i obaveštenjima. Naplata i administracija povećavaju obim." },
        { title: "Veći sistem", detail: "više vrsta korisnika, veza sa postojećim sistemima i izveštaji." },
      ] },
      { title: "Od čega zavisi cena AI-ja i automatizacije?", paragraphs: [
        "Ako se posao može opisati jednim pravilom, dovoljna je obična automatizacija i AI vam ne treba. AI ima smisla kad neko mora da pročita tekst, na primer mejl ili fakturu. Tada u cenu ulaze i provere na vašim primerima i korak u kom osoba odobrava rezultat.",
      ], solutions: [
        { title: "Jednostavna automatizacija", detail: "dva povezana alata, na primer forma koja upisuje u tabelu i šalje mejl." },
        { title: "Čet asistent na sajtu", detail: "odgovara iz vaših čestih pitanja i cenovnika i prebacuje razgovor na osobu." },
        { title: "Proces sa AI korakom", detail: "AI čita, razvrstava ili piše nacrt, a osoba odobrava." },
        { title: "Asistent povezan sa vašim sistemima", detail: "zakazuje, proverava porudžbine ili upisuje u CRM, u četu ili preko telefona." },
        { title: "Povezani procesi", detail: "jedan proces kroz više sistema, sa praćenjem rada." },
        { title: "Privatni AI i obrada dokumenata", detail: "zavisi od dokumenata, opreme i toga gde podaci smeju da budu." },
      ] },
      { title: "Zašto se ponude toliko razlikuju?", paragraphs: [
        "U Srbiji se objavljene cene veoma razlikuju. U jednom pregledu osam javnih paketa četiri domaće agencije, iz marta 2026, najskuplji paket košta višestruko više od najjeftinijeg. Širok je i prosečan raspon koji je Biznis.rs početkom 2023. naveo za mobilne aplikacije.",
        "Jeftin paket je često gotova tema u koju se unesu vaši podaci. Ako vam treba samo da vas ljudi nađu i pozovu, to može biti dobar izbor. Naša ponuda je viša od takvog paketa jer dizajn i kod pravimo za vaš posao i proveravamo ih pre objave.",
        "Za firme iz EU važi druga računica: tamo se obično polazi od satnice, kakve daje istraživanje platforme freelancermap o IT frilenserima u Nemačkoj, Austriji i Švajcarskoj za 2026. Kad poredite ponude, tražite da u svakoj piše isti obim: broj stranica ili ekrana, jezici, povezivanja, provere i ko održava rešenje.",
      ] },
      { title: "Šta plaćate i posle objave?", paragraphs: [
        "Cena izrade nije ceo budžet. Pre početka tražite spisak mesečnih i godišnjih troškova i proverite da se domen i nalozi vode na vaše ime.",
      ], solutions: [
        { title: "Domen i hosting", detail: "plaćaju se godišnje ili mesečno, i kad se na sajtu ništa ne menja." },
        { title: "Provizije", detail: "banka ili pružalac naplate uzima deo svake kartične uplate." },
        { title: "Korišćenje AI-ja", detail: "kod API-ja raste sa brojem poruka i dokumenata. Unapred odredite mesečni limit." },
        { title: "Prodavnice aplikacija", detail: "Apple naplaćuje godišnju članarinu za programere, a Google jednokratnu registraciju." },
        { title: "Održavanje", detail: "ispravke, bezbednosna ažuriranja i manje izmene. Dogovara se posebno." },
      ] },
      { title: "Kako čitamo procenu", budgetComparison: true, paragraphs: [
        "Prvo zapisujemo šta ulazi u prvu verziju i kako ćemo proveriti da radi. Čišćenje podataka, licence i podršku navodimo odvojeno, da vidite šta može da sačeka. Primer ispod pokazuje šta se dešava kad se usred posla doda nova funkcija.",
        "Ako još ne znate šta vam treba, prvi razgovor do sat vremena je besplatan. Posle njega dobijate obim i cenu u pisanoj ponudi.",
      ] },
    ],
    sources: [
      { label: "Pregled cena sajtova u Srbiji, mart 2026", url: "https://bezsajta.pages.dev/en/blog/koliko-kosta-izrada-sajta-srbija-2026" },
      { label: "Biznis.rs: cena mobilne aplikacije u Srbiji, 2023", url: "https://biznis.rs/vesti/srbija/koliko-kosta-izrada-mobilne-aplikacije-u-srbiji/" },
      { label: "freelancermap: satnice IT frilensera, 2026", url: "https://www.freelancermap.com/blog/freelance-market-study-germany/" },
      { label: "Apple: članarina za programere", url: "https://developer.apple.com/support/compare-memberships/" },
      { label: "Google Play: registracija programera", url: "https://support.google.com/googleplay/android-developer/answer/6112435" },
    ],
  },
  {
    slug: "n8n-ai-workflow",
    category: "AI i automatizacija",
    title: "Šta možemo da automatizujemo u svakodnevnom radu?",
    description: "Podsetnici, odobravanja, cenovnici i fakture. Primeri sa Make-om, Power Automate-om, n8n-om i softverom po meri.",
    sections: [
      { title: "Automatizacije prema zadatku", paragraphs: [
        "Alat biramo prema sistemima koje firma već koristi, pravilima koja proces mora da poštuje i tome ko odobrava promene.",
      ], solutions: [
        { title: "Podsetnici i obaveštenja", anchor: "calendar-reminder-workflow", detail: "Ugrađena opcija kalendara za jednostavne podsetnike. Make ili n8n mogu da povežu kalendar, mejl i SMS uz proveru statusa rezervacije." },
        { title: "Odobravanja troškova i zahteva", detail: "Power Automate može da pošalje zahtev za odobrenje u Microsoft 365 okruženju i sačeka odluku odgovorne osobe." },
        { title: "Cenovnici i periodični izveštaji", anchor: "supplier-workflow", detail: "Skripta u Pythonu ili Go-u normalizuje tabele i uparuje šifre. Planer zadataka ili n8n pokreće obradu i šalje pregled rezultata." },
        { title: "Prijem faktura i dokumenata", anchor: "invoice-workflow", detail: "OCR čita sken, a AI može da predloži polja. Pravila provere zbir i duplikate, a osoba potvrđuje nacrt pre upisa." },
        { title: "Povezivanje starog programa za zalihe", anchor: "inventory-integration", detail: "Adapter prevodi CSV i pravila starog sistema u API za pregled i uvoz. Namenski ekran timu daje izbor šta da odobri." },
      ] },
      { title: "Wrapper i integracija po meri · Stari program za zalihe", inventoryIntegration: true, paragraphs: [
        "Prodavnica već koristi program koji izvozi zalihe i prima grupne CSV uvoze. n8n zakazuje pripremu pregleda i javlja timu da postoje promene. Naš adapter čita format starog programa, uparuje šifre i poredi podatke. Portal za pregled prikazuje razlike i šalje adapteru samo odobrene redove. Adapter zatim priprema uvoz u formatu koji postojeći program prihvata.",
      ] },
      { title: "Rezervacije · Podsetnici iz kalendara", calendarReminderWorkflow: true, flow: ["Zakazan termin", "Provera statusa", "Jedan podsetnik"], paragraphs: [
        "Tim šalje podsetnike ručno i povremeno pošalje poruku i za otkazan termin. Povežemo kalendar sa mejlom ili SMS servisom. Zadatak u dogovoreno vreme čita status rezervacije i šalje poruku samo jednom. Za ovakav tok obično su dovoljni postojeća opcija u kalendaru ili n8n sa vremenskim okidačem i pravilima.",
      ] },
      { title: "Nabavka · Poređenje cenovnika dobavljača", supplierWorkflow: true, flow: ["Preuzmi CSV i XLSX", "Upari šifre", "Prikaži promene"], paragraphs: [
        "Prodavnica računara dobija tabele od tri dobavljača. Skripta u Go-u ili Pythonu izjednači nazive kolona i valute, upari šifre artikala i napravi dnevni pregled novih cena. n8n može da zakaže pokretanje i pošalje izveštaj. Nabavka vidi koje stavke traže ručnu proveru pre nego što išta uveze.",
        "Proveravamo duplikate, nepoznate šifre i nedostupan fajl. Merimo vreme koje čovek provede pregledajući razlike i koliko automatskih uparivanja mora da ispravi.",
      ] },
      { title: "Prijem dokumenata · Nacrt za ljudsku proveru", invoiceWorkflow: true, flow: ["PDF ili sken", "Predlog polja", "Provera i izvoz"], paragraphs: [
        "Kada dobavljači šalju fakture različitog izgleda, OCR može da izdvoji tekst sa skena, a model može da predloži broj dokumenta, datume i stavke. Pravila proveravaju zbir i duplikate. Osoba zadužena za obradu potvrđuje podatke pre uvoza. n8n je jedna opcija za povezivanje tih koraka. Složeniji red sa zahtevima za oporavak i evidenciju možemo da razvijemo kao zaseban servis.",
        "Na početku uzimamo uzorak stvarnih dokumenata sa odobrenjem. Testiramo čitljiv i nečitljiv sken, pogrešan zbir i nedostajuće polje, pa merimo tačnost po polju i broj ručnih ispravki.",
      ] },
      { title: "Iz mog rada · Od računa do nacrta u Odoo-u", flow: ["Račun", "Pročitana polja", "Pregled uz dokument", "Nacrt računa u Odoo-u"], paragraphs: [
        "Doc Intake projektujem za jedan jasan posao: ulazni račun na engleskom postaje nacrt u Odoo-u. Osoba vidi pročitane podatke pored samog dokumenta, ispravlja ih i prihvata ili odbija. Bez tog koraka ništa ne ide dalje.",
        "Alat može da napravi samo nacrt, i to za dobavljača koji već postoji. Ne knjiži, ne plaća i ne briše. Tačnost se meri po polju, na izmišljenim računima čije su tačne vrednosti unapred poznate. Dizajn je završen, a prvi deo je u izradi.",
      ], solutions: [
        { title: "Doc Intake", href: "/sr/projects/doc-intake", detail: "Stranica projekta i trenutna faza." },
      ], relatedArticle: { slug: "kako-projekti-rade-zajedno", label: "Povezano · Kako moji projekti rade zajedno" } },
    ],
    sources: [
      { label: "n8n: povezivanje alata i obrada podataka", url: "https://docs.n8n.io/" },
      { label: "n8n: izvlačenje strukturiranih podataka iz teksta", url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.information-extractor" },
      { label: "n8n: zakazivanje obrade", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger" },
      { label: "n8n: čitanje CSV i XLSX fajlova", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.extractfromfile" },
      { label: "n8n: pozivanje postojećih API-ja", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest" },
      { label: "n8n: kod unutar toka", url: "https://docs.n8n.io/build/code-in-n8n/using-the-code-node" },
      { label: "Make: zakazivanje automatizacije", url: "https://help.make.com/schedule-a-scenario" },
      { label: "Microsoft: odobravanja u Power Automate-u", url: "https://learn.microsoft.com/en-us/power-automate/get-started-approvals" },
    ],
  },
  {
    slug: "github-pr-analiza",
    category: "AI i automatizacija",
    title: "Kako analiziramo GitHub izmene za obuku AI-ja?",
    description: "Kako od spojenog pull request-a nastaje zadatak za AI na platformi Helix i zašto većinu kandidata treba odbaciti što ranije.",
    sections: [
      { title: "Od ispravljene greške do zadatka za AI", flow: ["Spojen pull request", "Provera kandidata", "Zadatak sa poštenim testovima"], paragraphs: [
        "Na platformi Helix kompanije micro1 pišem zadatke iz softverskog inženjerstva za obuku i proveru AI modela. Zadatak polazi od stvarne izmene na GitHub-u. Model dobija kod pre ispravke i opis greške, a testovi razlikuju ispravno rešenje od pogrešnog.",
        "Većina izmena nije dobar kandidat. Ispravka je prelaka, ne može pošteno da se testira ili je neko već radi. To treba saznati pre nego što potrošimo sate i kredite za modele. Zato sam napravio Scout, lokalni alat koji uz svaku ocenu pokazuje razlog.",
      ] },
      { title: "Pitanja na koja prvo odgovaramo", paragraphs: [
        "Scout proverava devet pravila. Ovo su četiri grupe u koje mogu da se svrstaju.",
      ], solutions: [
        { title: "Da li je ovo prava greška?", detail: "Izmena treba da popravi grešku sa jednim jasnim simptomom. Promena ukusa ili nova funkcija nemaju jedno ispravno rešenje." },
        { title: "Da li traži razmišljanje?", detail: "Ispravka obuhvata bar dva mesta u kodu, a odgovor nije već zapisan u dokumentaciji. Slika ili snimak ekrana treba stvarno da pomognu u rešavanju." },
        { title: "Može li pošteno da se oceni?", detail: "Testovi prihvataju svako ispravno rešenje, a okruženje može ponovo da se podigne u Docker-u." },
        { title: "Da li je slobodno?", detail: "Proveravamo da neko drugi već ne radi na istoj izmeni." },
      ] },
      { title: "Prvo jeftine provere", pullRequestReview: true, paragraphs: [
        "Čitanje podataka sa GitHub-a ne troši kredite. Docker i pokušaj jeftinijeg modela koštaju, pa dolaze tek kada kandidat prođe prethodni korak. Plaćeni poslovi idu jedan po jedan i imaju dnevni budžet.",
        "Najvažnija lekcija je da neuspeh modela ne znači uvek da je zadatak težak. Ako je test odbio ispravno rešenje, taj pokušaj ne dokazuje ništa. Prvo popravljamo test, pa ponavljamo proveru.",
      ] },
      { title: "Šta ostaje na računaru, a šta odlučuje čovek", paragraphs: [
        "Scout je Python server sa SQLite bazom i jednom HTML stranicom. Radi samo na mom računaru i nema pristupne podatke za Helix. Listu ideja čita iz kartice pregledača u kojoj sam već prijavljen. Zadatke preuzimam i šaljem ručno.",
        "Isti redosled važi i za pregled koda ili obradu dokumenata u firmi: prvo besplatna pravila, zatim skuplja provera, uz razlog za svaku ocenu i osobu koja donosi odluku.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Povezano · Šta proveravamo pre puštanja u rad" } },
    ],
    sources: [
      { label: "Scout: dokumentacija i izvorni kod", url: "https://github.com/bok1c4/scout" },
      { label: "GitHub: o pull request-ovima", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" },
    ],
  },
  {
    slug: "digitalna-privatnost",
    category: "Privatnost",
    title: "Virtuelne mašine, privatna komunikacija i Monero čvor",
    description: "Šta možemo da podesimo na vašoj opremi: odvojene Linux i Windows mašine, pristup kroz VPN i Tor, privatnu komunikaciju i Monero čvor.",
    sections: [
      { title: "Radni telefon i poverljivi razgovori", grapheneProfiles: true, messagingComparison: true, paragraphs: [
        "Novinaru može biti važno da zaštiti razgovor sa izvorom. Političaru ili njegovom timu može biti važno da odvoji javne naloge i društvene mreže od interne komunikacije. Za radni telefon razmatramo GrapheneOS na podržanom uređaju, uz praktičnu proveru aplikacija, ažuriranja, rezervnih kopija i oporavka naloga ako se telefon izgubi.",
        "SimpleX Chat za povezivanje sagovornika koristi pozivnicu i može da radi bez broja telefona ili javnog korisničkog imena. XMPP je federisan i omogućava izbor servera. Kada kompatibilni klijenti imaju uključen OMEMO, sadržaj razgovora je šifrovan od uređaja do uređaja. Čak i tada je važno ko vidi metapodatke, kako su podešena obaveštenja i šta se čuva u rezervnim kopijama.",
      ] },
      { title: "Šta sve može da radi u virtuelnoj mašini", paragraphs: [
        "Virtuelna mašina je poseban računar unutar vašeg računara ili servera. Može da ima svoj sistem, svoju mrežu i svoja pravila pristupa. Mašine postavljamo na opremi ili serveru koji vi izaberete, a pristup i ključevi ostaju kod vas.",
        "Na Linuxu to može da bude interni servis, baza ili Monero čvor. Windows mašina ima smisla kad program za knjigovodstvo ili stari alat radi samo na Windowsu, pa ga držimo odvojeno od ostatka mreže. Za osetljivo pregledanje može da postoji zasebna mašina čiji saobraćaj ide samo kroz Tor.",
        "Ponovljive korake pišemo kao skripte u Bash-u, PowerShell-u ili Python-u: pravljenje mašine iz istog šablona, firewall pravila, ažuriranja i rezervne kopije. Snimak stanja (snapshot) pomaže pre rizične izmene, ali ne menja rezervnu kopiju na drugom uređaju. Zato probamo i vraćanje podataka.",
      ] },
      { title: "Virtuelne mašine bez javne IP adrese", architecture: "privacy", paragraphs: [
        "Ako servis ne treba da bude dostupan sa interneta, mašini dajemo samo privatnu adresu. Administrativni pristup ide kroz VPN, a pravila firewall-a određuju koji uređaji i segmenti smeju da dođu do kog servisa. Proveravamo i pokušaje pristupa iz segmenta koji nema dozvolu, kao i ponašanje veze kad VPN tunel padne.",
        "Whonix odvaja aplikacije u Workstation-u od Gateway-a koji njihov saobraćaj prosleđuje kroz Tor. Kod toka koji ide prvo kroz VPN, pa kroz Tor, internet provajder vidi vezu sa VPN serverom. Za sajt na javnom vebu poslednja tačka tog toka je Tor izlazni čvor. Svaki deo puta ima drugačiji uvid u vezu. Dodatni hopovi menjaju kome poveravate koji deo saobraćaja, a dobit od kombinovanja VPN-a i Tor-a zavisi od podešavanja i toga od koga štitite podatke.",
      ] },
      { title: "Primer · Monero čvor, pregled i potpisivanje", moneroWorkflow: true, paragraphs: [
        "Ako želite da primate Monero bez oslanjanja na tuđ čvor, možemo da vam postavimo pun čvor sa sopstvenom kopijom lanca. Takav raspored smo već postavljali na Unix gateway-u. Čvor sinhronizuje i proverava lanac, view-only novčanik koristi privatni view key za pregled uplata, a odvojena mašina bez mrežne veze čuva privatni spend key i služi za potpisivanje transakcija.",
        "Zanimljiv detalj je da view-only novčanik sam prepoznaje primljene uplate. Za precizan prikaz potrošenih izlaza trebaju mu dodatni podaci iz novčanika koji ima ključ za potpisivanje. U edukativnoj prodavnici ovakav raspored omogućava da sistem proveri da li je narudžbina plaćena, dok mogućnost trošenja ostaje na odvojenom uređaju.",
      ] },
      { title: "Šta proba potpisivanja nauči", paragraphs: [
        "Ceo krug prvo prolazimo sa malim iznosom. Tada se vidi da li se fajlovi prenose pravim redom i da li osoba koja će to raditi zna šta proverava na ekranu.",
      ], solutions: [
        { title: "Prvo stanje, pa transakcija", detail: "View-only novčanik najpre dobije podatke o potrošenim izlazima. Transakciju pripremljenu pre toga brišemo i pravimo ponovo." },
        { title: "Adresa i iznos se čitaju pre potpisa", detail: "Mašina bez mreže prikazuje oba podatka. To je poslednje mesto na kom pogrešna adresa može da se uhvati." },
        { title: "Potpuno gašenje", detail: "Mašinu sa ključem gasimo do kraja. Snimak njene memorije mogao bi da sadrži otključan ključ." },
        { title: "Manje prostora na disku", detail: "Orezan (pruned) čvor štedi oko dve trećine prostora. Orezivanje postojeće baze ne smanjuje sam fajl, pa se za to pravi nova kopija." },
      ] },
      { title: "Kako biramo šta treba razdvojiti", paragraphs: [
        "Isti princip koristimo u razvoju softvera. Odvajamo deo koji prikazuje podatke od dela koji sme da izvrši osetljivu radnju. Kad je cilj manja zavisnost od jednog provajdera, upoređujemo sopstveno hostovanje i federisane opcije prema tome ko održava servis, ko ima pristup i kako se podaci prenose ili vraćaju ako jedan sistem otkaže.",
      ] },
    ],
    sources: [
      { label: "GrapheneOS: podržani uređaji i bezbednost", url: "https://grapheneos.org/faq" },
      { label: "SimpleX: korisnički vodič", url: "https://simplex.chat/docs/guide/readme.html" },
      { label: "XMPP Standards Foundation: OMEMO", url: "https://xmpp.org/extensions/xep-0384.html" },
      { label: "Whonix: Gateway i Workstation", url: "https://www.whonix.org/wiki/About" },
      { label: "Tor Project: kombinovanje Tor-a i VPN-a", url: "https://support.torproject.org/tor-browser/general/vpn-with-tor/" },
      { label: "Monero: potpisivanje van mreže i view-only novčanik", url: "https://docs.getmonero.org/cold-storage/offline-transaction-signing/" },
      { label: "Monero: udaljeni čvorovi", url: "https://docs.getmonero.org/interacting/remote-nodes/" },
      { label: "Tor Project: vidljivost saobraćaja uz Tor i HTTPS", url: "https://support.torproject.org/about-tor/security/https-encryption-and-tor/" },
      { label: "Mullvad: primer ponašanja tokom prekida veze", url: "https://mullvad.net/en/help/using-mullvad-vpn-app" },
      { label: "Monero: uloga punog čvora", url: "https://docs.getmonero.org/interacting/monerod-reference/" },
      { label: "Monero: šta vidi view-only novčanik", url: "https://web.getmonero.org/resources/user-guides/view_only.html" },
      { label: "SimpleX: privatno rutiranje poruka", url: "https://simplex.chat/faq/#does-simplex-protect-my-ip-address" },
      { label: "SimpleX: preseljenje podataka na novi uređaj", url: "https://simplex.chat/docs/guide/managing-data.html#migrate-to-another-device" },
      { label: "XMPP Standards Foundation: arhiva poruka (MAM)", url: "https://xmpp.org/extensions/xep-0313.html" },
      { label: "GrapheneOS: odvojeni korisnički profili", url: "https://grapheneos.org/features#improved-user-profiles" },
      { label: "GrapheneOS: pristup fajlovima i kontaktima", url: "https://grapheneos.org/usage#storage-access" },
      { label: "Whonix: rizici kombinovanja Tora i tunela", url: "https://www.whonix.org/wiki/Tunnels/Introduction" },
      { label: "cloud-init: podešavanje Linux mašine pri prvom pokretanju", url: "https://docs.cloud-init.io/en/latest/" },
      { label: "Microsoft: PowerShell skripte", url: "https://learn.microsoft.com/en-us/powershell/scripting/overview" },
      { label: "Monero: orezivanje (pruning) čvora", url: "https://www.getmonero.org/resources/moneropedia/pruning.html" },
    ],
  },
  {
    slug: "vpn-provera-prekida",
    category: "Privatnost",
    title: "Da li VPN stvarno štiti kad veza padne?",
    description: "Kako proveravamo da saobraćaj računara i virtuelnih mašina staje kad VPN tunel padne, umesto da nastavi mimo njega.",
    sections: [
      { title: "Poruka „povezano“ nije dovoljan dokaz", paragraphs: [
        "Aplikacija pokazuje da je VPN uključen. To ne govori šta se dešava kad proces padne, kad se računar tek podiže ili kad laptop pređe sa kabla na Wi-Fi. Baš tada deo saobraćaja može da ode direktno preko internet provajdera.",
        "Zaštita pri prekidu (kill switch) i režim zaključavanja (lockdown) često se mešaju. Kod Mullvad-a, na primer, kill switch radi dok aplikacija održava vezu. Lockdown odlučuje šta sme da prođe i kad je VPN isključen. Ako računar nikad ne treba da izađe na internet bez VPN-a, treba uključiti i taj režim.",
      ] },
      { title: "Četiri sloja koji ne zavise jedan od drugog", paragraphs: [
        "Kad na istom računaru rade i virtuelne mašine, njihov saobraćaj prolazi kroz druga pravila nego saobraćaj samog računara. Zato zaštitu postavljamo na više mesta. Greška u jednom sloju tada ne otvara put napolje.",
      ], solutions: [
        { title: "Izlaz vezan za tunel", detail: "Mreža virtuelnih mašina sme da prosleđuje saobraćaj samo na uređaj VPN tunela. Kad tunela nema, nema ni izlaza." },
        { title: "Firewall koji podrazumevano odbija", detail: "Prosleđeni saobraćaj se odbija ako nijedno pravilo izričito ne kaže da sme da prođe." },
        { title: "Bez rezervne rute", detail: "Podrazumevana ruta ide kroz tunel. Proveravamo da se posle pada ne vrati na običnu vezu." },
        { title: "Mašina bez puta ka internetu", detail: "Osetljiva mašina je na internoj mreži i do interneta može samo preko gateway-a." },
      ] },
      { title: "Prvo ga namerno pokvarimo", flow: ["Snimamo saobraćaj na mrežnoj kartici", "Prekinemo VPN", "Tražimo pakete mimo tunela"], paragraphs: [
        "Snimamo na fizičkoj mrežnoj kartici, jer se u tunelu vidi samo ono što je već zaštićeno. Vezu ka VPN serveru izdvojimo, pa pregledamo šta je ostalo. ARP i DHCP su deo rada lokalne mreže i njih očekujemo.",
        "Dok snimanje traje, ručno prekinemo vezu, ugasimo VPN proces, promenimo server, uspavamo računar i promenimo mrežu. Za proveru podizanja sistema snimamo sa drugog uređaja. Svaki test ima unapred zapisan očekivani ishod.",
      ] },
      { title: "Šta se lako previdi", paragraphs: [
        "Najopasniji je slučaj kad aplikacija kaže da radi, a pravila firewall-a nisu učitana. Zato posle ažuriranja kernela i VPN aplikacije proveravamo sama pravila, a ne ikonicu.",
      ], solutions: [
        { title: "IPv6", detail: "Pravila napisana samo za IPv4 ne pokrivaju IPv6. Obe verzije proveravamo odvojeno." },
        { title: "Izuzeci (split tunneling)", detail: "Izuzeta aplikacija namerno ide mimo VPN-a. Taj spisak treba da bude kratak i poznat." },
        { title: "Android", detail: "Mullvad vodi javni spisak curenja koja VPN aplikacija ne može sama da spreči, poput provere veze koju radi sistem." },
      ] },
      { title: "Koliko VPN ispred Tora pomaže", paragraphs: [
        "Internet provajder tada vidi VPN vezu, a VPN provajder vidi da koristite Tor. Poverenje ste preneli na drugu firmu. Dokumentacija Whonix-a dovodi u pitanje da li takav redosled uopšte donosi dodatnu zaštitu.",
        "Zato prvo pitamo od koga štitite podatke. Nekad je dovoljan Tor, nekad VPN, a nekad mašina koja uopšte nema mrežu. Na kraju dobijate spisak testova sa rezultatima, koji možete da ponovite posle svake veće izmene.",
      ], relatedArticle: { slug: "digitalna-privatnost", label: "Povezano · Virtuelne mašine, privatna komunikacija i Monero čvor" } },
    ],
    sources: [
      { label: "Mullvad: kill switch, lockdown i pravila firewall-a", url: "https://github.com/mullvad/mullvadvpn-app/blob/main/docs/security.md" },
      { label: "Mullvad: poznata curenja po sistemima", url: "https://github.com/mullvad/mullvadvpn-app/blob/main/docs/known-issues.md" },
      { label: "libvirt: vezivanje mreže za jedan izlazni uređaj", url: "https://libvirt.org/formatnetwork.html" },
      { label: "Whonix: kombinovanje VPN-a i Tora", url: "https://www.whonix.org/wiki/Tunnels/Introduction" },
    ],
  },
  {
    slug: "prenos-podataka-bez-rupa",
    category: "Infrastruktura i DevOps",
    title: "Kako prenosimo podatke bez rupa i duplikata?",
    description: "Kako dugačka obrada nastavlja posle prekida i kako drugi sistem dobija svaku promenu, na primeru onlajn prodavnice.",
    sections: [
      { title: "Obrada stane na pola", paragraphs: [
        "Zamislite prodavnicu koja svake noći preračunava izveštaj iz nekoliko godina porudžbina. Posle sat vremena server se restartuje. Da li posao kreće ispočetka? Da li je pola izveštaja novo, a pola staro? Da li su neke porudžbine uračunate dvaput?",
        "Takve poslove razvijam u Odoo modulima koji obrađuju knjigovodstvene, nabavne i skladišne zapise. Primer sa prodavnicom je izmišljen, a pravila su ista.",
      ] },
      { title: "Posao koji ume da nastavi", flow: ["Uzmi sledeći deo", "Obradi i sačuvaj", "Zabeleži dokle si stigao"], paragraphs: [
        "Veliki posao delimo na manje delove i posle svakog čuvamo rezultat i mesto do kog smo stigli. Posle prekida posao nastavlja od poslednjeg sačuvanog dela.",
      ], solutions: [
        { title: "Jedan radnik po poslu", detail: "Pre početka posao se zaključa u bazi, na primer kroz advisory lock u PostgreSQL-u, da ga dva procesa ne rade istovremeno." },
        { title: "Ponavljanje bez posledica", detail: "Isti deo može da se obradi dvaput, a rezultat ostaje isti. To je idempotentnost." },
        { title: "Zamena u jednom koraku", detail: "Novi rezultat se priprema sa strane i zamenjuje stari tek kad je ceo gotov. Neuspela obrada ne ostavlja prazan izveštaj." },
      ] },
      { title: "Drugi sistem traži samo promene", flow: ["Traži promene posle poslednje", "Upiši ih kod sebe", "Potvrdi prijem"], paragraphs: [
        "Skladište podataka ili drugi program ne mora svaki put da kopira celu bazu. Pamti dokle je stigao i traži samo ono što je došlo posle toga. Napravio sam prototip takvog API-ja: šalje promene u paketima i pomera se napred tek kad druga strana potvrdi prijem.",
        "Ako potvrda izostane, isti paket se šalje ponovo. Podatak tako može da stigne dvaput, ali se ne preskače. Zato primalac upisuje po identifikatoru zapisa, pa drugi dolazak samo potvrdi postojeće stanje.",
      ] },
      { title: "Obrisan zapis ne može sam da se javi", paragraphs: [
        "Kad porudžbina nestane iz baze, upit za izmenjene redove je više ne vidi. Drugi sistem je onda i dalje prikazuje. Brisanje zato beležimo kao poseban događaj i čuvamo ga dok ga svi primaoci ne preuzmu.",
        "Isto važi za prvo povezivanje: potreban je početni snimak podataka, a zatim promene od tog trenutka, bez rupe između njih.",
      ] },
      { title: "Šta probamo pre puštanja u rad", paragraphs: [
        "Ugasimo proces usred obrade. Pošaljemo isti paket dvaput. Zadržimo potvrdu. Obrišemo zapis dok prenos traje. Na kraju uporedimo broj zapisa i zbirove na obe strane. Ako se slažu posle svega toga, vredi verovati i običnom danu.",
        "Za mali obim ovo često nije potrebno. Ako noćna kopija traje minut i niko ne čeka sveže podatke, jednostavna kopija je bolji izbor.",
      ], relatedArticle: { slug: "provera-pre-produkcije", label: "Povezano · Šta proveravamo pre puštanja u rad" } },
    ],
    sources: [
      { label: "PostgreSQL: advisory lock i zaključavanje", url: "https://www.postgresql.org/docs/current/explicit-locking.html" },
      { label: "PostgreSQL: upis ili izmena u jednom koraku", url: "https://www.postgresql.org/docs/current/sql-insert.html" },
      { label: "Microservices.io: ponovljene poruke i idempotentan primalac", url: "https://microservices.io/patterns/data/transactional-outbox.html" },
      { label: "Debezium: promene, brisanja i početni snimak iz PostgreSQL-a", url: "https://debezium.io/documentation/reference/stable/connectors/postgresql.html" },
    ],
  },
  {
    slug: "kako-projekti-rade-zajedno",
    category: "AI i automatizacija",
    title: "Od računa u PDF-u do unosa u Odoo: kako moji projekti rade zajedno",
    description: "Šta je portfolio-workspace, koji problem rešava i šta je od toga gotovo, objašnjeno na jednom računu.",
    sections: [
      { title: "Šta je ovo?", paragraphs: [
        "Portfolio-workspace je moj javni projekat u kome gradim nekoliko AI alata za posao i sve što im treba da rade pouzdano: mesto gde se izvršavaju, provere pre objave i praćenje grešaka. Zamišljen je kao mala firma: ima dokumente koje treba uneti, poslovni program u koji se unose i ljude koji odobravaju izmene.",
        "Pravim ga da pokažem ceo put, a ne samo demo. Lako je napraviti asistenta koji jednom tačno odgovori. Teže je znati da li će raditi i sutra, ko je odobrio izmenu i šta se desi kad pogreši. Podaci u projektu su izmišljeni, bez podataka klijenata.",
      ] },
      { title: "Primer: račun stiže u PDF-u", flow: ["Račun u PDF-u", "Pročitani podaci", "Čovek proverava", "Nacrt u Odoo-u", "Zapis ko je odobrio"], paragraphs: [
        "Dobavljač pošalje račun. Doc Intake čita dobavljača, datum, stavke i iznose i stavlja ih u red za pregled. Osoba vidi šta je pročitano, ispravi grešku i prihvati.",
        "Tek tada Odoo Copilot pravi nacrt u Odoo-u, poslovnom programu za prodaju, nabavku i knjigovodstvo. Zahtev bez prihvatanja odbija. Uz svaki upis ostaje zapis da je odobren. AI čita dokument, a odluku donosi čovek.",
        "Ovo je dogovoreni tok. Oba alata su još u izradi, pa ga za sada opisuje dokumentacija, a ne javni demo.",
      ] },
      { title: "Koji delovi postoje i čemu služe", paragraphs: [
        "Svaki deo radi jedan posao i može da se menja bez prepravljanja ostalih. Šta tačno razmenjuju zapisano je unapred, kao ugovor između dva dela.",
      ], solutions: [
        { title: "Doc Intake", href: "/sr/projects/doc-intake", detail: "Pretvara PDF i sken u podatke koje čovek može da proveri." },
        { title: "Odoo Copilot", href: "/sr/projects/odoo-copilot", detail: "Odgovara na pitanja iz Odoo-a. Podrazumevano samo čita, a za izmenu traži odobrenje." },
        { title: "Incident Agent", href: "/sr/projects/incident-agent", detail: "Treba da traži uzrok kvara u logovima i merenjima, bez prava da bilo šta menja." },
        { title: "Platforma", href: "/sr/projects/platform", detail: "Zajednička osnova: objava, pristup AI modelima, ograničenje potrošnje i praćenje rada." },
        { title: "Evaluacije", href: "/sr/projects/evals", detail: "Pušta iste test primere pre objave i beleži šta je prošlo, a šta nije." },
        { title: "Sajt", href: "/sr/projects/site", detail: "Mesto na kom su projekti, dokumentacija i rezultati dostupni svima." },
      ] },
      { title: "Kako izmena stiže do korisnika", flow: ["Izmena koda", "Testovi", "Provera AI odgovora", "Objava", "Praćenje rada"], paragraphs: [
        "Običan test proverava da li dugme radi. AI odgovor može da izgleda ubedljivo i da bude pogrešan, zato ima posebnu proveru: skup pitanja sa poznatim očekivanjima i granicu koju mora da pređe. Ako je ne pređe, nova verzija se ne objavljuje.",
        "Rezultati se čuvaju i kad su loši. Neuspešna proba pokazuje šta treba popraviti i sprečava da se ista greška vrati.",
      ] },
      { title: "Šta je gotovo, a šta nije", paragraphs: [
        "Stanje na dan 22. decembra 2026. Aktuelna faza piše na stranici svakog projekta.",
      ], solutions: [
        { title: "Radi", detail: "Ovaj sajt, veći deo prve faze platforme i evaluacije kojima je proveravan raniji asistent." },
        { title: "U izradi", detail: "Odoo Copilot i Doc Intake." },
        { title: "U planu", detail: "Incident Agent. Za sada postoji samo nacrt ideje." },
        { title: "Povučeno", href: "/projects/ask-boris", detail: "Raniji asistent na ovom sajtu. Njegovi rezultati testiranja ostaju javni, na engleskom." },
      ], relatedArticle: { slug: "besplatan-ai-pretplata-ili-api", label: "Koliko daleko može besplatan AI?" } },
      { title: "Šta od ovoga možete da primenite kod sebe", paragraphs: [
        "Ne treba vam sedam projekata. Za prvi korak dovoljan je jedan posao koji se ponavlja, na primer unos računa, i tri pravila: AI predlaže, čovek odobrava, a svaka izmena ostavlja trag.",
        "Zatim skupite dvadesetak stvarnih primera i proverite rezultat pre nego što alat dobije pristup pravim podacima. Taj mali skup kasnije služi za proveru svake nove verzije.",
      ], relatedArticle: { slug: "n8n-ai-workflow", label: "Povezano · Šta možemo da automatizujemo" } },
    ],
    sources: [
      { label: "portfolio-workspace: ceo projekat na GitHub-u (engleski)", url: "https://github.com/bok1c4/portfolio-workspace" },
      { label: "Arhitektura: dijagrami i tok podataka (engleski)", url: "https://github.com/bok1c4/portfolio-workspace/blob/main/shared/ARCHITECTURE.md" },
      { label: "Odluke: šta je izabrano i zašto (engleski)", url: "https://github.com/bok1c4/portfolio-workspace/blob/main/shared/DECISIONS.md" },
      { label: "Ugovori: šta delovi razmenjuju (engleski)", url: "https://github.com/bok1c4/portfolio-workspace/blob/main/shared/CONTRACTS.md" },
    ],
  },
  {
    slug: "besplatan-ai-pretplata-ili-api",
    category: "AI i automatizacija",
    title: "Koliko daleko može besplatan AI?",
    description: "Šta možete bez plaćanja, kada se isplati pretplata, zašto aplikaciji treba API i kako se AI ugrađuje u nju.",
    sections: [
      { title: "Tri načina da koristite AI", paragraphs: [
        "Isti model možete da koristite na tri načina. Razlikuju se po tome ko ga koristi, ko plaća i šta se dešava kad potrošite limit.",
      ], solutions: [
        { title: "Besplatan nalog", detail: "otvorite ChatGPT, Claude ili Gemini i pišete. Kad potrošite limit, čekate." },
        { title: "Pretplata", detail: "isti razgovor uz veće limite i više mogućnosti, za osobu koja ga koristi svakog dana." },
        { title: "API", detail: "vaš program šalje zahtev modelu i dobija odgovor. Plaća se prema količini teksta. Tako AI ulazi u aplikaciju." },
      ] },
      { title: "Šta možete besplatno?", paragraphs: [
        "Za učenje i povremene zadatke besplatan nalog je često dovoljan: nacrt mejla, objašnjenje ugovora koji ste našli na internetu, prevod, ideje ili pomoć oko formule u tabeli.",
        "Besplatno može i kroz kod, dok pravite prvu probu. Cloudflare daje dnevnu količinu obrade za otvorene modele, a OpenRouter 50 zahteva dnevno ka besplatnim modelima, odnosno 1.000 kad jednom kupite kredit od bar 10 dolara. Limiti se menjaju, pa ih proverite pre nego što se oslonite na njih.",
      ], solutions: [
        { title: "Limit se potroši usred posla", detail: "tada čekate, a u aplikaciji čeka vaš korisnik." },
        { title: "Podaci", detail: "tekst iz ličnog naloga može da se koristi za obuku modela. U ChatGPT-u to može da se isključi u podešavanjima. Poverljive dokumente ne unosite dok ne proverite uslove." },
        { title: "Niko vam ne garantuje rad", detail: "besplatan model može da bude zauzet, izmenjen ili ukinut." },
      ] },
      { title: "Kada se isplati pretplata?", paragraphs: [
        "Kad AI koristite skoro svakog dana i limit vas prekida. ChatGPT Plus i Claude Pro koštaju oko 20 dolara mesečno po osobi. Ako vam uštede sat ili dva rada mesečno, već su se isplatili.",
        "Pre kupovine nedelju dana zapisujte šta ste radili uz besplatan nalog i gde ste stali. Za tim uzmite poslovni plan, jer tada firma upravlja nalozima i pravilima o podacima.",
      ] },
      { title: "Zašto aplikaciji treba API?", paragraphs: [
        "Pretplata je za osobu koja piše u prozor. Aplikacija radi i kad vi spavate, za više ljudi odjednom, pa joj treba API sa posebnim nalogom i naplatom. Pretplata na ChatGPT ili Claude po pravilu ne pokriva taj trošak. Neki planovi daju kredite za API, ali se i oni vode odvojeno.",
        "Google za korisnike iz Evropskog ekonomskog prostora, Švajcarske i Velike Britanije izričito traži plaćenu verziju Gemini API-ja. Zato uslove proverite pre nego što besplatnu kvotu stavite pred kupce iz EU.",
      ], solutions: [
        { title: "Trošak", detail: "raste sa dužinom pitanja, priloženih dokumenata i odgovora. Izmerite ga na dvadesetak stvarnih primera, pa pomnožite sa očekivanim brojem mesečno." },
        { title: "Limit", detail: "postavite mesečni limit i ograničenje po korisniku pre objave." },
        { title: "Izbor modela", detail: "manji i jeftiniji model je često dovoljan za razvrstavanje i izvlačenje podataka. Veći uzmite kad ga provera na vašim primerima opravda." },
      ] },
      { title: "Kako se pravi AI u aplikaciji?", flow: ["Stiže prijava", "Server šalje potreban deo teksta", "Model vraća polja", "Kod proverava", "Osoba potvrđuje"], paragraphs: [
        "Uzmimo servis koji mejlom dobija prijave kvarova. Aplikacija treba da prepozna uređaj i kvar i da pripremi radni nalog.",
        "Zahtev uvek ide preko servera, jer bi ključ za API u pregledaču mogao da uzme bilo ko. Server šalje samo ono što je modelu potrebno i traži odgovor u dogovorenom obliku, na primer: uređaj, kvar, telefon. Zatim običan kod proverava da li su polja popunjena, a zaposleni potvrđuje nalog.",
        "Pre objave napravimo skup stvarnih primera sa poznatim odgovorima i puštamo ga posle svake izmene. Aplikacija mora da radi i kad model ne odgovori: prijava tada ostaje u redu za ručni unos.",
      ] },
      { title: "Šta smo naučili iz sopstvene probe", paragraphs: [
        "Napravili smo asistenta za pitanja o mojim projektima, bez ijednog plaćenog poziva. Otvoreni modeli su radili na Cloudflare-u, preko njegovog AI Gateway-a, a OpenRouter je bio rezerva. Asistent je bio javan na ovom sajtu, a onda smo ga povukli.",
        "Od 55 test pitanja prva provera je prošla 29, a poslednja 49. Taj skok čitajte oprezno: popravljali smo ga na istim pitanjima i usput ublažili neka pravila ocenjivanja.",
        "Od ukupno 52 provere, 4 su stale jer provajder nije imao kapaciteta, a 3 jer je potrošena dnevna kvota. Posetilac bi tada ostao bez odgovora. Zato asistent studija za pitanja o projektima sada pretražuje sopstvenu bazu odobrenih dokumenata i prikazuje originalan odlomak sa linkom, bez modela. Nismo ga proverili na istih 55 pitanja, pa ne tvrdimo da je tačniji. Sajt studija još nije javno objavljen.",
      ] },
      { title: "Šta da izaberete?", paragraphs: [
        "Krenite od najjeftinije opcije koja rešava posao, a na sledeću pređite kad znate šta vam nedostaje.",
      ], solutions: [
        { title: "Besplatan nalog", detail: "učite, probate i radite sa podacima koji nisu poverljivi." },
        { title: "Pretplata", detail: "vi ili vaš tim koristite AI svakog dana kroz razgovor." },
        { title: "API", detail: "AI treba da radi u vašoj aplikaciji, za kupce ili zaposlene." },
        { title: "Pretraga bez modela", detail: "ljudima treba tačan dokument, a ne prepričan odgovor." },
        { title: "Lokalni model", detail: "podaci moraju da ostanu kod vas. Računajte na opremu i održavanje." },
      ], relatedArticle: { slug: "privatni-ai", label: "Povezano · Privatni AI na računaru ili u firmi" } },
    ],
    sources: [
      { label: "Cloudflare Workers AI: besplatna dnevna kvota i cene", url: "https://developers.cloudflare.com/workers-ai/platform/pricing/" },
      { label: "OpenRouter: limiti besplatnih modela", url: "https://openrouter.ai/docs/faq" },
      { label: "OpenAI: kako se koriste podaci", url: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance" },
      { label: "OpenAI: ChatGPT Plus", url: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus" },
      { label: "OpenAI: odvojena naplata za ChatGPT i API", url: "https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform" },
      { label: "Anthropic: Claude Pro", url: "https://support.claude.com/en/articles/8325606-what-is-the-pro-plan" },
      { label: "Google: uslovi za Gemini API", url: "https://ai.google.dev/gemini-api/terms" },
      { label: "Naša proba: svi rezultati testiranja (engleski)", url: "https://bok1c4.com/projects/ask-boris/evals" },
      { label: "Naša proba: šta je menjano posle čitanja rezultata (engleski)", url: "https://github.com/bok1c4/portfolio-workspace/blob/main/ask-boris/evals/DISCLOSURES.md" },
    ],
  },
];

/** The guide to free AI, which also says why the former assistant was retired. */
export const retiredArticle = "besplatan-ai-pretplata-ili-api";

/** The article that explains how the workspace's projects fit together; `/system` leads to it. */
export const systemArticle = "kako-projekti-rade-zajedno";

/** When the blog went public (bok1c4/prtf#74) and when its text last changed. */
export const journalPublished = "2026-12-22";
export const journalUpdated = "2026-12-29";
