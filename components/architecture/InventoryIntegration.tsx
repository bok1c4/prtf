"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";
import styles from "./InventoryIntegration.module.css";

const incoming = [
  { code: "A-SSD1T", quantity: 18 },
  { code: "A-MON24", quantity: 4 },
  { code: "A-DDR32V2", quantity: 7 },
];
const legacyItems = new Map([
  ["A-SSD1T", { sku: "SSD-1TB", quantity: 12 }],
  ["A-MON24", { sku: "MON-24", quantity: 8 }],
]);
const preview = incoming.map((row) => ({ ...row, current: legacyItems.get(row.code) }));

const content = {
  sr: {
    title: "Od CSV-a do odobrenog uvoza zaliha",
    intro: "Prodavnica dobija novo stanje zaliha. Stari program može da izveze i uveze CSV, pa oko njega pravimo adapter i ekran za pregled.",
    roles: [
      ["n8n", "Zakazuje posao, poziva adapter i obaveštava tim kad je pregled spreman."],
      ["Naš adapter", "Čita oba CSV-a, prevodi šifre, proverava količine i priprema razlike. Odobrene redove pretvara u CSV za postojeći program."],
      ["Portal za pregled", "Prikazuje staro i predloženo stanje. Osoba iz nabavke bira koje redove odobrava."],
    ],
    open: "Otvori simulaciju integracije",
    close: "Zatvori",
    prepare: "Pripremi pregled promena",
    pending: "Stari program još ima prethodno stanje zaliha.",
    input: "Fajlovi za poređenje",
    files: "Stanje iz programa · stock-export.csv. Dolazne količine · stock-update.csv.",
    preview: "Pregled pre uvoza",
    select: "Izaberi promene koje odobravaš",
    previous: "Trenutno",
    proposed: "Predlog",
    stock: "kom",
    unknown: "Šifra nije uparena · potrebna ručna provera",
    approve: "Odobri izabrano i simuliraj uvoz",
    result: "Ishod u starom programu",
    updated: "Ažuriranih artikala",
    finalQuantity: "Stanje posle uvoza",
    unchanged: "Ostaje isto",
    skipped: "Neuparena šifra ostaje na proveri.",
    receipt: "Adapter je napravio CSV samo za odobrene redove. U simulaciji stari program potvrđuje uvoz, a n8n prosleđuje ishod timu.",
    reset: "Pokreni novi pregled",
    note: "U stvarnom toku adapter ponovo proverava stanje pre uvoza. Ako se razlikuje od odobrenog pregleda, traži novi pregled.",
  },
  en: {
    title: "From CSV files to an approved inventory import",
    intro: "A shop receives updated stock quantities. Its older program can export and import CSV, so we build an adapter and a review screen around it.",
    roles: [
      ["n8n", "Schedules the job, calls the adapter and tells the team when the preview is ready."],
      ["Our adapter", "Reads both CSVs, maps codes, checks quantities and prepares the diff. It converts approved rows into a CSV the existing program accepts."],
      ["Review portal", "Shows current and proposed stock. A purchasing team member chooses which rows to approve."],
    ],
    open: "Open integration simulation",
    close: "Close",
    prepare: "Prepare the change preview",
    pending: "The old program still has the previous stock levels.",
    input: "Files to compare",
    files: "Existing stock · stock-export.csv. Incoming quantities · stock-update.csv.",
    preview: "Preview before import",
    select: "Select the changes you approve",
    previous: "Current",
    proposed: "Proposed",
    stock: "units",
    unknown: "Unmatched product code · manual review required",
    approve: "Approve selected rows and simulate import",
    result: "Result in the old program",
    updated: "Products updated",
    finalQuantity: "Stock after import",
    unchanged: "Unchanged",
    skipped: "The unmatched code stays in review.",
    receipt: "The adapter produced a CSV with only the approved rows. In the simulation the old program confirms the import and n8n sends the outcome to the team.",
    reset: "Start a new preview",
    note: "In a live workflow, the adapter checks current stock again before import. If it has changed since approval, the team gets a fresh preview.",
  },
};

export default function InventoryIntegration({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const status = useRef<HTMLHeadingElement>(null);
  const [stage, setStage] = useState<"input" | "review" | "imported">("input");
  const [selected, setSelected] = useState<string[]>([]);

  function startPreview() {
    setSelected([]);
    setStage("review");
    status.current?.focus();
  }

  return (
    <div id="inventory-integration" className={shared.example} role="region" aria-labelledby={`${id}-integration`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-integration`}>{copy.title}</h3>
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
          <div className={comparison.common} role="status">
            <h5 ref={status} tabIndex={-1}>{stage === "input" ? copy.input : stage === "review" ? copy.preview : copy.result}</h5>
            {stage === "imported" ? <p>{copy.updated} · <strong>{selected.length}</strong></p> : <p>{copy.pending}</p>}
          </div>
          {stage === "input" && <div className={comparison.observation}><p>{copy.files}</p></div>}
          {stage === "review" && (
            <fieldset className={styles.rows}>
              <legend>{copy.select}</legend>
              {preview.map(({ code, current, quantity }) => (
                <label key={code} className={styles.row}>
                  <input type="checkbox" disabled={!current} checked={selected.includes(code)} onChange={(event) => {
                    setSelected(event.target.checked ? [...selected, code] : selected.filter((entry) => entry !== code));
                  }} />
                  <span>
                    <strong>{current ? `${code} → ${current.sku}` : code}</strong>
                    <span>{current ? `${copy.previous} ${current.quantity} → ${copy.proposed} ${quantity} ${copy.stock}` : copy.unknown}</span>
                  </span>
                </label>
              ))}
            </fieldset>
          )}
          {stage === "imported" && (
            <div className={comparison.observation}>
              <dl className={shared.results}>
                {preview.map(({ code, current, quantity }) => {
                  if (!current) return <div key={code} data-state="attention"><dt>{code}</dt><dd>{copy.skipped}</dd></div>;
                  const approved = selected.includes(code);
                  return <div key={code}><dt>{current.sku}</dt><dd>{copy.finalQuantity} · {approved ? quantity : current.quantity} {copy.stock}{!approved && ` · ${copy.unchanged}`}</dd></div>;
                })}
              </dl>
              <p>{copy.receipt}</p>
            </div>
          )}
          {stage === "review" ? (
            <button className={shared.primary} type="button" disabled={selected.length === 0} onClick={() => {
              setStage("imported");
              status.current?.focus();
            }}>{copy.approve}</button>
          ) : (
            <button className={shared.primary} type="button" onClick={startPreview}>{stage === "input" ? copy.prepare : copy.reset}</button>
          )}
          <p>{copy.note}</p>
        </div>
      </dialog>
    </div>
  );
}
