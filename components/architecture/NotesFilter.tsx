"use client";

// R-084: an example of the blog. Six made-up project notes with the same
// properties, filtered like a table. Nothing is requested.
import { useId, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";

const statuses = ["active", "paused", "done"] as const;
const technologies = ["PostgreSQL", "Python", "React"] as const;
type Status = typeof statuses[number];
type Technology = typeof technologies[number];
type Note = { name: Record<Language, string>; status: Status; open: boolean; technologies: Technology[] };

const notes: Note[] = [
  { name: { sr: "Portal za servis računara", en: "Repair shop portal" }, status: "active", open: false, technologies: ["React", "PostgreSQL"] },
  { name: { sr: "Uvoz faktura", en: "Invoice import" }, status: "active", open: false, technologies: ["Python", "PostgreSQL"] },
  { name: { sr: "Nalozi na terenu", en: "Field work orders" }, status: "paused", open: true, technologies: ["React"] },
  { name: { sr: "Sajt pekare", en: "Bakery website" }, status: "done", open: true, technologies: ["React"] },
  { name: { sr: "Izveštaji prodaje", en: "Sales reports" }, status: "done", open: false, technologies: ["Python", "PostgreSQL"] },
  { name: { sr: "Zakazivanje termina", en: "Appointment booking" }, status: "paused", open: true, technologies: ["Python"] },
];

const content = {
  sr: {
    title: "Šest beleški kao jedna tabela",
    intro: "Svaka beleška ima ista svojstva. Izaberi status ili tehnologiju i ostaju samo beleške koje odgovaraju.",
    status: "Status",
    technology: "Tehnologija",
    all: "Sve",
    statuses: { active: "Aktivan", paused: "Pauziran", done: "Završen" },
    visibility: ["privatan repozitorijum", "javan repozitorijum"],
    shown: (count: number) => `Prikazano ${count} od ${notes.length}`,
    none: "Nijedna beleška nema oba svojstva.",
    note: "Beleške su izmišljene. Tabela je pogled na svojstva sa vrha svakog fajla, bez posebne baze.",
  },
  en: {
    title: "Six notes as one table",
    intro: "Every note has the same properties. Pick a status or a technology and only the matching notes remain.",
    status: "Status",
    technology: "Technology",
    all: "All",
    statuses: { active: "Active", paused: "Paused", done: "Done" },
    visibility: ["private repository", "public repository"],
    shown: (count: number) => `Showing ${count} of ${notes.length}`,
    none: "No note has both properties.",
    note: "The notes are made up. The table is a view of the properties at the top of each file, with no separate database.",
  },
};

export default function NotesFilter({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const [status, setStatus] = useState<Status | null>(null);
  const [technology, setTechnology] = useState<Technology | null>(null);
  const matching = notes.filter((note) => (!status || note.status === status) && (!technology || note.technologies.includes(technology)));

  return (
    <div id="notes-filter" className={shared.example} role="region" aria-labelledby={`${id}-title`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-title`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={shared.diagram}>
        <h4 id={`${id}-status`}>{copy.status}</h4>
        <div className={shared.simStages} role="group" aria-labelledby={`${id}-status`}>
          <button type="button" aria-pressed={status === null} onClick={() => setStatus(null)}>{copy.all}</button>
          {statuses.map((option) => (
            <button key={option} type="button" aria-pressed={status === option} onClick={() => setStatus(option)}>{copy.statuses[option]}</button>
          ))}
        </div>
        <h4 id={`${id}-technology`}>{copy.technology}</h4>
        <div className={shared.simStages} role="group" aria-labelledby={`${id}-technology`}>
          <button type="button" aria-pressed={technology === null} onClick={() => setTechnology(null)}>{copy.all}</button>
          {technologies.map((option) => (
            <button key={option} type="button" aria-pressed={technology === option} onClick={() => setTechnology(option)}>{option}</button>
          ))}
        </div>
        <div aria-live="polite">
          <p><strong>{copy.shown(matching.length)}</strong></p>
          {matching.length === 0 ? <p>{copy.none}</p> : (
            <dl className={shared.results}>
              {matching.map((note) => (
                <div key={note.name.en}>
                  <dt>{note.name[language]}</dt>
                  <dd>{copy.statuses[note.status]} · {copy.visibility[Number(note.open)]} · {note.technologies.join(", ")}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <p>{copy.note}</p>
      </div>
    </div>
  );
}
