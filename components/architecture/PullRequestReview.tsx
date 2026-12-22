"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

// Prices of a step, proof levels and the rule for an inconclusive trial are
// from Scout's public README. The three candidates are made up.
type Step = { name: string; cost: number; proof: string; finding: string; attention?: true };
type Candidate = { label: string; steps: Step[]; verdict: string; reason: string };

const content = {
  sr: {
    title: "Jedan kandidat, od ideje do odluke",
    intro: "Izaberi izmišljenu izmenu koda i pokreni provere redom. Jeftine idu prve, a svaka ostavlja razlog koji možeš da pročitaš.",
    roles: [
      ["Skripte", "Čitaju GitHub i odbacuju kandidate koji očigledno ne ispunjavaju pravila."],
      ["Docker i jeftiniji model", "Pokreću testove pre i posle ispravke, pa puste model da sam pokuša da reši grešku."],
      ["Čovek", "Čita razloge i odlučuje. Alat ništa ne preuzima i ne šalje."],
    ],
    open: "Otvori proveru kandidata",
    close: "Zatvori",
    choose: "Kandidat",
    spent: "Potrošeno",
    proof: "Nivo dokaza",
    idea: "L0 · samo ideja",
    start: "Kandidat još nije proveren.",
    next: "Pokreni",
    verdict: "Preporuka",
    reset: "Kreni ispočetka",
    note: "Kandidati i ishodi su ilustrativni. Cene koraka su okvirne vrednosti iz dokumentacije alata.",
    candidates: [
      {
        label: "Ispravka na jednom mestu",
        steps: [{ name: "Brza provera", cost: 0, proof: "L1 · pregledano", finding: "Cela ispravka je na jednom mestu u kodu. Pravilo traži bar dva povezana mesta.", attention: true }],
        verdict: "Preskoči",
        reason: "Zadatak bi verovatno bio prelak. Do odluke smo došli bez Docker-a i bez modela.",
      },
      {
        label: "Jedan simptom, dva uzroka",
        steps: [
          { name: "Brza provera", cost: 0, proof: "L1 · pregledano", finding: "Prava greška, jedan vidljiv simptom i ispravka na dva mesta." },
          { name: "Okruženje i testovi", cost: 0.25, proof: "L2 · ima dokaza", finding: "Testovi padaju pre ispravke i prolaze posle nje." },
          { name: "Pokušaj jeftinijeg modela", cost: 1.2, proof: "L3 · probano na modelu", finding: "Model je popravio samo očigledan uzrok. Test je s pravom odbio to rešenje." },
        ],
        verdict: "Spremno za odluku čoveka",
        reason: "Sva tri koraka govore isto. Osoba čita dokaze i bira da li da uloži sate u zadatak.",
      },
      {
        label: "Test odbija dobra rešenja",
        steps: [
          { name: "Brza provera", cost: 0, proof: "L1 · pregledano", finding: "Prava greška, jedan vidljiv simptom i ispravka na dva mesta." },
          { name: "Okruženje i testovi", cost: 0.25, proof: "L2 · ima dokaza", finding: "Testovi padaju pre ispravke i prolaze posle nje." },
          { name: "Pokušaj jeftinijeg modela", cost: 1.2, proof: "L2 · bez promene", finding: "Model „nije uspeo“, ali je test odbio ispravna rešenja jer je tražio tačno određen naziv funkcije. Ovaj pokušaj ništa ne dokazuje.", attention: true },
          { name: "Pokušaj sa popravljenim testom", cost: 1.2, proof: "L3 · probano na modelu", finding: "Test sada proverava ponašanje. Isti model rešava zadatak.", attention: true },
        ],
        verdict: "Preskoči",
        reason: "Zadatak je lak. Da smo prvi neuspeh modela uzeli zdravo za gotovo, uložili bismo sate u pogrešnog kandidata.",
      },
    ] satisfies Candidate[],
  },
  en: {
    title: "One candidate, from idea to decision",
    intro: "Pick a made-up code change and run the checks in order. The cheap ones go first, and each leaves a reason you can read.",
    roles: [
      ["Scripts", "Read GitHub and drop candidates that clearly miss the rules."],
      ["Docker and a cheaper model", "Run the tests before and after the fix, then let a model try to solve the bug itself."],
      ["A person", "Reads the reasons and decides. The tool claims nothing and submits nothing."],
    ],
    open: "Open candidate review",
    close: "Close",
    choose: "Candidate",
    spent: "Spent",
    proof: "Proof level",
    idea: "L0 · idea only",
    start: "This candidate has not been checked yet.",
    next: "Run",
    verdict: "Recommendation",
    reset: "Start again",
    note: "Candidates and outcomes are illustrative. Step prices are approximate figures from the tool's documentation.",
    candidates: [
      {
        label: "Fix in one place",
        steps: [{ name: "Quick screen", cost: 0, proof: "L1 · screened", finding: "The whole fix sits in one place in the code. The rule asks for at least two connected places.", attention: true }],
        verdict: "Skip",
        reason: "The task would probably be too easy. We decided without Docker and without a model.",
      },
      {
        label: "One symptom, two causes",
        steps: [
          { name: "Quick screen", cost: 0, proof: "L1 · screened", finding: "A real bug, one visible symptom and a fix in two places." },
          { name: "Environment and tests", cost: 0.25, proof: "L2 · evidence", finding: "The tests fail before the fix and pass after it." },
          { name: "Cheaper model attempt", cost: 1.2, proof: "L3 · tried on a model", finding: "The model fixed only the obvious cause. The test was right to reject that solution." },
        ],
        verdict: "Ready for a person to decide",
        reason: "All three steps agree. A person reads the evidence and chooses whether to put hours into the task.",
      },
      {
        label: "Test rejects good fixes",
        steps: [
          { name: "Quick screen", cost: 0, proof: "L1 · screened", finding: "A real bug, one visible symptom and a fix in two places." },
          { name: "Environment and tests", cost: 0.25, proof: "L2 · evidence", finding: "The tests fail before the fix and pass after it." },
          { name: "Cheaper model attempt", cost: 1.2, proof: "L2 · no change", finding: "The model “failed”, but the test rejected correct solutions because it demanded one exact function name. This attempt proves nothing.", attention: true },
          { name: "Attempt with a repaired test", cost: 1.2, proof: "L3 · tried on a model", finding: "The test now checks behavior. The same model solves the task.", attention: true },
        ],
        verdict: "Skip",
        reason: "The task is easy. Had we trusted the model's first failure, we would have put hours into the wrong candidate.",
      },
    ] satisfies Candidate[],
  },
};

