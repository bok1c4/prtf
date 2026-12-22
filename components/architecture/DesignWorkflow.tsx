"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";
import styles from "./DesignWorkflow.module.css";

const steps = ["brief", "identity", "draft", "revision", "release"] as const;
type Step = typeof steps[number];

const palette = [
  { color: "#F8E7CC", sr: "Testo", en: "Dough" },
  { color: "#3F221B", sr: "Kora", en: "Crust" },
  { color: "#A83C28", sr: "Peć", en: "Oven" },
];

const content = {
  sr: {
    title: "Od briefa do prve objave za pekaru",
    intro: "Pekara Rano testo uvodi poručivanje hleba za subotu. Prva objava treba da kaže kako se poručuje i kada se preuzima.",
    overview: ["Dogovor o cilju", "Znak, boje i tipografija", "Objava spremna za kanal"],
    open: "Otvori simulaciju dizajna",
    close: "Zatvori",
    group: "Faze dizajna i objave",
    steps: { brief: "Brief", identity: "Identitet", draft: "Nacrt", revision: "Izmena", release: "Prva objava" },
    next: { brief: "Prikaži vizuelni identitet", identity: "Otvori prvi nacrt", draft: "Simuliraj zahtev za izmenu", revision: "Odobri izmenu i simuliraj objavu", release: "Vrati se na brief" },
    brief: [
      ["Publika", "Ljudi iz kraja koji žele da unapred rezervišu hleb za vikend."],
      ["Cilj", "Porudžbine kroz poruke do petka u 18 h. Preuzimanje je subotom od 8 do 12 h."],
      ["Isporuka", "Osnovni vizuelni identitet, jedna Instagram objava u formatu 4:5 i prateći tekst."],
    ],
    type: "Naslovi u serifnom pismu, detalji i pozivi na akciju u jednostavnom sans-serifu.",
    identity: "Dizajner izvlači malu paletu iz boja testa, kore i peći. Znak i naslovi postavljaju ton, dok tekst mora da ostane lako čitljiv na telefonu.",
    draft: "Dizajner slaže objavu, fotograf priprema kadar hleba za prateći sadržaj, a urednik piše opis i proverava podatke o rezervaciji. Prvi nacrt stavlja akciju u vizual, a vreme preuzimanja u opis.",
    feedback: "Vreme preuzimanja je samo u opisu. Možemo li da ga stavimo direktno na vizual? Ljudi često vide objavu u prolazu.",
    feedbackTitle: "Povratna informacija klijenta",
    revision: "Dizajner ističe vreme uz poziv na rezervaciju. Urednik proverava da su vreme i rok isti u vizualu i opisu. Tim šalje novi pregled na telefonu klijentu na odobrenje.",
    release: "Klijent odobrava drugu verziju. Tim proverava izvoz u formatu 4:5, čitljivost i podatke u opisu. U simulaciji je odobrena verzija objavljena.",
    status: { draft: "Nacrt na pregledu", revision: "Izmena čeka odobrenje", release: "Objavljeno u simulaciji" },
    caption: "Opis objave",
    captionText: "Subotnji hleb rezerviši porukom do petka u 18 h. Preuzimanje u pekari je u subotu od 8 do 12 h.",
    headline: "Hleb za subotu",
    pickup: "Subota · 8–12 h",
    action: "Rezerviši porukom",
    before: "Prvi nacrt",
    after: "Posle izmene",
  },
  en: {
    title: "From a bakery brief to its first post",
    intro: "Rano testo bakery is taking preorders for Saturday bread. Its first post needs to tell customers how to order and when to pick up.",
    overview: ["Agree on the goal", "Mark, palette and typography", "A post ready for its channel"],
    open: "Open design simulation",
    close: "Close",
    group: "Design and publication stages",
    steps: { brief: "Brief", identity: "Identity", draft: "Draft", revision: "Revision", release: "First post" },
    next: { brief: "Show the visual identity", identity: "Open the first draft", draft: "Simulate a revision request", revision: "Approve the revision and simulate publishing", release: "Return to the brief" },
    brief: [
      ["Audience", "Local customers who want to reserve bread for the weekend."],
      ["Goal", "Take orders by message by Friday at 6 p.m. Pickup is on Saturday from 8 a.m. to noon."],
      ["Deliverables", "A basic visual identity, one 4:5 Instagram post and its caption."],
    ],
    type: "Serif headlines with simple sans-serif type for details and calls to action.",
    identity: "The designer builds a palette around dough, crust and the oven. The mark and headline type set the tone, while the details stay legible on a phone.",
    draft: "The designer lays out the post, the photographer prepares a bread shot for supporting content, and the editor writes the caption and verifies the booking details. The first draft puts the call to action on the graphic and the pickup hours in the caption.",
    feedback: "The pickup hours are only in the caption. Can we put them on the graphic? People often glance at the post while scrolling.",
    feedbackTitle: "Client feedback",
    revision: "The designer highlights the pickup hours next to the call to action. The editor checks that the hours and deadline match across the graphic and caption. The team sends an updated mobile preview to the client for approval.",
    release: "The client approves version two. The team checks the 4:5 export, legibility and caption details. The simulation marks the approved version as published.",
    status: { draft: "Draft under review", revision: "Revision awaiting approval", release: "Published in the simulation" },
    caption: "Post caption",
    captionText: "Message us by Friday at 6 p.m. to reserve your Saturday bread. Pick it up at the bakery on Saturday from 8 a.m. to noon.",
    headline: "Bread for Saturday",
    pickup: "Saturday · 8 a.m.–noon",
    action: "Reserve by message",
    before: "First draft",
    after: "After revision",
  },
};

