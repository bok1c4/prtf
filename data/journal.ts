import type { ArchitectureId } from "./architecture/types";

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
  solutions?: { title: string; detail: string; anchor?: string }[];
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
      { label: "Square Appointments — zakazivanje sa sajta", url: "https://squareup.com/help/us/en/article/5355-set-up-online-booking-with-square-appointments" },
      { label: "Astro — stranice sajta", url: "https://docs.astro.build/en/basics/astro-pages/" },
      { label: "Next.js — serverski API", url: "https://nextjs.org/docs/app/getting-started/route-handlers" },
      { label: "Odoo — radni listovi za terenske intervencije", url: "https://www.odoo.com/documentation/20.0/applications/services/field_service/worksheet.html" },
      { label: "Expo — kamera", url: "https://docs.expo.dev/versions/latest/sdk/camera/" },
      { label: "Expo — lokalna SQLite baza", url: "https://docs.expo.dev/versions/latest/sdk/sqlite/" },
      { label: "MDN — instalabilne veb aplikacije", url: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps" },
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
    ],
    sources: [
      { label: "Open WebUI — odgovori uz pretragu dokumenata", url: "https://docs.openwebui.com/getting-started/essentials/" },
      { label: "Anthropic — Claude Messages API", url: "https://platform.claude.com/docs/en/api/messages" },
      { label: "OpenAI — strukturisani odgovori", url: "https://developers.openai.com/api/docs/guides/structured-outputs" },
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
      { label: "Ollama — pretraga i priprema dokumenata za RAG", url: "https://docs.ollama.com/capabilities/embeddings" },
      { label: "Open WebUI — povezivanje lokalnog modela", url: "https://docs.openwebui.com/getting-started/quick-start/connect-a-provider/" },
      { label: "Open WebUI — rad bez interneta", url: "https://docs.openwebui.com/tutorials/maintenance/offline-mode/" },
      { label: "Apple Mac mini — tehničke specifikacije", url: "https://www.apple.com/mac-mini/specs/" },
      { label: "Runpod — dostupnost GPU-a posle gašenja instance", url: "https://docs.runpod.io/pods/troubleshooting/zero-gpus" },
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
      { label: "Stripe — linkovi za plaćanje", url: "https://docs.stripe.com/payment-links" },
      { label: "NBS — IPS na internet prodajnim mestima", url: "https://ips.nbs.rs/sr_lat/ips-mesta-i-nacini-placanja/ips-na-internet-prodajnim-mestima" },
      { label: "NBS — plaćanje računa pomoću NBS IPS QR koda", url: "https://ips.nbs.rs/sr_lat/ips-mesta-i-nacini-placanja/placanje-racuna-putem-nbs-ips-qr-koda" },
      { label: "Stripe Checkout — potvrda i isporuka porudžbine", url: "https://docs.stripe.com/checkout/fulfillment" },
      { label: "Stripe — dostupnost po državama", url: "https://stripe.com/global" },
    ],
  },
  {
    slug: "digitalna-privatnost",
    category: "Privatnost i infrastruktura",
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
      { label: "GrapheneOS — podržani uređaji i bezbednost", url: "https://grapheneos.org/faq" },
      { label: "SimpleX — korisnički vodič", url: "https://simplex.chat/docs/guide/readme.html" },
      { label: "XMPP Standards Foundation — OMEMO", url: "https://xmpp.org/extensions/xep-0384.html" },
      { label: "Whonix — Gateway i Workstation", url: "https://www.whonix.org/wiki/About" },
      { label: "Tor Project — kombinovanje Tor-a i VPN-a", url: "https://support.torproject.org/tor-browser/general/vpn-with-tor/" },
      { label: "Monero — potpisivanje van mreže i view-only novčanik", url: "https://docs.getmonero.org/cold-storage/offline-transaction-signing/" },
      { label: "Monero — udaljeni čvorovi", url: "https://docs.getmonero.org/interacting/remote-nodes/" },
      { label: "Tor Project — vidljivost saobraćaja uz Tor i HTTPS", url: "https://support.torproject.org/about-tor/security/https-encryption-and-tor/" },
      { label: "Mullvad — primer ponašanja tokom prekida veze", url: "https://mullvad.net/en/help/using-mullvad-vpn-app" },
      { label: "Monero — uloga punog čvora", url: "https://docs.getmonero.org/interacting/monerod-reference/" },
      { label: "Monero — šta vidi view-only novčanik", url: "https://web.getmonero.org/resources/user-guides/view_only.html" },
      { label: "SimpleX — privatno rutiranje poruka", url: "https://simplex.chat/faq/#does-simplex-protect-my-ip-address" },
      { label: "SimpleX — preseljenje podataka na novi uređaj", url: "https://simplex.chat/docs/guide/managing-data.html#migrate-to-another-device" },
      { label: "XMPP Standards Foundation — arhiva poruka (MAM)", url: "https://xmpp.org/extensions/xep-0313.html" },
      { label: "GrapheneOS — odvojeni korisnički profili", url: "https://grapheneos.org/features#improved-user-profiles" },
      { label: "GrapheneOS — pristup fajlovima i kontaktima", url: "https://grapheneos.org/usage#storage-access" },
      { label: "Whonix — rizici kombinovanja Tora i tunela", url: "https://www.whonix.org/wiki/Tunnels/Introduction" },
      { label: "cloud-init — podešavanje Linux mašine pri prvom pokretanju", url: "https://docs.cloud-init.io/en/latest/" },
      { label: "Microsoft — PowerShell skripte", url: "https://learn.microsoft.com/en-us/powershell/scripting/overview" },
      { label: "Monero — orezivanje (pruning) čvora", url: "https://www.getmonero.org/resources/moneropedia/pruning.html" },
    ],
  },
  {
    slug: "monolit-ili-mikroservisi",
    category: "Privatnost i infrastruktura",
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
    ],
  },
  {
    slug: "provera-pre-produkcije",
    category: "Privatnost i infrastruktura",
    title: "Šta proveravamo pre puštanja u rad?",
    description: "Pregled testiranja, bezbednosne provere, DevOps-a i pripreme za održavanje.",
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
    ],
    sources: [
      { label: "OWASP ASVS", url: "https://owasp.org/projects/asvs/" },
      { label: "PostgreSQL — čitanje plana upita", url: "https://www.postgresql.org/docs/current/using-explain.html" },
    ],
    project: { label: "Primeri objavljenih evaluacija", href: "/projects/evals/evals" },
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
    description: "Orijentiri za mali sajt, internu aplikaciju, mobilni proizvod i složenu integraciju.",
    sections: [
      { title: "Sajt i mali prvi korak", paragraphs: ["Sajt sa gotovim sadržajem, forma koja puni tabelu i postojeći sajt pretvoren u PWA imaju uži obim. Na procenu utiču broj strana i jezika, sadržaj, zaštićeni nalozi i održavanje. U Clutch uzorku većina projekata veb dizajna je ispod 10.000 USD. Ako proces danas živi u tabeli, konsultacije mogu da završe mapom toka i procenom pre razvoja."] },
      { title: "Softver po meri, mobilne aplikacije i AI", paragraphs: ["Clutch za projekte softvera po meri navodi čest red veličine od 10.000 do 49.000 USD u svom međunarodnom uzorku. Njihovi vodiči za mobilni razvoj i AI daju tipičan raspon od 10.000 do 49.999 USD za svaku kategoriju. U istom uzorku prosečan AI projekat je oko 120.600 USD, što daje dodatni kontekst za velike implementacije. Portal sa prijavom i jednim procesom, aplikacija sa offline radom i AI koji radi sa više izvora i dozvola imaju različite troškove izrade i održavanja."] },
      { title: "Kako čitamo procenu", budgetComparison: true, paragraphs: ["Na početku ugovaramo prvi obim i kriterijume prihvatanja. Posebno računamo čišćenje podataka, integracije, bezbednost, licence, hosting, GPU i podršku. Tržišni podaci služe planiranju budžeta. Kibnet formira ponudu nakon razgovora o obimu i sistemima."] },
    ],
    sources: [
      { label: "Clutch — veb dizajn", url: "https://clutch.co/web-designers/pricing" },
      { label: "Clutch — softver po meri", url: "https://clutch.co/developers/pricing" },
      { label: "Clutch — mobilne aplikacije", url: "https://clutch.co/directory/mobile-application-developers/pricing" },
      { label: "Clutch — AI razvoj", url: "https://clutch.co/developers/artificial-intelligence/pricing" },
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
    ],
    sources: [
      { label: "n8n — povezivanje alata i obrada podataka", url: "https://docs.n8n.io/" },
      { label: "n8n — izvlačenje strukturiranih podataka iz teksta", url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.information-extractor" },
      { label: "n8n — zakazivanje obrade", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger" },
      { label: "n8n — čitanje CSV i XLSX fajlova", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.extractfromfile" },
      { label: "n8n — pozivanje postojećih API-ja", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest" },
      { label: "n8n — kod unutar toka", url: "https://docs.n8n.io/build/code-in-n8n/using-the-code-node" },
      { label: "Make — zakazivanje automatizacije", url: "https://help.make.com/schedule-a-scenario" },
      { label: "Microsoft — odobravanja u Power Automate-u", url: "https://learn.microsoft.com/en-us/power-automate/get-started-approvals" },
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
      { label: "Scout — dokumentacija i izvorni kod", url: "https://github.com/bok1c4/scout" },
      { label: "GitHub — o pull request-ovima", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" },
    ],
  },
  {
    slug: "vpn-provera-prekida",
    category: "Privatnost i infrastruktura",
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
      { label: "Mullvad — kill switch, lockdown i pravila firewall-a", url: "https://github.com/mullvad/mullvadvpn-app/blob/main/docs/security.md" },
      { label: "Mullvad — poznata curenja po sistemima", url: "https://github.com/mullvad/mullvadvpn-app/blob/main/docs/known-issues.md" },
      { label: "libvirt — vezivanje mreže za jedan izlazni uređaj", url: "https://libvirt.org/formatnetwork.html" },
      { label: "Whonix — kombinovanje VPN-a i Tora", url: "https://www.whonix.org/wiki/Tunnels/Introduction" },
    ],
  },
  {
    slug: "prenos-podataka-bez-rupa",
    category: "Privatnost i infrastruktura",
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
      { label: "PostgreSQL — advisory lock i zaključavanje", url: "https://www.postgresql.org/docs/current/explicit-locking.html" },
      { label: "PostgreSQL — upis ili izmena u jednom koraku", url: "https://www.postgresql.org/docs/current/sql-insert.html" },
      { label: "Microservices.io — ponovljene poruke i idempotentan primalac", url: "https://microservices.io/patterns/data/transactional-outbox.html" },
      { label: "Debezium — promene, brisanja i početni snimak iz PostgreSQL-a", url: "https://debezium.io/documentation/reference/stable/connectors/postgresql.html" },
    ],
  },
];

export const journalUpdated = "2026-12-22";
