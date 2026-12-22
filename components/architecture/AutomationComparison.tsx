"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";
import styles from "./AutomationComparison.module.css";

const stages = ["approved", "error", "corrected"] as const;
type Stage = typeof stages[number];

const minutes = { find: 3, write: 2, verify: 1, draft: 0.5, review: 1.5, fix: 2 };
const manualTime = minutes.find + minutes.write + minutes.verify;
const reviewTime = minutes.draft + minutes.review;

const content = {
  sr: {
    title: "Jedan zahtev za povraćaj, dva načina rada",
    intro: "Kupac pita da li još može da vrati proizvod. Uporedi kako operater odgovara od početka i kako radi uz AI nacrt.",
    paths: ["Ručno", "Uz AI"],
    steps: [
      ["Nađi porudžbinu i pravilo", "Napiši odgovor", "Proveri i pošalji"],
      ["Pripremi nacrt i izvore", "Proveri datume i pravilo", "Po potrebi ispravi, pa pošalji"],
    ],
    open: "Otvori simulaciju automatizacije",
    close: "Zatvori",
    factsTitle: "Podaci u sistemu prodavnice",
    facts: "Poručeno pre 20 dana · Dostavljeno pre 9 dana · Pravilo prodavnice: 14 dana od dostave.",
    stageGroup: "Stanje odgovora",
    stages: { approved: "Ispravan nacrt", error: "Greška u nacrtu", corrected: "Ljudska ispravka" },
    next: { approved: "Simuliraj AI grešku", error: "Ispravi i odobri odgovor", corrected: "Vrati na ispravan nacrt" },
    manual: "Operater otvara porudžbinu i pravilo prodavnice, proverava datum dostave i šalje potvrdu kupcu.",
    timeBreakdown: [
      [`Pretraga ${minutes.find} min`, `Pisanje ${minutes.write} min`, `Provera ${minutes.verify} min`],
      ["Nacrt 30 s", "Provera 1 min 30 s"],
    ],
    fix: `Ispravka i ponovna provera ${minutes.fix} min`,
    reply: "Odgovor",
    result: "Još možete da vratite proizvod. Od dostave je prošlo 9 dana.",
    outcomes: {
      approved: "AI koristi datum dostave. Operater ga proverava u porudžbini, potvrđuje pravilo i odobrava slanje.",
      error: "AI računa od datuma porudžbine i predlaže odbijanje. Operater uočava razliku u izvoru i zadržava odgovor kao nacrt.",
      corrected: "Operater računa rok od datuma dostave, menja odgovor, ponovo proverava podatke i odobrava slanje.",
    },
    wrong: "Rok za povraćaj je istekao. Od porudžbine je prošlo 20 dana.",
    sent: "Poslato kupcu",
    held: "Nacrt zadržan · Kupac još ništa nije dobio",
    spent: "Dosad utrošeno",
    savings: "Ušteda po odgovoru",
    pending: "Ušteda se računa kada je odgovor završen.",
    assumptions: "Ilustrativna vremena za jedan upit, od otvaranja do slanja. U vreme uz AI računamo i čekanje na nacrt i ljudsku proveru.",
  },
  en: {
    title: "One return request, two ways to handle it",
    intro: "A customer asks if they can still return an item. Compare how an agent replies from scratch and how they work with an AI draft.",
    paths: ["Manual", "With AI"],
    steps: [
      ["Find the order and policy", "Write the reply", "Verify and send"],
      ["Prepare the draft and sources", "Check dates and policy", "Correct if needed, then send"],
    ],
    open: "Open automation simulation",
    close: "Close",
    factsTitle: "What the shop’s records show",
    facts: "Ordered 20 days ago · Delivered 9 days ago · Store policy: 14 days from delivery.",
    stageGroup: "Reply status",
    stages: { approved: "Correct draft", error: "Draft error", corrected: "Human correction" },
    next: { approved: "Simulate an AI error", error: "Correct and approve the reply", corrected: "Return to the correct draft" },
    manual: "The agent opens the order and the store policy, checks the delivery date and tells the customer they can still return the item.",
    timeBreakdown: [
      [`Lookup ${minutes.find} min`, `Writing ${minutes.write} min`, `Verification ${minutes.verify} min`],
      ["Drafting 30 s", "Review 1 min 30 s"],
    ],
    fix: `Correction and recheck ${minutes.fix} min`,
    reply: "Reply",
    result: "You can still return the item. It was delivered 9 days ago.",
    outcomes: {
      approved: "AI uses the delivery date. The agent checks it against the order, confirms the policy and approves the reply.",
      error: "AI counts from the order date and suggests denying the return. The agent spots the mismatch in the source and holds the draft.",
      corrected: "The agent counts from the delivery date, corrects the reply, checks the facts again and approves it.",
    },
    wrong: "The return window has closed. You placed the order 20 days ago.",
    sent: "Sent to the customer",
    held: "Draft held · The customer has received nothing yet",
    spent: "Elapsed so far",
    savings: "Time saved per reply",
    pending: "Savings are calculated once the reply is complete.",
    assumptions: "Illustrative timings for one request, from opening it to sending a reply. The AI workflow includes draft generation time and human review.",
  },
};

