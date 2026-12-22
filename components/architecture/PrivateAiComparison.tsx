"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const usageOptions = [1, 8, 24] as const;
const accessOptions = ["allowed", "denied", "missing"] as const;
type Access = typeof accessOptions[number];
type Usage = typeof usageOptions[number];

const pricing = { days: 30, localWatts: 150, electricityCents: 20, machineCents: 90000, machineMonths: 36, gpuCents: 60, storageCents: 1000 };

const content = {
  sr: {
    title: "Isto pitanje, lokalni model ili iznajmljeni GPU",
    question: "Ko odobrava nabavku od 120.000 RSD?",
    paths: ["Lokalni model", "Iznajmljeni GPU"],
    summary: [
      "Dokumenti, pretraga i model rade na opremi firme.",
      "Dokumenti i pretraga ostaju u firmi. Model radi na iznajmljenoj instanci.",
    ],
    open: "Uporedi privatni AI",
    close: "Zatvori",
    task: "Isti model i isto pitanje iz interne nabavke",
    accessTitle: "Pristup dokumentu",
    access: { allowed: "Dokument je dostupan", denied: "Uloga nema pristup", missing: "Dokument nije u indeksu" },
    search: "Gde se proveravaju dozvole?",
    permissionCheck: "U pretrazi unutar firme, pre poziva modela.",
    payload: "Šta dobija model?",
    flows: [
      "Pitanje i dozvoljeni odlomak iz procedure, unutar mreže firme.",
      "Pitanje i dozvoljeni odlomak odlaze na GPU preko šifrovane veze. Ceo dokument i indeks ostaju u firmi.",
    ],
    blockedFlows: [
      "Model se ne poziva. Pitanje ostaje u aplikaciji firme.",
      "Model se ne poziva. Pitanje i odlomci se ne šalju na GPU.",
    ],
    response: "Odgovor zaposlenom",
    answers: {
      allowed: "Nabavku odobrava finansijski menadžer.",
      denied: "Ne mogu da potvrdim odgovor iz izvora dostupnih vašem nalogu.",
      missing: "Ne mogu da potvrdim odgovor iz trenutno dostupnih izvora.",
    },
    next: {
      allowed: "Izvor u simulaciji · Procedura nabavke, § 3",
      denied: "Zaposleni može da se obrati timu za nabavku. Aplikacija ne otkriva koji su mu dokumenti nedostupni.",
      missing: "Tim proverava indeksiranje. Ponovni pokušaj ima smisla kad je odobreni izvor u indeksu.",
    },
    costTitle: "Mesečni troškovi iz primera",
    usage: "Sati rada dnevno",
    hours: "h/dan",
    uptime: "Sati rada u mesecu",
    energy: "Struja",
    hardware: "Oprema raspoređena na 36 meseci",
    compute: "Zakup GPU-a",
    storage: "Skladište za instancu",
    total: "Ukupno mesečno",
    assumptions: "Ilustrativne pretpostavke za mesec od 30 dana. Oprema i GPU instanca rade samo izabrane sate. Transfer, porezi i održavanje nisu uračunati.",
    capacity: "Pre kupovine ili zakupa proveri da ista verzija modela staje u memoriju i odgovara dovoljno brzo na obe opcije.",
    stillBilled: "Preskočen upit ne skraćuje vreme zakupa dok je instanca uključena.",
    alreadyOwned: "Ako već imaš odgovarajuću opremu, za dodatni trošak struje pogledaj prvi red.",
    cloudNote: "Za slanje na udaljeni GPU firma mora da dozvoli i obradu van svoje mreže. Veza štiti prenos, a pristup instanci i čuvanje logova uređuju se odvojeno.",
  },
  en: {
    title: "One question, a local model or a rented GPU",
    question: "Who approves a purchase of RSD 120,000?",
    paths: ["Local model", "Rented GPU"],
    summary: [
      "Documents, search and the model run on company hardware.",
      "Documents and search stay inside the company. The model runs on a rented instance.",
    ],
    open: "Compare private AI setups",
    close: "Close",
    task: "The same model and internal purchasing question",
    accessTitle: "Document access",
    access: { allowed: "Document available", denied: "Role has no access", missing: "Document absent from index" },
    search: "Where are permissions checked?",
    permissionCheck: "In company-side search before calling the model.",
    payload: "What reaches the model?",
    flows: [
      "The question and a permitted policy excerpt stay on the company network.",
      "The question and a permitted excerpt travel to the GPU over an encrypted connection. The full document and index stay inside the company.",
    ],
    blockedFlows: [
      "The model is skipped. The question stays in the company application.",
      "The model is skipped. The question and excerpts are not sent to the GPU.",
    ],
    response: "Reply to the employee",
    answers: {
      allowed: "The finance manager approves the purchase.",
      denied: "I can’t verify an answer using sources available to your account.",
      missing: "I can’t verify an answer from currently available sources.",
    },
    next: {
      allowed: "Simulated source · Purchasing policy, § 3",
      denied: "The employee can ask the purchasing team. The application does not reveal which documents they cannot access.",
      missing: "The team checks the index. Retry once the approved source is indexed.",
    },
    costTitle: "Example monthly costs",
    usage: "Runtime per day",
    hours: "h/day",
    uptime: "Monthly runtime",
    energy: "Electricity",
    hardware: "Hardware spread over 36 months",
    compute: "GPU rental",
    storage: "Instance storage",
    total: "Monthly total",
    assumptions: "Illustrative assumptions for a 30-day month. The local machine and GPU instance run only for the selected hours. Transfer, taxes and maintenance are excluded.",
    capacity: "Before buying or renting, check that the same model version fits in memory and responds fast enough on both setups.",
    stillBilled: "Skipping a request does not reduce the time billed while the instance is running.",
    alreadyOwned: "If you already have suitable hardware, see the electricity row for the additional power cost.",
    cloudNote: "Sending data to a rented GPU also requires company approval for processing outside its network. Encryption protects the connection. Instance access and log retention need separate controls.",
  },
};