export default function PullRequestReview({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const [selected, setSelected] = useState(0);
  const [done, setDone] = useState(0);
  const candidate: Candidate = copy.candidates[selected];
  const finished = candidate.steps.slice(0, done);
  const next = candidate.steps[done];
  const spent = finished.reduce((sum, step) => sum + step.cost, 0).toFixed(2);

  function move(steps: number) {
    setDone(steps);
    status.current?.focus();
  }

  return (
    <div id="pull-request-review" className={shared.example} role="region" aria-labelledby={`${id}-review`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-review`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={shared.diagram}>
        <dl className={shared.results}>
          {copy.roles.map(([role, description]) => <div key={role}><dt>{role}</dt><dd>{description}</dd></div>)}
        </dl>
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.choose}>
            {copy.candidates.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={selected === index} onClick={() => { setSelected(index); setDone(0); }}>{label}</button>
            ))}
          </div>
          <div className={comparison.common} role="status">
            <h5 ref={status} tabIndex={-1}>{next ? candidate.label : `${copy.verdict} · ${candidate.verdict}`}</h5>
            <p>{copy.proof} · <strong>{finished.at(-1)?.proof ?? copy.idea}</strong></p>
            <p>{copy.spent} · <strong>${spent}</strong></p>
          </div>
          <div className={comparison.observation}>
            {done === 0 ? <p>{copy.start}</p> : (
              <dl className={shared.results}>
                {finished.map((step) => (
                  <div key={step.name} data-state={step.attention ? "attention" : "ok"}><dt>{step.name}</dt><dd>{step.finding}</dd></div>
                ))}
              </dl>
            )}
            {!next && <p>{candidate.reason}</p>}
          </div>
          <button className={shared.primary} type="button" onClick={() => move(next ? done + 1 : 0)}>
            {next ? `${copy.next} · ${next.name} ($${next.cost.toFixed(2)})` : copy.reset}
          </button>
          <p>{copy.note}</p>
        </div>
      </dialog>
    </div>
  );
}