export default function AutomationComparison({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("approved");
  const held = stage === "error";
  const corrected = stage === "corrected";
  const assistedTime = reviewTime + (corrected ? minutes.fix : 0);

  return (
    <div id="ai-automation-comparison" className={shared.example} role="region" aria-labelledby={`${id}-comparison`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-comparison`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={comparison.setup}>
        {copy.paths.map((path, index) => (
          <div key={path}>
            <h4>{path}</h4>
            <ol className={styles.steps}>{copy.steps[index].map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
        ))}
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => {
          setStage("approved");
          drawer.current?.showModal();
        }}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={comparison.common}>
            <h5>{copy.factsTitle}</h5>
            <p>{copy.facts}</p>
          </div>
          <div className={shared.simStages} role="group" aria-label={copy.stageGroup}>
            {stages.map((step) => (
              <button key={step} type="button" aria-pressed={stage === step} onClick={() => setStage(step)}>{copy.stages[step]}</button>
            ))}
          </div>
          <button className={shared.primary} type="button" onClick={() => setStage(stages[(stages.indexOf(stage) + 1) % stages.length])}>
            {copy.next[stage]}
          </button>
          <div className={styles.results}>
            <div className={comparison.outcomes}>
              <div role="group" aria-label={copy.paths[0]}>
                <h4>{copy.paths[0]} <span className={styles.time}>{manualTime} min</span></h4>
                <div className={shared.track} aria-hidden="true"><span style={{ width: "100%" }} /></div>
                <p>{copy.timeBreakdown[0].join(" · ")}</p>
                <p>{copy.manual}</p>
              </div>
              <div role="group" aria-label={copy.paths[1]} aria-live="polite">
                <h4>{copy.paths[1]} <span className={styles.time}>{assistedTime} min</span></h4>
                <div className={shared.track} data-hotspot={held || undefined} aria-hidden="true"><span style={{ width: `${assistedTime / manualTime * 100}%` }} /></div>
                <p>{[...copy.timeBreakdown[1], ...(corrected ? [copy.fix] : [])].join(" · ")}</p>
                <p>{copy.outcomes[stage]}</p>
              </div>
            </div>
            <div className={styles.reply} data-state={held ? "held" : "sent"} aria-live="polite">
              <h5>{copy.reply} · {held ? copy.held : copy.sent}</h5>
              <p>“{held ? copy.wrong : copy.result}”</p>
              <p>{held ? <>{copy.spent} · <strong>{assistedTime} min</strong>. {copy.pending}</> : <>{copy.savings} · <strong>{manualTime - assistedTime} min</strong></>}</p>
            </div>
          </div>
          <p>{copy.assumptions}</p>
        </div>
      </dialog>
    </div>
  );
}
