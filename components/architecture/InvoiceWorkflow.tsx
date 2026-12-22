"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";
import styles from "./InvoiceWorkflow.module.css";

const scenarios = ["correct", "wrongTotal", "duplicate"] as const;
const checks = ["identity", "amounts", "purchase"] as const;
type Scenario = typeof scenarios[number];
type Check = typeof checks[number];

const invoice = {
  number: "FA-024", supplier: "Demo PC", supplierId: "SUP-018", order: "PO-071",
  lines: [{ sku: "SSD-1TB", quantity: 2, unit: 8000 }, { sku: "MON-24", quantity: 1, unit: 24000 }],
  tax: 8000, pdfTotal: 48000, wrongTotal: 48200,
};
const subtotal = invoice.lines.reduce((sum, line) => sum + line.quantity * line.unit, 0);
const expectedTotal = subtotal + invoice.tax;

const content = {
  sr: {
    title: "Od PDF fakture do odobrenog uvoza",
    intro: "N8n čita tekst iz PDF-a, a AI predlaže strukturirana polja. Zatim pravila provere zbir i duplikate, pa osoba iz nabavke pregleda nacrt uz izvorni dokument.",
    flow: "PDF → Extract From File → Information Extractor → Provera → Odobrenje → Uvoz",
    open: "Otvori simulaciju fakture",
    close: "Zatvori",
    scenarioGroup: "Stanje fakture",
    scenarios: { correct: "Ispravan nacrt", wrongTotal: "Pogrešan iznos", duplicate: "Faktura je stigla dvaput" },
    pdf: "Izvorni PDF",
    draft: "Podaci za uvoz",
    supplier: "Dobavljač",
    number: "Broj fakture",
    order: "Narudžbenica",
    subtotal: "Osnovica",
    tax: "PDV",
    total: "Ukupno",
    ai: "Prvobitni AI predlog",
    calculated: "Provera iz stavki",
    corrected: "Iznos potvrđen prema PDF-u",
    correct: "Prepiši tačan iznos iz PDF-a",
    results: {
      waiting: "Čeka ljudsku proveru",
      wrong: "Uvoz blokiran · iznosi se ne poklapaju",
      duplicate: "Duplikat · faktura je već uvezena",
      imported: "Faktura je uvezena u simulaciji",
    },
    bad: "Pravilo ponovo računa iznos iz stavki i PDV-a. Operater poredi i rezultat i AI predlog sa originalnim PDF-om pre ispravke.",
    repeated: "Dobavljač i broj fakture već postoje u evidenciji. Čak i ako PDF stigne pod drugim nazivom, ovaj pokušaj ne dodaje novi zapis.",
    ready: "Iznosi se slažu. Odobrenje je potrebno pre upisa u evidenciju.",
    checklist: "Šta operater potvrđuje pre uvoza",
    checks: {
      identity: "Dobavljač i broj fakture se poklapaju sa originalnim PDF-om.",
      amounts: "Količine, jedinične cene, PDV, zbir i valuta su tačni.",
      purchase: "Faktura odgovara narudžbenici i nema već uvezene fakture sa istom referencom.",
    },
    approve: "Odobri i simuliraj uvoz",
    resend: "Pošalji istu fakturu ponovo",
    entries: "Zapisi za ovu fakturu",
    added: "Dodato u ovom pokušaju",
    scope: "Probni dokument sa tekstom. Za skenirani PDF prvo koristimo OCR. Uvoz i provere se ovde samo simuliraju.",
  },
  en: {
    title: "From a PDF invoice to an approved import",
    intro: "n8n reads text from the PDF and AI proposes structured fields. Rules then check the total and duplicates before a purchasing reviewer compares the draft with the original.",
    flow: "PDF → Extract From File → Information Extractor → Validation → Approval → Import",
    open: "Open invoice simulation",
    close: "Close",
    scenarioGroup: "Invoice scenario",
    scenarios: { correct: "Correct draft", wrongTotal: "Wrong total", duplicate: "Invoice received twice" },
    pdf: "Original PDF",
    draft: "Import fields",
    supplier: "Supplier",
    number: "Invoice number",
    order: "Purchase order",
    subtotal: "Subtotal",
    tax: "VAT",
    total: "Total",
    ai: "Original AI suggestion",
    calculated: "Calculated from line items",
    corrected: "Total verified against the PDF",
    correct: "Use the verified total from the PDF",
    results: {
      waiting: "Awaiting human review",
      wrong: "Import blocked · totals disagree",
      duplicate: "Duplicate · invoice already imported",
      imported: "Invoice imported in the simulation",
    },
    bad: "A rule recalculates the invoice from the line items and VAT. The reviewer checks that result and the AI suggestion against the original PDF before making a correction.",
    repeated: "The supplier and invoice number already exist in the records. Even if the PDF arrives under a different filename, this attempt adds no new entry.",
    ready: "The totals agree. An operator still has to approve the record before import.",
    checklist: "What the reviewer confirms before importing",
    checks: {
      identity: "The supplier and invoice number match the original PDF.",
      amounts: "Quantities, unit prices, VAT, total and currency are correct.",
      purchase: "The invoice matches the purchase order and the same reference has not already been imported.",
    },
    approve: "Approve and simulate import",
    resend: "Send the same invoice again",
    entries: "Entries for this invoice",
    added: "Added in this attempt",
    scope: "This example uses a text PDF. Scanned PDFs go through OCR first. The checks and import here are simulated.",
  },
};

