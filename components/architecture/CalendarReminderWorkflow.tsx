"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const scenarios = ["booked", "moved", "cancelled", "repeated"] as const;
type Scenario = typeof scenarios[number];
type Outcome = "sent" | "stale" | "cancelled" | "duplicate";

const bookingId = "TR-024";
const original = { version: 1, appointment: "16:00", due: "14:00" };
const moved = { version: 2, appointment: "18:00", due: "16:00" };

const attemptsByScenario = {
  booked: [original],
  moved: [original, moved],
  cancelled: [original],
  repeated: [original, original],
};

function simulate(scenario: Scenario, completed: number) {
  const activeVersion = scenario === "moved" ? moved.version : original.version;
  const claimed = new Set<string>();

  return attemptsByScenario[scenario].slice(0, completed).map((attempt) => {
    const key = `${bookingId}:v${attempt.version}:reminder-2h`;
    let outcome: Outcome;
    if (scenario === "cancelled") {
      outcome = "cancelled";
    } else if (attempt.version !== activeVersion) {
      outcome = "stale";
    } else if (claimed.has(key)) {
      outcome = "duplicate";
    } else {
      claimed.add(key);
      outcome = "sent";
    }
    return { ...attempt, key, outcome };
  });
}

const content = {
  sr: {
    title: "Jedan podsetnik za važeći termin iz kalendara",
    intro: "Trener šalje podsetnik dva sata pre treninga. n8n pokreće proveru po rasporedu i čita trenutno stanje rezervacije neposredno pre slanja.",
    flow: "Schedule Trigger → Pročitaj rezervaciju → Proveri verziju i status → Zauzmi jedinstveni ključ → Pošalji",
    open: "Otvori simulaciju podsetnika",
    close: "Zatvori",
    group: "Stanje rezervacije",
    scenarios: { booked: "Termin potvrđen", moved: "Termin pomeren", cancelled: "Termin otkazan", repeated: "Posao pokrenut dvaput" },
    state: {
      booked: "Termin u 16:00. Podsetnik je planiran za 14:00.",
      moved: "Termin je pomeren sa 16:00 na 18:00 pre slanja. Stari posao i dalje može da se pokrene u 14:00, a novi podsetnik je planiran za 16:00.",
      cancelled: "Termin u 16:00 je otkazan pre slanja. Posao se ipak pokreće u 14:00 i proverava status rezervacije.",
      repeated: "Termin u 16:00 je potvrđen. Dva pokretanja pokušavaju da obrade isti podsetnik u 14:00.",
    },
    run: (time: string) => `Pokreni proveru u ${time}`,
    reset: "Ponovi scenario",
    sentCount: "Poslati podsetnici",
    history: "Ishod provere",
    pending: "Pokreni zakazanu proveru da vidiš ishod.",
    time: "Vreme provere",
    job: "Ključ posla",
    outcomes: {
      sent: "Podsetnik poslat",
      stale: "Preskočeno · stara verzija termina",
      cancelled: "Preskočeno · termin otkazan",
      duplicate: "Preskočeno · ključ već zauzet",
    },
    details: {
      sent: (time: string) => `Klijent dobija podsetnik za trening u ${time}.`,
      stale: () => "Vreme iz starog posla više ne odgovara rezervaciji. Za stari termin ne odlazi poruka.",
      cancelled: () => "Kalendar vraća status „otkazano“. Tok se zaustavlja pre slanja.",
      duplicate: () => "Prvo izvršavanje je zauzelo isti ključ. Drugo se zaustavlja pre poziva servisu za slanje.",
    },
    safeguard: "Pre slanja upisujemo jedinstveni ključ sastavljen od ID-a rezervacije, verzije i vrste podsetnika. Samo izvršavanje koje je prvo upisalo ključ nastavlja. Kad servis za dostavu ne potvrdi ishod, proveravamo njegov status ili ponavljamo sa istim ključem ako servis podržava idempotentno slanje.",
    scope: "U primeru se termin menja pre slanja. Poruka koja je već isporučena ostaje kod primaoca.",
  },
  en: {
    title: "One calendar reminder for the current appointment",
    intro: "A trainer sends a reminder two hours before a session. n8n runs on a schedule and reads the current booking immediately before it sends.",
    flow: "Schedule Trigger → Read booking → Check version and status → Claim unique key → Send",
    open: "Open reminder simulation",
    close: "Close",
    group: "Booking scenario",
    scenarios: { booked: "Booking confirmed", moved: "Booking rescheduled", cancelled: "Booking cancelled", repeated: "Job runs twice" },
    state: {
      booked: "The session starts at 16:00. The reminder is scheduled for 14:00.",
      moved: "The session moves from 16:00 to 18:00 before sending. The old job can still run at 14:00, and the new reminder is scheduled for 16:00.",
      cancelled: "The 16:00 session is cancelled before sending. The job still runs at 14:00 and checks the booking status.",
      repeated: "The 16:00 session is confirmed. Two executions try to process the same reminder at 14:00.",
    },
    run: (time: string) => `Run the ${time} check`,
    reset: "Restart scenario",
    sentCount: "Reminders sent",
    history: "Check results",
    pending: "Run the scheduled check to see what happens.",
    time: "Check time",
    job: "Job key",
    outcomes: {
      sent: "Reminder sent",
      stale: "Skipped · outdated booking version",
      cancelled: "Skipped · booking cancelled",
      duplicate: "Skipped · key already claimed",
    },
    details: {
      sent: (time: string) => `The client receives a reminder for the ${time} session.`,
      stale: () => "The time from the old job is out of date. No message goes out for that slot.",
      cancelled: () => "The calendar reports a cancelled booking. The workflow stops before sending.",
      duplicate: () => "The first execution claimed this key. The second execution stops before calling the delivery service.",
    },
    safeguard: "Before sending, we insert a unique key made from the booking ID, version and reminder type. Only the execution that successfully inserts it can send. If the delivery provider leaves the outcome uncertain, we check the status or retry with the same key if the provider supports idempotent requests.",
    scope: "In this example the booking changes before sending. A message already delivered stays with the recipient.",
  },
};

