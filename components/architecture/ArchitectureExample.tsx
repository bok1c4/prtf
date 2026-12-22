"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { EdgeCase, ExtraDiagram, PaymentSimulation, ReliabilitySimulation, ResultRow, Scenario } from "@/data/architecture/types";
import type { Language } from "@/data/locale";
import styles from "./ArchitectureExample.module.css";

const labels = {
  sr: {
    phases: ["Zahtevi", "Dizajn i dijagram", "Povezivanje", "Testiranje"],
    phaseNav: "Faze izrade",
    views: ["Tok podataka", "Odgovornosti", "Oporavak posle greške"],
    more: "Još prikaza sistema",
    edgeTitle: "Šta ako nešto krene naopako?",
    edgeNav: "Rubni slučajevi",
    event: "Šta se dešava",
    solution: "Kako to rešavamo",
    check: "Kako proveravamo",
    test: "Prikaži simulaciju provere",
    run: "Simuliraj ishod",
    guarded: "Simuliraj sa ograničenjem u bazi",
    compare: "Prikaži običnu proveru",
    sql: "Primer upisa u PostgreSQL",
    sqlSource: "PostgreSQL dokumentacija",
    sqlCaption: "Jedinstveno ograničenje na slot_id u tabeli aktivnih rezervacija.",
    results: "Rezultati provere",
    simulated: "Simulirani rezultati za izabrani slučaj.",
    race: "Oba zahteva pročitaju slobodan termin pre prvog upisa. Ovde baza prihvata oba upisa.",
    close: "Zatvori",
    requestA: "Zahtev A",
    requestB: "Zahtev B",
    accepted: "Termin potvrđen.",
    conflict: "Termin je upravo zauzet. Izaberite drugi.",
    database: "Baza",
    one: "1 aktivna rezervacija za termin u 18:30.",
    two: "2 aktivne rezervacije za termin u 18:30. Nastao je duplikat.",
    stages: ["Normalan rad", "Zastoj", "Oporavak"],
    simulationStage: "Stanje simulacije",
    bottleneck: "Usko grlo",
    userImpact: "Šta korisnik vidi",
    operation: "Šta sistem i tim rade",
    recover: "Pokreni oporavak",
    reset: "Vrati početno merenje",
  },
  en: {
    phases: ["Requirements", "Design and diagram", "Integration", "Testing"],
    phaseNav: "Development phases",
    views: ["Data flow", "Responsibilities", "Failure and recovery"],
    more: "More ways to see the system",
    edgeTitle: "What if something goes wrong?",
    edgeNav: "Edge cases",
    event: "What happens",
    solution: "How we handle it",
    check: "How we verify it",
    test: "Show test simulation",
    run: "Simulate outcome",
    guarded: "Simulate with the database constraint",
    compare: "Show the check without a constraint",
    sql: "PostgreSQL insert example",
    sqlSource: "PostgreSQL documentation",
    sqlCaption: "A unique constraint on slot_id in the active reservations table.",
    results: "Test results",
    simulated: "Simulated results for this case.",
    race: "Both requests read the slot as available before the first insert. In this run, the database accepts both writes.",
    close: "Close",
    requestA: "Request A",
    requestB: "Request B",
    accepted: "Appointment confirmed.",
    conflict: "That time has just been booked. Choose another slot.",
    database: "Database",
    one: "1 active reservation for 18:30.",
    two: "2 active reservations for 18:30. The booking was duplicated.",
    stages: ["Normal operation", "Failure", "Recovery"],
    simulationStage: "Simulation stage",
    bottleneck: "Bottleneck",
    userImpact: "What the user sees",
    operation: "What the system and team do",
    recover: "Start recovery",
    reset: "Return to baseline",
  },
};

type Copy = typeof labels[Language];
type Overlay =
  | { kind: "test"; tests: string[] }
  | { kind: "diagram"; diagram: ExtraDiagram }
  | { kind: "case"; title: string; rows: ResultRow[]; unguarded?: boolean }
  | { kind: "reliability"; title: string; simulation: ReliabilitySimulation }
  | { kind: "sql"; code: string; source: string };

function simulateBookings(copy: Copy, constrained: boolean): ResultRow[] {
  // Both reads happen before either write. The constraint is checked at write time.
  const slot = { activeReservations: 0 };
  const available = slot.activeReservations === 0;
  const results = [copy.requestA, copy.requestB].map((request): ResultRow => {
    if (!available || (constrained && slot.activeReservations > 0)) {
      return [request, copy.conflict, "attention"];
    }
    slot.activeReservations += 1;
    return [request, copy.accepted, "ok"];
  });
  const one = slot.activeReservations === 1;
  return [...results, [copy.database, one ? copy.one : copy.two, one ? "ok" : "attention"]];
}