export default function PrivateAiComparison({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [access, setAccess] = useState<Access>("allowed");
  const [hours, setHours] = useState<Usage>(8);
  const available = access === "allowed";
  const runtime = hours * pricing.days;
  const electricity = runtime * pricing.localWatts / 1000 * pricing.electricityCents;
  const hardware = pricing.machineCents / pricing.machineMonths;
  const rental = runtime * pricing.gpuCents;
  const amount = new Intl.NumberFormat(language === "sr" ? "sr-Latn-RS" : "en-US", {
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
  const usd = (cents: number) => `${amount.format(cents / 100)} USD`;

  return (
    <div id="private-ai-comparison" className={shared.example} role="region" aria-labelledby={`${id}-comparison`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-comparison`}>{copy.title}</h3>
        <p>“{copy.question}”</p>
      </header>
      <div className={comparison.setup}>
        {copy.paths.map((path, index) => (
          <div key={path}><h4>{path}</h4><p>{copy.summary[index]}</p></div>
        ))}
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={comparison.common}><h5>{copy.task}</h5><p>“{copy.question}”</p></div>
          <div className={shared.simStages} role="group" aria-label={copy.accessTitle}>
            {accessOptions.map((option) => (
              <button key={option} type="button" aria-pressed={option === access} onClick={() => setAccess(option)}>{copy.access[option]}</button>
            ))}
          </div>
          <p><strong>{copy.search}</strong> {copy.permissionCheck}</p>
          <div aria-live="polite">
            <div className={comparison.outcomes}>
              {copy.paths.map((path, index) => (
                <div key={path} role="group" aria-label={path}>
                  <h5>{path}</h5>
                  <p><strong>{copy.payload}</strong> {(available ? copy.flows : copy.blockedFlows)[index]}</p>
                </div>
              ))}
            </div>
            <div className={comparison.observation}>
              <h5>{copy.response}</h5>
              <p>{copy.answers[access]}</p>
              <p>{copy.next[access]}</p>
            </div>
          </div>
          <p>{copy.cloudNote}</p>
          <h4>{copy.costTitle}</h4>
          <div className={shared.simStages} role="group" aria-label={copy.usage}>
            {usageOptions.map((option) => (
              <button key={option} type="button" aria-pressed={option === hours} onClick={() => setHours(option)}>{option} {copy.hours}</button>
            ))}
          </div>
          <div aria-live="polite">
            <p>{copy.uptime} · <strong>{runtime} h</strong></p>
            <div className={comparison.outcomes}>
              <div role="group" aria-label={`${copy.paths[0]} · ${copy.costTitle}`}>
                <h5>{copy.paths[0]}</h5>
                <dl>
                  <div><dt>{copy.energy} · {pricing.localWatts} W × {usd(pricing.electricityCents)}/kWh</dt><dd>{usd(electricity)}</dd></div>
                  <div><dt>{copy.hardware} · {usd(pricing.machineCents)}</dt><dd>{usd(hardware)}</dd></div>
                  <div><dt>{copy.total}</dt><dd data-state="ok">{usd(electricity + hardware)}</dd></div>
                </dl>
                <p>{copy.alreadyOwned}</p>
              </div>
              <div role="group" aria-label={`${copy.paths[1]} · ${copy.costTitle}`}>
                <h5>{copy.paths[1]}</h5>
                <dl>
                  <div><dt>{copy.compute} · {usd(pricing.gpuCents)}/h</dt><dd>{usd(rental)}</dd></div>
                  <div><dt>{copy.storage}</dt><dd>{usd(pricing.storageCents)}</dd></div>
                  <div><dt>{copy.total}</dt><dd data-state="ok">{usd(rental + pricing.storageCents)}</dd></div>
                </dl>
                <p>{copy.stillBilled}</p>
              </div>
            </div>
          </div>
          <p>{copy.assumptions}</p>
          <p>{copy.capacity}</p>
        </div>
      </dialog>
    </div>
  );
}
