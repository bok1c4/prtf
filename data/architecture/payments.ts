import type { Language } from "../locale";
import type { DiagramNode, PaymentArchitectureId, Scenario } from "./types";

type PaymentExample = {
  title: string;
  problem: string;
  start: string;
  channel: string;
  evidence: string;
  reference: string;
  completion: string;
  confirmed: string;
  waiting: string;
  review: string;
  delay: string;
  deduplication: string;
  expired?: true;
};

const examples: Record<Language, Record<PaymentArchitectureId, PaymentExample>> = {
  sr: {
    "payment-card": {
      title: "Kartice · Kupovina pristupa kursu",
      problem: "Kupac plaća na checkout stranici pružaoca. Pristup kursu dobija kad server potvrdi uplatu.",
      start: "Porudžbina za kurs",
      channel: "Kartični checkout kod pružaoca",
      evidence: "Proveren webhook i status plaćanja",
      reference: "KART-024",
      completion: "Aktiviranje pristupa kursu",
      waiting: "Potvrda još nije stigla. Pristup kursu čeka.",
      confirmed: "Potvrđena kartična uplata uparena je sa porudžbinom.",
      review: "Provera porudžbine čeka operatera.",
      delay: "Kupac je završio checkout i zatvorio stranicu. Obaveštenje pružaoca stiže naknadno.",
      deduplication: "Validiramo potpis webhook-a i iznos, valutu i referencu iz potvrđenog statusa. Događaj evidentiramo po njegovom ID-u, a pristup kreiramo sa jedinstvenim ključem porudžbine.",
    },
    "payment-ips": {
      title: "IPS · Uplata fakture sa QR kodom",
      problem: "Kupac skenira NBS IPS QR sa fakture. Prodavnica u ovom primeru proverava uplatu kroz izvod.",
      start: "Faktura sa pozivom na broj",
      channel: "Aplikacija banke i NBS IPS QR",
      evidence: "Knjižena stavka izvoda",
      reference: "IPS-081",
      completion: "Slanje naloga za otpremu",
      waiting: "Stavka se još ne vidi u sistemu prodavnice. Porudžbina čeka.",
      confirmed: "Stavka izvoda uparena je po referenci i iznosu.",
      review: "Finansije proveravaju uplatu zbog odstupanja.",
      delay: "Kupac je uplatio račun. Sledeći uvoz izvoda još nije pokrenut, pa prodavnica još nema stavku za uparivanje.",
      deduplication: "Stavku čuvamo po stabilnom identifikatoru koji daje banka. Pri ponovnom uvozu iz istog izvora isti zapis se prepoznaje i nalog za otpremu se ne pokreće drugi put.",
    },
    "payment-link": {
      title: "Link za uplatu · Avans za fotografisanje",
      problem: "Fotograf pošalje link za avans i privremeno drži termin do dogovorenog roka.",
      start: "Ponuda i privremeno zadržan termin",
      channel: "Link na stranicu pružaoca",
      evidence: "Potvrđena uplata povezana sa ponudom",
      reference: "AVANS-037",
      completion: "Potvrđivanje rezervacije",
      waiting: "Avans još nije potvrđen. Termin je privremeno zadržan.",
      confirmed: "Avans je primljen. Potrebno je proveriti da li je termin i dalje slobodan.",
      review: "Rok je prošao. Fotograf proverava raspored i dogovara novi termin ili povraćaj.",
      delay: "Potvrda avansa dolazi posle roka za čuvanje termina. Termin je u međuvremenu pušten u raspored.",
      deduplication: "Uplatu povezujemo sa tačno jednom ponudom. U transakciji upisujemo uplatu i potvrdu rezervacije, a ključ rezervacije sprečava ponovljenu potvrdu istog termina.",
      expired: true,
    },
    "payment-crypto": {
      title: "Kripto · Faktura za digitalni proizvod",
      problem: "Prodavnica izdaje zahtev za plaćanje sa iznosom, izabranom mrežom i rokom važenja.",
      start: "Faktura sa iznosom i rokom",
      channel: "Uplata iz novčanika",
      evidence: "Potvrđen status fakture kod procesora",
      reference: "KRIPTO-052",
      completion: "Isporuka digitalnog sadržaja",
      waiting: "Faktura čeka evidentiranu uplatu i potreban broj potvrda.",
      confirmed: "Procesor vidi uplatu sa potrebnim potvrdama.",
      review: "Uplata je primljena posle isteka. Porudžbina ide na proveru bez automatske isporuke.",
      delay: "U ovom scenariju uplata stiže na mrežu posle isteka fakture. Sistem je evidentira kad procesor prikupi potreban broj potvrda.",
      deduplication: "Isporuku vezujemo za potvrđenu fakturu i porudžbinu. Ponovno obaveštenje o istoj fakturi može da osveži evidenciju bez druge isporuke.",
      expired: true,
    },
  },
  en: {
    "payment-card": {
      title: "Cards · Buying access to a course",
      problem: "The customer pays on the provider's hosted checkout page. The course unlocks after server-side verification.",
      start: "Course order",
      channel: "Hosted card checkout",
      evidence: "Verified webhook and payment status",
      reference: "CARD-024",
      completion: "Granting course access",
      waiting: "Payment has not been confirmed yet. Course access is pending.",
      confirmed: "Verified card payment matched to the order.",
      review: "The order is waiting for staff review.",
      delay: "The customer completes checkout and closes the page. The provider's payment notification reaches the server later.",
      deduplication: "Verify the webhook signature, amount, currency and order reference against confirmed payment status. Record the event by its ID and enforce a unique fulfillment key per order.",
    },
    "payment-ips": {
      title: "IPS · Paying an invoice with a QR code",
      problem: "The customer scans the NBS IPS QR code on an invoice. In this example, the store confirms payment from its bank statement.",
      start: "Invoice with a payment reference",
      channel: "Bank app and NBS IPS QR",
      evidence: "Posted bank statement entry",
      reference: "IPS-081",
      completion: "Releasing the dispatch order",
      waiting: "The store has not imported the statement entry yet. The order is pending.",
      confirmed: "The statement entry matches the invoice reference and amount.",
      review: "Accounts staff review the payment discrepancy.",
      delay: "The customer pays the invoice. The store has not yet imported the statement entry it needs to match the payment.",
      deduplication: "Store the bank's stable transaction identifier. Importing the same entry again from that source recognizes the existing record and does not release a second dispatch order.",
    },
    "payment-link": {
      title: "Payment link · A photography deposit",
      problem: "The photographer sends a deposit link and holds the appointment until an agreed deadline.",
      start: "Quote and provisional appointment",
      channel: "Link to the provider's payment page",
      evidence: "Verified deposit matched to the quote",
      reference: "DEPOSIT-037",
      completion: "Confirming the appointment",
      waiting: "The deposit is still pending. The appointment is provisionally held.",
      confirmed: "The deposit has arrived. The original time needs an availability check.",
      review: "The hold expired. The photographer checks availability and arranges a new time or a refund.",
      delay: "The deposit confirmation arrives after the appointment hold expired. The time has already been released.",
      deduplication: "Match the payment to one quote. Record the payment and confirm the reservation in one transaction, using the booking key to prevent repeated confirmation.",
      expired: true,
    },
    "payment-crypto": {
      title: "Crypto · An invoice for a digital product",
      problem: "The store issues an invoice with an amount, a network and an expiry.",
      start: "Invoice with amount and expiry",
      channel: "Payment from the customer's wallet",
      evidence: "Confirmed invoice status from the processor",
      reference: "CRYPTO-052",
      completion: "Delivering the digital product",
      waiting: "The invoice is waiting for a recorded payment and the required confirmations.",
      confirmed: "The processor sees the payment with the required confirmations.",
      review: "The payment arrived after expiry. The order goes to review without automatic delivery.",
      delay: "In this scenario the transaction reaches the network after invoice expiry. The store records it once the processor has the required confirmations.",
      deduplication: "Tie fulfillment to the verified invoice and order. A repeated update to the same invoice can refresh the payment record without creating a second delivery.",
      expired: true,
    },
  },
};

