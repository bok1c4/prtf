"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const stages = ["scan", "draft", "signed", "sent", "confirmed"] as const;
type Stage = typeof stages[number];

const content = {
  sr: {
    title: "Monero · od pregleda uplate do potvrde slanja",
    intro: "Čvor prati mrežu, view-only novčanik prepoznaje uplate, a mašina bez mreže čuva ključ za trošenje i potpisuje.",
    open: "Otvori Monero simulaciju",
    close: "Zatvori",
    group: "Faza transakcije",
    roles: ["Pun čvor", "View-only novčanik", "Offline potpisnik"],
    stages: { scan: "Pregled uplate", draft: "Nacrt", signed: "Offline potpis", sent: "Slanje", confirmed: "Potvrda" },
    next: {
      scan: "Pripremi nacrt isplate",
      draft: "Simuliraj offline potpis",
      signed: "Simuliraj slanje preko čvora",
      sent: "Simuliraj potvrdu u bloku",
      confirmed: "Vrati se na pregled uplate",
    },
    run: [
      { status: "Pronađena primljena uplata", actor: 1, detail: "Čvor preuzima i proverava blokove. View-only novčanik čita podatke sa čvora i svojim privatnim view key-em prepoznaje primljenu uplatu od 0,50 XMR." },
      { status: "Nacrt je nepotpisan", actor: 1, detail: "View-only novčanik sastavlja nacrt isplate od 0,20 XMR. Predaje ga offline mašini radi provere i potpisa. Nacrt još ne može da se pošalje mreži kao važeća transakcija." },
      { status: "Potpisano · nije poslato", actor: 2, detail: "Na offline mašini proveravaju se primalac, iznos i naknada. Novčanik potpisuje nacrt privatnim spend key-em. Na mrežnu mašinu vraća se potpisana transakcija. Spend key ostaje van mreže." },
      { status: "Prosleđeno mreži · 0 potvrda", actor: 0, detail: "Mrežni novčanik predaje potpisanu transakciju čvoru. Čvor proverava transakciju i prosleđuje je drugim čvorovima. Dok čeka da uđe u blok, nalazi se u skupu nepotvrđenih transakcija (mempool)." },
      { status: "U bloku · 1 potvrda", actor: 0, detail: "Čvor preuzima i proverava blok koji uključuje transakciju. U simulaciji je to prva potvrda. Svaki sledeći blok na tom lancu povećava broj potvrda." },
    ],
    capabilities: [
      "Proverava lanac i prosleđuje važeće transakcije. Za to mu nisu potrebni privatni ključevi novčanika.",
      "Prepoznaje dolazne uplate i može da sastavi nacrt. Privatni view key daje uvid, a autorizacija trošenja zahteva privatni spend key.",
      "Čuva privatni spend key, proverava detalje nacrta i potpisuje bez mrežne veze.",
    ],
    artifact: "Šta se predaje",
    handoffs: {
      draft: "View-only novčanik → Offline potpisnik · Nepotpisani nacrt sa detaljima transakcije",
      signed: "Offline potpisnik → View-only novčanik · Potpisana transakcija",
      sent: "View-only novčanik → Pun čvor → Monero mreža · Potpisana transakcija",
    },
    balanceTitle: "Da li novčanik zna šta je potrošeno?",
    balance: "Za pouzdan prikaz potrošenih izlaza view-only novčaniku trebaju odgovarajuće key images iz offline novčanika. Uvid u primljene uplate sam po sebi ne daje ispravno stanje posle isplata.",
    scope: "U primeru offline novčanik već ima podatke o izlazima koji se troše. Iznosi su probni i simulacija ne kreira stvarnu transakciju.",
  },
  en: {
    title: "Monero · from detecting a payment to confirming a spend",
    intro: "The node follows the network, the view-only wallet detects payments, and the offline machine keeps the spend key and signs.",
    open: "Open Monero simulation",
    close: "Close",
    group: "Transaction stage",
    roles: ["Full node", "View-only wallet", "Offline signer"],
    stages: { scan: "Detect payment", draft: "Draft", signed: "Offline signature", sent: "Broadcast", confirmed: "Confirmation" },
    next: {
      scan: "Prepare a payment draft",
      draft: "Simulate offline signing",
      signed: "Simulate broadcasting through the node",
      sent: "Simulate confirmation in a block",
      confirmed: "Return to payment detection",
    },
    run: [
      { status: "Incoming payment detected", actor: 1, detail: "The node downloads and verifies blocks. The view-only wallet reads chain data from the node and uses its private view key to detect an incoming payment of 0.50 XMR." },
      { status: "Unsigned draft", actor: 1, detail: "The view-only wallet prepares a draft to pay 0.20 XMR and passes it to the offline machine for review and signing. The unsigned draft is not yet a valid transaction for the network." },
      { status: "Signed · not broadcast", actor: 2, detail: "The operator checks the recipient, amount and fee on the offline machine. The wallet signs with the private spend key. The signed transaction goes back to the online machine. The spend key stays offline." },
      { status: "Broadcast · 0 confirmations", actor: 0, detail: "The online wallet submits the signed transaction to the node. The node validates and relays it to its peers. It stays in the pool of unconfirmed transactions, or mempool, while waiting to be included in a block." },
      { status: "Included in a block · 1 confirmation", actor: 0, detail: "The node downloads and verifies a block containing the transaction. In this simulation, that counts as its first confirmation. Subsequent blocks on that chain increase the confirmation count." },
    ],
    capabilities: [
      "Verifies the chain and relays valid transactions. It does not need the wallet’s private keys.",
      "Detects incoming payments and can prepare a draft. The private view key gives visibility, while authorizing a spend requires the private spend key.",
      "Keeps the private spend key, checks the draft details and signs offline.",
    ],
    artifact: "What gets passed along",
    handoffs: {
      draft: "View-only wallet → Offline signer · Unsigned draft with transaction details",
      signed: "Offline signer → View-only wallet · Signed transaction",
      sent: "View-only wallet → Full node → Monero network · Signed transaction",
    },
    balanceTitle: "Can the wallet tell what was spent?",
    balance: "To reliably identify spent outputs, the view-only wallet needs the corresponding key images from the offline wallet. Incoming payments alone are not enough to calculate the correct balance after spending.",
    scope: "In this example the offline wallet already has data about the outputs being spent. The amounts are illustrative and the simulation creates no actual transaction.",
  },
};