export default function CalendarReminderWorkflow({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [scenario, setScenario] = useState<Scenario>("booked");
  const [completed, setCompleted] = useState(0);
  const next = attemptsByScenario[scenario][completed];
  const history = simulate(scenario, completed);
  const sent = history.filter((attempt) => attempt.outcome === "sent").length;

  return (
    <div id="calendar-reminder-workflow" className={shared.example} role="region" aria-labelledby={`${id}-workflow`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-workflow`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={shared.diagram}><p>{copy.flow}</p></div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.group}>
            {scenarios.map((option) => (
              <button key={option} type="button" aria-pressed={option === scenario} onClick={() => {
                setScenario(option);
                setCompleted(0);
              }}>{copy.scenarios[option]}</button>
            ))}
          </div>
          <div className={comparison.common}><span>{bookingId}</span><p>{copy.state[scenario]}</p></div>
          <div className={shared.caseActions}>
            <button className={shared.primary} type="button" onClick={() => setCompleted(next ? completed + 1 : 0)}>
              {next ? copy.run(next.due) : copy.reset}
            </button>
          </div>
          <div className={comparison.observation} aria-live="polite">
            <h5>{copy.history}</h5>
            <p>{copy.sentCount} · <strong>{sent}</strong></p>
            {history.length === 0 ? <p>{copy.pending}</p> : (
              <ol className={shared.viewFlow}>
                {history.map(({ key, outcome, due, appointment }) => (
                  <li key={`${key}:${outcome}`}>
                    <h5>{copy.outcomes[outcome]}</h5>
                    <p>{copy.details[outcome](appointment)}</p>
                    <p>{copy.time} · <strong>{due}</strong> · {copy.job} · <code>{key}</code></p>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <p>{copy.safeguard}</p>
          <p>{copy.scope}</p>
        </div>
      </dialog>
    </div>
  );
}
