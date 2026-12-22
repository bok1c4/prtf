"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import styles from "./ArchitectureComparison.module.css";

type Scenario = "database" | "worker";
type Stage = "baseline" | "incident" | "recovery";
type Outcome = { available: boolean; latency: number | null; queued: number; notification: "sending" | "slower" | "stopped"; note: string };

const text = {
  sr: {
    title: "Isti servis računara, dve arhitekture",
    intro: "U oba modela koristimo isti portal, isti red obaveštenja i istu bazu za naloge. U monolitu API i radnik za slanje rade u istom procesu. U drugoj varijanti radnik se pokreće i objavljuje odvojeno.",
    shared: "Zajednički za oba modela u probi",
    resources: "PostgreSQL za radne naloge i trajan red obaveštenja",
    architectures: ["Modularni monolit", "API i zaseban mikroservis"],
    processes: ["Jedan proces", "Proces 1 · API", "Proces 2 · Obaveštenja"],
    api: "API za naloge",
    worker: "Radnik za slanje",
    whatIf: "Izaberi šta otkazuje",
    scenarios: { database: "Baza uspori", worker: "Radnik padne" },
    stages: { baseline: "Normalan rad", incident: "Zastoj", recovery: "Oporavak" },
    stageGroup: "Faza poređenja",
    simulate: { database: "Simuliraj usporenje baze", worker: "Simuliraj pad radnika" },
    recover: "Pokreni oporavak",
    reset: "Vrati početno stanje",
    close: "Zatvori",
    load: "Simulacija pri 40 zahteva za API u sekundi i 12 obaveštenja u minuti. Pad radnika traje pet minuta.",
    status: "API za naloge",
    latency: "P95 uspešnih API zahteva",
    notifications: "Obaveštenja",
    queued: "Poslovi u redu",
    available: "Dostupan",
    unavailable: "Nedostupan",
    sending: "Šalju se",
    slower: "Kasne",
    stopped: "Slanje je pauzirano",
    unavailableLatency: "Nema uspešnih zahteva",
    baselineNote: "Nalozi i obaveštenja obrađuju se uobičajenim tempom.",
    databaseNotes: [
      "Obe putanje čekaju isti spor upit u bazi. Izdvajanje radnika ovde ne skraćuje čekanje za naloge.",
      "Spor upit u bazi naloga ostaje u putanji API-ja. Radnik je odvojen, ali i on u ovoj probi čita podatke iz te baze.",
    ],
    workerNotes: [
      "Pad ovog radnika ruši zajednički proces. Portal privremeno odbija nove naloge, a već upisani poslovi ostaju sačuvani.",
      "Pada samo proces obaveštenja. Portal prima i čuva naloge, a 60 novih obaveštenja čeka ponovno pokretanje radnika.",
    ],
    recoveryNotes: {
      database: ["Popravimo spor upit i ponovimo merenje pri istom opterećenju. Red se postepeno prazni.", "Ista popravka baze pomaže i ovom modelu. API i radnik ponovo rade bez zaostatka."],
      worker: ["Ponovo pokrećemo zajednički proces. Portal je dostupan i obrađuje preostale sačuvane poslove.", "Ponovo pokrećemo samo radnika. On obrađuje 60 poslova po postojećim identifikatorima, dok API nastavlja da radi."],
    },
    observation: {
      baseline: "Oba primera kreću od istih zahteva. Vrednosti su ilustrativne i ne predstavljaju merenje konkretnog sistema.",
      database: "Usko grlo je baza naloga u oba modela. Poseban proces za slanje ne rešava problem sa upitom ili bazom od koje oba zavise.",
      worker: "Razlika je u dometu pada. U prvom modelu oba dela dele proces. U drugom API radi dok obaveštenja čekaju.",
      recovery: "Merimo da li se čekanje vratilo na uobičajen nivo, da li je red prazan i da li su obaveštenja poslata bez duplikata.",
    },
  },
  en: {
    title: "One repair shop, two architectures",
    intro: "Both models use the same portal, notification queue and order database. In the monolith, the API and notification worker share one process. In the other model, the worker runs and deploys independently.",
    shared: "Shared by both models in this exercise",
    resources: "PostgreSQL for work orders and a durable notification queue",
    architectures: ["Modular monolith", "API and a separate microservice"],
    processes: ["One process", "Process 1 · API", "Process 2 · Notifications"],
    api: "Work order API",
    worker: "Notification worker",
    whatIf: "Choose a failure to simulate",
    scenarios: { database: "Database slowdown", worker: "Worker crash" },
    stages: { baseline: "Normal operation", incident: "Failure", recovery: "Recovery" },
    stageGroup: "Comparison stage",
    simulate: { database: "Simulate database slowdown", worker: "Simulate worker crash" },
    recover: "Start recovery",
    reset: "Return to baseline",
    close: "Close",
    load: "Simulation with 40 API requests per second and 12 notifications per minute. The worker crash lasts five minutes.",
    status: "Work order API",
    latency: "P95 for successful API requests",
    notifications: "Notifications",
    queued: "Queued jobs",
    available: "Available",
    unavailable: "Unavailable",
    sending: "Sending",
    slower: "Delayed",
    stopped: "Delivery paused",
    unavailableLatency: "No successful requests",
    baselineNote: "Work orders and notifications are processed at their usual pace.",
    databaseNotes: [
      "Both paths wait on the same slow database query. Extracting the worker does not speed up order requests in this case.",
      "The slow order query is still in the API path. The worker is separate, but it also reads from this database in this exercise.",
    ],
    workerNotes: [
      "The worker crash stops the shared process. The portal temporarily rejects new orders, while already committed jobs remain durable.",
      "Only the notification process stops. The portal accepts and saves orders. Sixty new notifications wait for the worker to restart.",
    ],
    recoveryNotes: {
      database: ["Fix the slow query and repeat the measurement under the same load. The queue drains.", "The same database fix helps this model. The API and worker both recover without a backlog."],
      worker: ["Restart the shared process. The portal returns and resumes any previously committed work.", "Restart only the worker. It catches up on the 60 jobs using their original IDs while the API continues serving requests."],
    },
    observation: {
      baseline: "Both runs start with the same requests. The values are illustrative and are not measurements from a deployed system.",
      database: "The order database is the bottleneck in both models. A separate delivery process cannot fix the slow query or the database both depend on.",
      worker: "The failure affects different parts of the system. In the first model both parts share the same process. In the second, the API continues serving while notifications wait.",
      recovery: "Check that latency returns to its usual range, the queue drains, and each notification is delivered once.",
    },
  },
};