function PostPreview({ copy, revised }: { copy: typeof content[Language]; revised: boolean }) {
  return (
    <figure className={styles.preview}>
      <figcaption>{revised ? copy.after : copy.before}</figcaption>
      <div className={styles.post}>
        <span className={styles.brand}>Rano testo</span>
        <span className={styles.headline}>{copy.headline}</span>
        {revised && <strong className={styles.pickup}>{copy.pickup}</strong>}
        <span className={styles.action}>{copy.action}</span>
      </div>
    </figure>
  );
}

export default function DesignWorkflow({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<Step>("brief");

  return (
    <div id="design-workflow" className={shared.example} role="region" aria-labelledby={`${id}-workflow`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-workflow`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={`${shared.diagram} ${styles.overview}`}>
        <ol>{copy.overview.map((item) => <li key={item}>{item}</li>)}</ol>
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.group}>
            {steps.map((phase) => (
              <button key={phase} type="button" aria-pressed={step === phase} onClick={() => setStep(phase)}>{copy.steps[phase]}</button>
            ))}
          </div>
          <button className={shared.primary} type="button" onClick={() => setStep(steps[(steps.indexOf(step) + 1) % steps.length])}>
            {copy.next[step]}
          </button>
          <div className={styles.stage} aria-live="polite">
            {step === "brief" && (
              <dl className={shared.results}>
                {copy.brief.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}
              </dl>
            )}
            {step === "identity" && (
              <>
                <div className={styles.mark}><span className={styles.brand}>Rano testo</span></div>
                <ul className={styles.palette}>
                  {palette.map((swatch) => (
                    <li key={swatch.color}><span aria-hidden="true" style={{ backgroundColor: swatch.color }} />{swatch[language]} <code>{swatch.color}</code></li>
                  ))}
                </ul>
                <p>{copy.type}</p>
                <p>{copy.identity}</p>
              </>
            )}
            {(step === "draft" || step === "revision" || step === "release") && (
              <>
                <div className={comparison.common}>
                  <h5>{copy.status[step]}</h5>
                  <p>{copy[step]}</p>
                </div>
                {step === "revision" && (
                  <blockquote className={styles.feedback}>
                    <h5>{copy.feedbackTitle}</h5>
                    <p>“{copy.feedback}”</p>
                  </blockquote>
                )}
                <div className={styles.previews}>
                  {step !== "release" && <PostPreview copy={copy} revised={false} />}
                  {step !== "draft" && <PostPreview copy={copy} revised />}
                </div>
                <h5>{copy.caption}</h5>
                <p>{copy.captionText}</p>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
