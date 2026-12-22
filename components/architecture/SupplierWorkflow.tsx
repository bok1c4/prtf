"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const scenarios = ["complete", "missing", "unmatched"] as const;
type Scenario = typeof scenarios[number];
const products = ["SSD-1TB", "RAM-16GB"] as const;
type Product = typeof products[number];

const files = [
  {
    name: "atlas.csv", supplier: "Atlas",
    rows: [{ code: " ssd-1000 ", rawPrice: "6200,00", previous: 6300 }, { code: "MEM16", rawPrice: "3900,00", previous: 3800 }],
  },
  {
    name: "boreal.xlsx", supplier: "Boreal",
    rows: [{ code: "D1000", rawPrice: "5900", previous: 6100 }, { code: "DDR16", rawPrice: "4100", previous: 4100 }],
  },
  {
    name: "cobalt.csv", supplier: "Cobalt",
    rows: [{ code: "SSD1T", rawPrice: "6150", previous: 6150 }, { code: "R16", rawPrice: "4000", previous: 4050 }],
  },
];

const mapping = new Map<string, Product>([
  ["Atlas:SSD-1000", "SSD-1TB"], ["Atlas:MEM16", "RAM-16GB"],
  ["Boreal:D1000", "SSD-1TB"], ["Boreal:DDR16", "RAM-16GB"],
  ["Cobalt:SSD1T", "SSD-1TB"], ["Cobalt:R16", "RAM-16GB"],
]);
const unknownCode = "D1000-V2";

const content = {
  sr: {
    title: "Dnevni pregled tri cenovnika u n8n",
    intro: "Prodavnica računara uvozi dobavljačke cene u radni pregled, poredi iste artikle i proverava odstupanja pre izmene kataloga.",
    workflow: "Schedule Trigger → Preuzimanje → Extract From File → Uparivanje artikala → Izveštaj za nabavku",
    open: "Otvori simulaciju cenovnika",
    close: "Zatvori",
    group: "Stanje uvoza",
    scenarios: { complete: "Svi fajlovi stigli", missing: "Nedostaje fajl", unmatched: "Šifra se ne poklapa" },
    actions: { missing: "Simuliraj prijem fajla i ponovni uvoz", unmatched: "Potvrdi model i odobri uparivanje" },
    reports: {
      complete: "Potpun izveštaj za tri dobavljača",
      missing: "Delimičan izveštaj · 2 od 3 fajla",
      unmatched: "Izveštaj sa jednim redom na proveri",
    },
    notes: {
      complete: "CSV i XLSX se čitaju kao redovi. Ujednačimo nazive kolona, razmake u šiframa i format cene, pa tražimo odobrenu vezu između šifre dobavljača i internog artikla.",
      missing: "Boreal nije dostavio današnji fajl. Dva dostupna cenovnika ulaze u pregled. Nabavka dobija obaveštenje, a prethodna Boreal cena se ne prikazuje kao današnja.",
      unmatched: "Borealov red sa novom šifrom čeka proveru. Nabavka proverava proizvođača i oznaku modela, pa potvrđuje vezu sa internom šifrom. Drugi artikli se porede odmah.",
    },
    recovery: {
      missing: "Novi Boreal fajl je obrađen i izveštaj je ažuriran sa sve tri ponude.",
      unmatched: "Nabavka je potvrdila isti model i odobrila novu vezu. Red je sada uključen u poređenje.",
    },
    fileStatus: "Ulazni fajlovi",
    read: "Učitan",
    absent: "Nedostaje",
    review: "Red čeka ručnu proveru",
    match: "Odobreno uparivanje",
    available: "Najniža od dostupnih ponuda",
    prices: "Prethodna → nova cena",
    samePrice: "ista cena",
    footer: "Probne veleprodajne cene u RSD po komadu, bez PDV-a. Izveštaj služi za pregled. Cene u prodavnici se menjaju tek kad nabavka odobri uvoz.",
  },
  en: {
    title: "Daily comparison of three price lists in n8n",
    intro: "A computer shop imports supplier prices into a staging report, compares like-for-like items and reviews exceptions before changing its catalog.",
    workflow: "Schedule Trigger → Fetch files → Extract From File → Match products → Purchasing report",
    open: "Open price list simulation",
    close: "Close",
    group: "Import scenario",
    scenarios: { complete: "All files received", missing: "File missing", unmatched: "Product code mismatch" },
    actions: { missing: "Simulate receiving and importing the file", unmatched: "Verify the model and approve the match" },
    reports: {
      complete: "Complete report for three suppliers",
      missing: "Partial report · 2 of 3 files",
      unmatched: "Report with one row awaiting review",
    },
    notes: {
      complete: "CSV and XLSX files are read as rows. We standardize column names, spaces in codes and price formatting, then look up the approved mapping to our internal SKU.",
      missing: "Boreal has not supplied today’s file. The other two price lists go into the report. Purchasing gets an alert, and yesterday’s Boreal price is excluded from today’s offers.",
      unmatched: "Boreal’s row with the new code awaits review. Purchasing verifies the manufacturer and model before approving its internal SKU mapping. Other products are compared immediately.",
    },
    recovery: {
      missing: "The new Boreal file has been processed and the report is updated with all three offers.",
      unmatched: "Purchasing verified the model and approved the new mapping. The row is now included in the comparison.",
    },
    fileStatus: "Input files",
    read: "Imported",
    absent: "Missing",
    review: "Row awaits manual review",
    match: "Approved mapping",
    available: "Lowest available offer",
    prices: "Previous → new price",
    samePrice: "unchanged",
    footer: "Illustrative wholesale prices in RSD per unit, excluding VAT. This is a review report. Shop prices change only after purchasing approves an import.",
  },
};