function simulatePayment(payment: PaymentSimulation, language: Language): ResultRow[] {
  const sr = language === "sr";
  const events = new Set<string>();
  let fulfillmentCount = 0;

  function confirm(): ResultRow {
    if (events.has(payment.reference)) {
      return [sr ? "Ponovljena potvrda" : "Repeated confirmation",
        sr ? "Ista referenca je već obrađena." : "This reference has already been processed.", "attention"];
    }
    events.add(payment.reference);
    if (payment.expired) return [sr ? "Ručna provera" : "Manual review", payment.review, "attention"];
    fulfillmentCount += 1;
    return [sr ? "Proverena potvrda" : "Verified confirmation", payment.confirmed, "ok"];
  }

  const rows: ResultRow[] = payment.kind === "delay"
    ? [[sr ? "Pre potvrde" : "Before confirmation", payment.waiting, "attention"], confirm()]
    : [confirm(), confirm()];
  rows.push([sr ? "Izvršavanja poslovne radnje" : "Fulfillment runs",
    `${fulfillmentCount} · ${payment.businessAction}`, fulfillmentCount ? "ok" : "attention"]);
  return rows;
}

function PanelTitle({ overlay, copy }: { overlay: Overlay | null; copy: Copy }) {
  if (!overlay) return null;
  switch (overlay.kind) {
    case "test": return copy.results;
    case "diagram": return overlay.diagram.title;
    case "case": return overlay.title;
    case "reliability": return overlay.title;
    case "sql": return copy.sql;
  }
}