export default function InvoiceWorkflow({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const statusHeading = useRef<HTMLHeadingElement>(null);
  const [scenario, setScenario] = useState<Scenario>("correct");
  const [corrected, setCorrected] = useState(false);
  const [reviewed, setReviewed] = useState<Check[]>([]);
  const [imported, setImported] = useState(false);
  const proposedTotal = scenario === "wrongTotal" ? invoice.wrongTotal : invoice.pdfTotal;
  const draftTotal = corrected ? invoice.pdfTotal : proposedTotal;
  const mismatch = draftTotal !== expectedTotal;
  const duplicate = scenario === "duplicate";
  const status = duplicate ? "duplicate" : mismatch ? "wrong" : imported ? "imported" : "waiting";
  const canImport = status === "waiting" && reviewed.length === checks.length;
  const formatter = new Intl.NumberFormat(language === "sr" ? "sr-Latn-RS" : "en-US");
  const rsd = (amount: number) => `${formatter.format(amount)} RSD`;

  function selectScenario(option: Scenario) {
    setScenario(option);
    setCorrected(false);
    setReviewed([]);
    setImported(false);
  }

  return (
    <div id="invoice-workflow" className={shared.example} role="region" aria-labelledby={`${id}-workflow`}>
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
          <div className={shared.simStages} role="group" aria-label={copy.scenarioGroup}>
            {scenarios.map((option) => (
              <button key={option} type="button" aria-pressed={option === scenario} onClick={() => selectScenario(option)}>{copy.scenarios[option]}</button>
            ))}
          </div>
          <div className={comparison.common} role="status">
            <h5 ref={statusHeading} tabIndex={-1}>{copy.results[status]}</h5>
            {status !== "imported" && <p>{duplicate ? copy.repeated : mismatch ? copy.bad : copy.ready}</p>}
            <p>{copy.entries} · <strong>{duplicate || imported ? 1 : 0}</strong> · {copy.added} · <strong>{imported ? 1 : 0}</strong></p>
          </div>
          <div className={comparison.observation}>
            <div className={comparison.outcomes}>
              <div role="group" aria-label={copy.pdf}>
                <h5>{copy.pdf} · <code>FA-024.pdf</code></h5>
                <dl>
                  <div><dt>{copy.supplier}</dt><dd>{invoice.supplier} · {invoice.supplierId}</dd></div>
                  <div><dt>{copy.order}</dt><dd>{invoice.order}</dd></div>
                  {invoice.lines.map((line) => <div key={line.sku}><dt>{line.sku}</dt><dd>{line.quantity} × {rsd(line.unit)}</dd></div>)}
                  <div><dt>{copy.subtotal}</dt><dd>{rsd(subtotal)}</dd></div>
                  <div><dt>{copy.tax}</dt><dd>{rsd(invoice.tax)}</dd></div>
                  <div><dt>{copy.total}</dt><dd>{rsd(invoice.pdfTotal)}</dd></div>
                </dl>
              </div>
              <div role="group" aria-label={copy.draft}>
                <h5>{copy.draft}</h5>
                <dl>
                  <div><dt>{copy.number}</dt><dd>{invoice.number}</dd></div>
                  <div><dt>{copy.supplier}</dt><dd>{invoice.supplierId}</dd></div>
                  <div><dt>{copy.calculated}</dt><dd>{rsd(subtotal)} + {rsd(invoice.tax)} = {rsd(expectedTotal)}</dd></div>
                  <div><dt>{copy.ai}</dt><dd data-state={mismatch ? "attention" : undefined}>{rsd(proposedTotal)}</dd></div>
                  {corrected && <div><dt>{copy.corrected}</dt><dd data-state="ok">{rsd(draftTotal)}</dd></div>}
                </dl>
              </div>
            </div>
          </div>
          {mismatch && <button className={shared.primary} type="button" onClick={() => {
            setCorrected(true);
            statusHeading.current?.focus();
          }}>{copy.correct}</button>}
          <fieldset className={styles.checks} disabled={status !== "waiting"}>
            <legend>{copy.checklist}</legend>
            {checks.map((check) => (
              <label key={check}>
                <input type="checkbox" checked={reviewed.includes(check)} onChange={(event) => {
                  setReviewed(event.target.checked ? [...reviewed, check] : reviewed.filter((entry) => entry !== check));
                }} />
                {copy.checks[check]}
              </label>
            ))}
          </fieldset>
          {imported ? (
            <button type="button" onClick={() => {
              selectScenario("duplicate");
              statusHeading.current?.focus();
            }}>{copy.resend}</button>
          ) : (
            <button className={shared.primary} type="button" disabled={!canImport} onClick={() => {
              setImported(true);
              statusHeading.current?.focus();
            }}>{copy.approve}</button>
          )}
          <p>{copy.scope}</p>
        </div>
      </dialog>
    </div>
  );
}