export default function MoneroWorkflow({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("scan");
  const index = stages.indexOf(stage);
  const current = copy.run[index];

  return (
    <div id="monero-workflow" className={shared.example} role="region" aria-labelledby={`${id}-workflow`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-workflow`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={shared.diagram}>
        <ol className={shared.viewFlow}>
          {copy.roles.map((role, position) => <li key={role}><strong>{role}</strong>{copy.capabilities[position]}</li>)}
        </ol>
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.group}>
            {stages.map((option) => (
              <button key={option} type="button" aria-pressed={stage === option} onClick={() => setStage(option)}>{copy.stages[option]}</button>
            ))}
          </div>
          <button className={shared.primary} type="button" onClick={() => setStage(stages[(index + 1) % stages.length])}>{copy.next[stage]}</button>
          <div className={comparison.observation} aria-live="polite">
            <div className={comparison.common}>
              <span>{copy.roles[current.actor]}</span>
              <h5>{current.status}</h5>
              <p>{current.detail}</p>
            </div>
            {(stage === "draft" || stage === "signed" || stage === "sent") && (
              <dl className={shared.results}><div><dt>{copy.artifact}</dt><dd>{copy.handoffs[stage]}</dd></div></dl>
            )}
          </div>
          <h5>{copy.balanceTitle}</h5>
          <p>{copy.balance}</p>
          <p>{copy.scope}</p>
        </div>
      </dialog>
    </div>
  );
}