function paymentScenario(example: PaymentExample, language: Language): Scenario {
  const sr = language === "sr";
  const { reference, expired, waiting: waitingMessage, confirmed, review, completion } = example;
  const payment = { reference, expired, waiting: waitingMessage, confirmed, review, businessAction: completion };
  const nodes: DiagramNode[] = [
    { kind: sr ? "Kupac" : "Customer", name: example.start, detail: example.problem },
    { kind: sr ? "Plaćanje" : "Payment", name: example.channel, detail: example.waiting },
    { kind: sr ? "Potvrda" : "Evidence", name: example.evidence, detail: example.confirmed },
    { kind: sr ? "Poslovna radnja" : "Business action", name: example.completion, detail: example.deduplication },
  ];
  const waiting = sr ? "Čeka potvrdu" : "Awaiting confirmation";
  const pendingLabel = sr ? "Potvrda kasni" : "Confirmation arrives late";
  const duplicateLabel = sr ? "Ista potvrda stiže dvaput" : "The same confirmation arrives twice";
  return {
    title: example.title,
    problem: example.problem,
    phases: [
      {
        title: sr ? "Dogovaramo kada je porudžbina plaćena" : "Agree on when an order is paid",
        caption: sr ? "Razlikujemo pokušaj uplate od potvrde koju sistem može da proveri." : "Distinguish a payment attempt from evidence the system can verify.",
        decisionTitle: sr ? "Šta klijent dobija posle plaćanja?" : "What should the buyer get after paying?",
        decision: example.problem,
        artifactLabel: sr ? "Kriterijum prihvatanja" : "Acceptance criterion",
        artifact: sr ? "Jedna potvrđena uplata pokreće jednu poslovnu radnju." : "One verified payment triggers one business action.",
        nodes,
      },
      {
        title: sr ? "Stanja naplate" : "Payment states",
        caption: sr ? "Kupac vidi šta se čeka, a tim vidi izuzetke za proveru." : "The buyer sees what is pending and staff see exceptions to review.",
        decisionTitle: sr ? "Kada prebacujemo na ručnu proveru?" : "When do we hand it to a person?",
        decision: example.delay,
        artifactLabel: sr ? "Dizajn" : "Design",
        artifact: sr ? "Odvojeno stanje uplate i stanje porudžbine." : "Separate payment and order states.",
        nodes: [
          { kind: sr ? "Početak" : "Start", name: example.start, detail: example.problem },
          { kind: sr ? "Privremeno stanje" : "Pending state", name: waiting, detail: example.waiting },
          { kind: sr ? "Uspešan tok" : "Success path", name: sr ? "Potvrđeno" : "Confirmed", detail: example.confirmed },
          { kind: sr ? "Odvojen ishod" : "Separate outcome", name: sr ? "Ručna provera" : "Manual review", detail: example.review, separate: true },
        ],
      },
      {
        title: sr ? "Od izvora potvrde do poslovne radnje" : "From payment evidence to fulfillment",
        caption: sr ? "Sistem čuva potvrdu i pokreće isporuku kao odvojene korake." : "Record the payment and trigger fulfillment as separate steps.",
        decisionTitle: sr ? "Šta pri ponovnoj obradi ostaje isto?" : "What remains stable on a retry?",
        decision: example.deduplication,
        artifactLabel: sr ? "Probna referenca" : "Sample reference",
        artifact: example.reference,
        nodes,
      },
      {
        title: sr ? "Provera kašnjenja, ponavljanja i oporavka" : "Testing delays, duplicates and recovery",
        caption: sr ? "U probnom okruženju namerno menjamo redosled i ponavljamo potvrdu." : "In a test environment, deliver confirmations late and send one again.",
        decisionTitle: sr ? "Šta radimo ako baza privremeno otkaže?" : "What if the database becomes unavailable?",
        decision: sr
          ? "Ne potvrđujemo obradu dok zapis nije trajno sačuvan. Obaveštenje treba ponoviti ili vratiti iz evidencije pružaoca. Proveravamo da oporavak i dalje daje jednu poslovnu radnju."
          : "Acknowledge processing only after a durable write. Retry delivery or recover the event from the provider's records. Verify that recovery still produces a single business action.",
        artifactLabel: sr ? "Šta merimo" : "What we measure",
        artifact: sr ? "Vreme upisa, čekanje na zaključavanje i starost najstarijeg posla u redu." : "Write latency, lock waits and the age of the oldest queued job.",
        nodes: [
          { kind: sr ? "Test" : "Test", name: pendingLabel, detail: example.delay },
          { kind: sr ? "Test" : "Test", name: duplicateLabel, detail: example.deduplication },
          { kind: sr ? "Test" : "Test", name: sr ? "Upis privremeno pada" : "A write temporarily fails", detail: sr ? "Trajno čuvanje nije potvrđeno. Obrada se bezbedno ponavlja." : "The durable write did not complete, so processing retries." },
          { kind: sr ? "Provera" : "Check", name: example.completion, detail: sr ? "Isporuka i stanje porudžbine podudaraju se sa evidencijom." : "Fulfillment and order state match the record." },
        ],
        tests: sr
          ? ["Obrada čeka proverljivu potvrdu.", "Ponovljena potvrda daje jednu poslovnu radnju.", "Oporavak ponovo čita evidenciju bez duple isporuke."]
          : ["Processing waits for verifiable confirmation.", "Repeating a confirmation triggers one business action.", "Recovery replays the record without duplicate fulfillment."],
      },
    ],
    edgeCases: [
      {
        label: pendingLabel,
        input: example.delay,
        rule: sr ? "Prikažemo da se čeka. Potvrđenu uplatu beležimo i proveravamo da li porudžbina ili rezervacija još može da se izvrši." : "Show a pending state, record verified payment and check whether the order or booking can still be fulfilled.",
        check: sr ? "Simuliramo period čekanja pa dostavljamo potvrdu i proveravamo krajnje stanje." : "Simulate the wait, deliver confirmation, and verify the final state.",
        payment: { ...payment, kind: "delay" },
      },
      {
        label: duplicateLabel,
        input: sr ? "Obrada dobija istu referencu potvrde dva puta. Prvi pokušaj je upisan." : "Processing receives the same confirmation reference twice. The first attempt has been saved.",
        rule: example.deduplication,
        check: sr ? "Dostavimo potvrdu dva puta i brojimo poslovne radnje posle obe obrade." : "Deliver the confirmation twice and count the business actions after both attempts.",
        payment: { ...payment, expired: false, kind: "duplicate" },
      },
    ],
    diagrams: [
      {
        title: sr ? "Od reference do potvrde" : "From order reference to confirmation",
        caption: sr ? "Referenca povezuje kupca, uplatu i porudžbinu." : "The reference connects the buyer, payment and order.",
        steps: [[sr ? "Porudžbina" : "Order", example.start], [sr ? "Izvor potvrde" : "Evidence source", example.evidence], [sr ? "Poslovna radnja" : "Business action", example.completion]],
        note: sr ? "Čuvamo stanje naplate i istoriju promena po porudžbini." : "Keep payment state and its history associated with the order.",
      },
      {
        title: sr ? "Ko šta potvrđuje" : "Who confirms what",
        caption: sr ? "Kupac pokreće uplatu, izvor potvrđuje naplatu, aplikacija vodi porudžbinu." : "The buyer starts payment, the source verifies it, and the application owns the order.",
        steps: [[sr ? "Kupac" : "Buyer", example.channel], [sr ? "Potvrda" : "Confirmation", example.evidence], [sr ? "Poslovni sistem" : "Business system", example.completion]],
        note: example.deduplication,
      },
      {
        title: sr ? "Ako potvrda stane u redu" : "When confirmations back up",
        caption: sr ? "Pratimo od izvora potvrde do trajnog zapisa i izvršenja porudžbine." : "Follow the path from the payment source to the durable write and fulfillment.",
        steps: [
          [sr ? "Ulaz" : "Ingress", sr ? "Merimo kašnjenje od događaja do aplikacije." : "Measure the gap from source event to application."],
          [sr ? "Baza" : "Database", sr ? "Poredimo vreme upita, čekanje na konekcije i zaključavanja." : "Compare query timing, connection waits and lock waits."],
          [sr ? "Oporavak" : "Recovery", sr ? "Ponavljamo nezavršene poslove po istom identifikatoru." : "Replay unfinished jobs using the same identifier."],
        ],
        note: sr ? "U probnom okruženju proveravamo gde se posao prvi gomila i da li oporavak završi bez duple isporuke." : "In staging, check where work backs up first and whether recovery finishes without a duplicate delivery.",
      },
    ],
  };
}

export function paymentArchitecture(language: Language): Record<PaymentArchitectureId, Scenario> {
  const localized = examples[language];
  return {
    "payment-card": paymentScenario(localized["payment-card"], language),
    "payment-ips": paymentScenario(localized["payment-ips"], language),
    "payment-link": paymentScenario(localized["payment-link"], language),
    "payment-crypto": paymentScenario(localized["payment-crypto"], language),
  };
}