function ReliabilityPanel({ simulation, copy }: { simulation: ReliabilitySimulation; copy: Copy }) {
  const [stage, setStage] = useState(0);
  const reading = simulation.readings[stage];
  const limit = Math.max(...simulation.readings.flatMap(({ latency }) => latency));
  const nextAction = [simulation.trigger, copy.recover, copy.reset][stage];
  return (
    <>
      <p>{simulation.caption}</p>
      <div className={styles.simStages} role="group" aria-label={copy.simulationStage}>
        {copy.stages.map((label, index) => (
          <button key={label} type="button" aria-pressed={index === stage} onClick={() => setStage(index)}>{label}</button>
        ))}
      </div>
      <dl className={styles.latency}>
        {simulation.metrics.map((metric, index) => (
          <div key={metric} data-hotspot={reading.hotspot === index || undefined}>
            <dt>{metric}{reading.hotspot === index && <strong> · {copy.bottleneck}</strong>}</dt>
            <dd>
              <span>{reading.latency[index]} ms</span>
              <span className={styles.track} aria-hidden="true">
                <span style={{ width: `${reading.latency[index] / limit * 100}%` }} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.diagnosis} aria-live="polite">
        <strong>{copy.stages[stage]}</strong>
        <p>{reading.diagnosis}</p>
        <strong>{copy.userImpact}</strong>
        <p>{reading.userImpact}</p>
        <strong>{copy.operation}</strong>
        <p>{reading.operation}</p>
      </div>
      <button type="button" className={styles.primary} onClick={() => setStage((stage + 1) % 3)}>{nextAction}</button>
    </>
  );
}

function PanelBody({ overlay, copy }: { overlay: Overlay | null; copy: Copy }) {
  if (!overlay) return null;
  switch (overlay.kind) {
    case "test":
      return <>
        <p>{copy.simulated}</p>
        <ol className={styles.testList}>{overlay.tests.map((test) => <li key={test}>{test}</li>)}</ol>
      </>;
    case "diagram":
      return <>
        <p>{overlay.diagram.caption}</p>
        <ol className={styles.viewFlow}>
          {overlay.diagram.steps.map(([label, detail]) => (
            <li key={label}><strong>{label}</strong>{detail}</li>
          ))}
        </ol>
        <p>{overlay.diagram.note}</p>
      </>;
    case "case":
      return <>
        <p>{overlay.unguarded ? copy.race : copy.simulated}</p>
        <dl className={styles.results}>
          {overlay.rows.map(([label, outcome, state]) => (
            <div key={label} data-state={state}><dt>{label}</dt><dd>{outcome}</dd></div>
          ))}
        </dl>
      </>;
    case "reliability":
      return <ReliabilityPanel key={overlay.title} simulation={overlay.simulation} copy={copy} />;
    case "sql":
      return <>
        <p>{copy.sqlCaption}</p>
        <pre><code>{overlay.code}</code></pre>
        <a href={overlay.source}>{copy.sqlSource}</a>
      </>;
  }
}

export default function ArchitectureExample({ scenario, language }: { scenario: Scenario; language: Language }) {
  const copy = labels[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [phaseIndex, setPhase] = useState(1);
  const [nodeIndex, setNode] = useState(0);
  const [edgeIndex, setEdge] = useState(0);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const phase = scenario.phases[phaseIndex];
  const tests = phase.tests;
  const activeNode = phase.nodes[nodeIndex];
  const edge = scenario.edgeCases[edgeIndex];

  useEffect(() => {
    const dialog = drawer.current;
    if (overlay && dialog && !dialog.open) dialog.showModal();
  }, [overlay]);

  function runCase(example: EdgeCase, constrained = true) {
    if (!example.bookingRace && example.reliability) {
      setOverlay({ kind: "reliability", title: example.label, simulation: example.reliability });
      return;
    }
    const rows = example.bookingRace ? simulateBookings(copy, constrained)
      : example.payment ? simulatePayment(example.payment, language) : example.rows;
    setOverlay({ kind: "case", title: example.label, rows, unguarded: !constrained });
  }

  return (
    <div className={styles.example} role="region" aria-labelledby={`${id}-title`}>
      <header className={styles.caseHead}>
        <h3 id={`${id}-title`}>{scenario.title}</h3>
        <p>{scenario.problem}</p>
      </header>
      <div className={styles.phases} role="group" aria-label={copy.phaseNav}>
        {copy.phases.map((label, index) => (
          <button key={label} type="button" aria-pressed={phaseIndex === index}
            onClick={() => { setPhase(index); setNode(0); }}>
            {label}
          </button>
        ))}
      </div>
      <div className={styles.workspace}>
        <div className={styles.diagram}>
          <h4 id={`${id}-diagram`}>{phase.title}</h4>
          <p>{phase.caption}</p>
          <ol className={styles.nodes} aria-labelledby={`${id}-diagram`}>
            {phase.nodes.map((node, index) => (
              <li key={node.name} data-separate={node.separate || undefined}>
                <button type="button" aria-pressed={nodeIndex === index} onClick={() => setNode(index)}>
                  <span>{node.kind}</span><strong>{node.name}</strong>
                </button>
              </li>
            ))}
          </ol>
          <p className={styles.nodeNote} aria-live="polite"><strong>{activeNode.name}</strong> {activeNode.detail}</p>
        </div>
        <div className={styles.decision}>
          <div><h4>{phase.decisionTitle}</h4><p>{phase.decision}</p></div>
          <div>
            <div className={styles.artifact}><strong>{phase.artifactLabel}</strong><p>{phase.artifact}</p></div>
            {tests && (
              <button className={styles.primary} type="button" aria-haspopup="dialog"
                onClick={() => !edge.bookingRace && edge.reliability ? runCase(edge) : setOverlay({ kind: "test", tests })}>
                {copy.test}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className={styles.more}>
        <h4>{copy.more}</h4>
        <div className={styles.viewGrid}>
          {scenario.diagrams.map((diagram, index) => (
            <button key={diagram.title} type="button" aria-haspopup="dialog" onClick={() => setOverlay({ kind: "diagram", diagram })}>
              <span>{copy.views[index]}</span><strong>{diagram.title}</strong>
            </button>
          ))}
        </div>
      </div>
      <div className={styles.edges}>
        <h4>{copy.edgeTitle}</h4>
        <div className={styles.edgeTabs} role="group" aria-label={copy.edgeNav}>
          {scenario.edgeCases.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={index === edgeIndex} onClick={() => setEdge(index)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className={styles.edgeGrid}>
          <div>
            <h5>{copy.event}</h5><p>{edge.input}</p>
            <h5>{copy.solution}</h5><p>{edge.rule}</p>
            {edge.bookingRace && (
              <button type="button" aria-haspopup="dialog" onClick={() => setOverlay({ kind: "sql", code: edge.code, source: edge.source })}>
                {copy.sql}
              </button>
            )}
          </div>
          <div>
            <h5>{copy.check}</h5><p>{edge.check}</p>
            <div className={styles.caseActions}>
              <button className={styles.primary} type="button" aria-haspopup="dialog" onClick={() => runCase(edge)}>
                {edge.bookingRace ? copy.guarded : copy.run}
              </button>
              {edge.bookingRace && (
                <button type="button" aria-haspopup="dialog" onClick={() => runCase(edge, false)}>{copy.compare}</button>
              )}
            </div>
          </div>
        </div>
      </div>
      <dialog className={styles.drawer} ref={drawer} aria-labelledby={`${id}-drawer`} onClose={() => setOverlay(null)}>
        <header>
          <h4 id={`${id}-drawer`}><PanelTitle overlay={overlay} copy={copy} /></h4>
          <form method="dialog"><button type="submit">{copy.close}</button></form>
        </header>
        <div className={styles.drawerBody}><PanelBody overlay={overlay} copy={copy} /></div>
      </dialog>
    </div>
  );
}