export default function SupplierWorkflow({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const reportHeading = useRef<HTMLHeadingElement>(null);
  const [scenario, setScenario] = useState<Scenario>("complete");
  const [resolved, setResolved] = useState(false);
  const missing = scenario === "missing" && !resolved;
  const renamed = scenario === "unmatched";
  const report = resolved ? "complete" : scenario;
  const amount = new Intl.NumberFormat(language === "sr" ? "sr-Latn-RS" : "en-US");
  const rsd = (price: number) => `${amount.format(price)} RSD`;
  const offers = files.flatMap(({ supplier, rows }) => {
    if (missing && supplier === "Boreal") return [];
    return rows.flatMap((row) => {
      const replaced = renamed && supplier === "Boreal" && row.code === "D1000";
      const code = replaced ? unknownCode : row.code.trim().toUpperCase();
      const sku = replaced && resolved ? "SSD-1TB" : mapping.get(`${supplier}:${code}`);
      if (!sku) return [];
      return [{ supplier, sku, previous: row.previous, price: Number(row.rawPrice.replace(",", ".")) }];
    });
  });

  return (
    <div id="supplier-workflow" className={shared.example} role="region" aria-labelledby={`${id}-workflow`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-workflow`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={shared.diagram}><p>{copy.workflow}</p></div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.group}>
            {scenarios.map((option) => (
              <button key={option} type="button" aria-pressed={scenario === option} onClick={() => {
                setScenario(option);
                setResolved(false);
              }}>{copy.scenarios[option]}</button>
            ))}
          </div>
          <div aria-live="polite">
            <div className={comparison.common}>
              <h5 ref={reportHeading} tabIndex={-1}>{copy.reports[report]}</h5>
              <p>{resolved && scenario !== "complete" ? copy.recovery[scenario] : copy.notes[report]}</p>
            </div>
            <div className={comparison.observation}>
              <h5>{copy.fileStatus}</h5>
              <dl className={shared.results}>
                {files.map(({ name, supplier }) => {
                  const absent = missing && supplier === "Boreal";
                  return <div key={name} data-state={absent ? "attention" : "ok"}><dt>{name}</dt><dd>{absent ? copy.absent : copy.read}</dd></div>;
                })}
              </dl>
              {renamed && <p><strong>{resolved ? copy.match : copy.review}</strong> · <code>{unknownCode}{resolved && " → SSD-1TB"}</code></p>}
            </div>
            {scenario !== "complete" && !resolved && (
              <button className={shared.primary} type="button" onClick={() => {
                setResolved(true);
                reportHeading.current?.focus();
              }}>{copy.actions[scenario]}</button>
            )}
            <div className={comparison.observation}>
              <h5>{copy.prices}</h5>
              <div className={comparison.outcomes}>
                {products.map((sku) => {
                  const itemOffers = offers.filter((offer) => offer.sku === sku);
                  const best = itemOffers.reduce((lowest, offer) => offer.price < lowest.price ? offer : lowest);
                  return (
                    <div key={sku} role="group" aria-label={sku}>
                      <h4>{sku}</h4>
                      <dl>
                        {itemOffers.map(({ supplier, price, previous }) => {
                          const delta = price - previous;
                          return (
                            <div key={supplier}>
                              <dt>{supplier}</dt>
                              <dd>{rsd(previous)} → {rsd(price)} · {delta === 0 ? copy.samePrice : `${delta > 0 ? "+" : "−"}${rsd(Math.abs(delta))}`}</dd>
                            </div>
                          );
                        })}
                      </dl>
                      <p>{copy.available} · <strong>{best.supplier} · {rsd(best.price)}</strong></p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <p>{copy.footer}</p>
        </div>
      </dialog>
    </div>
  );
}