type Copy = typeof text[Language];
const stageKeys: Stage[] = ["baseline", "incident", "recovery"];

function compare(scenario: Scenario, stage: Stage, copy: Copy): [Outcome, Outcome] {
  if (stage === "baseline") {
    const healthy: Outcome = { available: true, latency: 95, queued: 0, notification: "sending", note: copy.baselineNote };
    return [healthy, healthy];
  }
  if (stage === "recovery") {
    const [monolith, split] = copy.recoveryNotes[scenario];
    const recovered = { available: true, latency: 105, queued: 0, notification: "sending" } as const;
    return [{ ...recovered, note: monolith }, { ...recovered, note: split }];
  }
  if (scenario === "database") {
    const [monolith, split] = copy.databaseNotes;
    const slow = { available: true, latency: 820, queued: 18, notification: "slower" } as const;
    return [{ ...slow, note: monolith }, { ...slow, note: split }];
  }
  return [
    { available: false, latency: null, queued: 0, notification: "stopped", note: copy.workerNotes[0] },
    { available: true, latency: 95, queued: 60, notification: "stopped", note: copy.workerNotes[1] },
  ];
}

export default function ArchitectureComparison({ language }: { language: Language }) {
  const copy = text[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [stage, setStage] = useState<Stage>("baseline");

  useEffect(() => {
    if (scenario && drawer.current && !drawer.current.open) drawer.current.showModal();
  }, [scenario]);

  function open(selected: Scenario) {
    setStage("baseline");
    setScenario(selected);
  }

  return (
    <div className={shared.example} role="region" aria-labelledby={`${id}-comparison`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-comparison`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={styles.setup}>
        <div>
          <h4>{copy.architectures[0]}</h4>
          <div className={styles.process}><span>{copy.processes[0]}</span><strong>{copy.api} · {copy.worker}</strong></div>
        </div>
        <div>
          <h4>{copy.architectures[1]}</h4>
          <div className={styles.separated}>
            <div className={styles.process}><span>{copy.processes[1]}</span><strong>{copy.api}</strong></div>
            <div className={styles.process}><span>{copy.processes[2]}</span><strong>{copy.worker}</strong></div>
          </div>
        </div>
        <div className={styles.common}><span>{copy.shared}</span><strong>{copy.resources}</strong></div>
      </div>
      <div className={styles.actions}>
        <h4>{copy.whatIf}</h4>
        <div className={shared.caseActions} role="group" aria-label={copy.whatIf}>
          <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => open("database")}>{copy.scenarios.database}</button>
          <button type="button" aria-haspopup="dialog" onClick={() => open("worker")}>{copy.scenarios.worker}</button>
        </div>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${styles.comparisonDrawer}`} aria-labelledby={`${id}-title`} onClose={() => setScenario(null)}>
        <header><h4 id={`${id}-title`}>{scenario && copy.scenarios[scenario]}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        {scenario && (
          <div className={shared.drawerBody}>
            <p>{copy.load}</p>
            <div className={shared.simStages} role="group" aria-label={copy.stageGroup}>
              {stageKeys.map((step) => (
                <button key={step} type="button" aria-pressed={stage === step} onClick={() => setStage(step)}>{copy.stages[step]}</button>
              ))}
            </div>
            <div className={styles.outcomes} aria-live="polite">
              {compare(scenario, stage, copy).map((outcome, index) => (
                <div key={copy.architectures[index]} role="group" aria-label={copy.architectures[index]}>
                  <h4>{copy.architectures[index]}</h4>
                  <dl>
                    <div><dt>{copy.status}</dt><dd data-state={outcome.available ? "ok" : "attention"}>{outcome.available ? copy.available : copy.unavailable}</dd></div>
                    <div><dt>{copy.latency}</dt><dd data-state={outcome.latency === 820 ? "attention" : undefined}>{outcome.latency === null ? copy.unavailableLatency : `${outcome.latency} ms`}</dd></div>
                    <div><dt>{copy.notifications}</dt><dd>{copy[outcome.notification]}</dd></div>
                    <div><dt>{copy.queued}</dt><dd>{outcome.queued}</dd></div>
                  </dl>
                  <p>{outcome.note}</p>
                </div>
              ))}
            </div>
            <p className={styles.observation} aria-live="polite">{stage === "incident" ? copy.observation[scenario] : copy.observation[stage]}</p>
            <button className={shared.primary} type="button" onClick={() => setStage(stageKeys[(stageKeys.indexOf(stage) + 1) % stageKeys.length])}>
              {stage === "baseline" ? copy.simulate[scenario] : stage === "incident" ? copy.recover : copy.reset}
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
