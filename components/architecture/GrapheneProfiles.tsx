"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const stages = ["profiles", "permissions", "lost", "recovery"] as const;
const permissions = ["contact", "file"] as const;
const lossStates = ["signedOut", "unlocked"] as const;
type Stage = typeof stages[number];
type Permission = typeof permissions[number];
type LossState = typeof lossStates[number];

const content = {
  sr: {
    title: "GrapheneOS · privatni i poslovni profil na jednom telefonu",
    intro: "Serviser koristi isti telefon za privatne poruke i posete klijentima. Poslovne aplikacije instaliramo u zaseban, sekundarni korisnički profil.",
    labels: ["Privatni profil", "Poslovni profil"],
    examples: ["Lični nalozi, porodični kontakti i fotografije.", "Poslovni nalog, kontakti klijenata i aplikacija za terenske naloge."],
    open: "Otvori simulaciju GrapheneOS profila",
    close: "Zatvori",
    phaseGroup: "Faza simulacije",
    stages: { profiles: "Profili", permissions: "Dozvole aplikacije", lost: "Izgubljen telefon", recovery: "Opoziv i oporavak" },
    next: { profiles: "Proveri dozvole aplikacije", permissions: "Simuliraj gubitak telefona", lost: "Simuliraj opoziv i oporavak", recovery: "Vrati se na profile" },
    isolation: "Svaki profil ima zasebne instance aplikacija, podatke i ključeve za šifrovanje. Poslovnu sesiju završavamo kad nam više ne treba, pa aplikacije u tom profilu prestaju da rade.",
    permissionsTitle: "Šta vidi aplikacija za terenske naloge?",
    scopes: "Contact Scopes i Storage Scopes su uključeni za poslovnu aplikaciju. Dodaj samo podatke koji joj trebaju za jedan nalog.",
    toggle: { contact: "Dozvoli broj klijenta", file: "Dozvoli jedan PDF" },
    permissionLabels: { contact: "Poslovni kontakti", file: "Poslovni fajlovi" },
    allowed: { contact: "Ime i odabrani broj jednog klijenta (samo čitanje).", file: "Jedan odabrani PDF iz poslovnog profila, uz fajlove koje je aplikacija sama napravila." },
    limited: { contact: "Nijedan kontakt.", file: "Samo fajlovi koje je aplikacija sama napravila, bez dodatnih fajlova iz drugih aplikacija." },
    privateData: "Privatni kontakti i fotografije",
    isolated: "Nedostupni poslovnoj aplikaciji bez obzira na ove dozvole.",
    localData: "Podaci na uređaju",
    account: "Pristup poslovnom nalogu",
    lossGroup: "Stanje telefona u trenutku gubitka",
    loss: { signedOut: "Poslovna sesija završena", unlocked: "Poslovni profil je otključan" },
    exposure: {
      signedOut: "Završetak sesije uklonio je ključeve poslovnog profila iz memorije. Poslovne aplikacije su zaustavljene, a za pristup podacima profila potrebno je ponovno otključavanje.",
      unlocked: "Ko ima telefon može da vidi sadržaj otvorenih poslovnih aplikacija i preuzete fajlove dostupne u aktivnom profilu.",
    },
    pending: "Poslovne sesije na serveru još su aktivne. Tim prijavljuje gubitak i sa drugog uređaja pokreće opoziv.",
    revoked: "Server odbija opozvanu sesiju izgubljenog uređaja",
    localRemains: "Opoziv prekida pristup servisu u ovom primeru. Kopije koje su već preuzete ostaju na izgubljenom telefonu.",
    restoreTitle: "Na zamenskom telefonu",
    restore: [
      ["Radni nalozi", "Ponovo dolaze sa servera nakon prijave i potvrde identiteta."],
      ["Privatne fotografije", "Vraćaju se iz postojeće šifrovane rezervne kopije."],
      ["Lokalna beleška", "Ostaje na izgubljenom telefonu jer je bila sačuvana samo tamo."],
    ],
  },
  en: {
    title: "GrapheneOS · personal and work profiles on one phone",
    intro: "A technician uses one phone for personal messages and client visits. We install work apps in a separate secondary user profile.",
    labels: ["Personal profile", "Work profile"],
    examples: ["Personal accounts, family contacts and photos.", "Work account, client contacts and the field service app."],
    open: "Open GrapheneOS profile simulation",
    close: "Close",
    phaseGroup: "Simulation stage",
    stages: { profiles: "Profiles", permissions: "App permissions", lost: "Lost phone", recovery: "Revocation and recovery" },
    next: { profiles: "Check app permissions", permissions: "Simulate losing the phone", lost: "Simulate revocation and recovery", recovery: "Return to profiles" },
    isolation: "Each profile has separate app instances, data and encryption keys. Ending the work session stops the apps in that profile until it is unlocked again.",
    permissionsTitle: "What can the field service app see?",
    scopes: "The work app uses Contact Scopes and Storage Scopes. Grant just the data it needs for one job.",
    toggle: { contact: "Allow one client number", file: "Allow one PDF" },
    permissionLabels: { contact: "Work contacts", file: "Work files" },
    allowed: { contact: "One client’s name and selected phone number (read-only).", file: "One selected PDF from the work profile, plus files the app created." },
    limited: { contact: "No contacts.", file: "Only files the app created, with no additional files from other apps." },
    privateData: "Personal contacts and photos",
    isolated: "Outside the work app’s reach regardless of these settings.",
    localData: "Data on the device",
    account: "Work account access",
    lossGroup: "Phone state when it was lost",
    loss: { signedOut: "Work session ended", unlocked: "Work profile unlocked" },
    exposure: {
      signedOut: "Ending the session removed the work profile’s keys from memory. Its apps have stopped, and its data requires unlocking the profile again.",
      unlocked: "Someone holding the phone can see the contents of open work apps and downloaded files available in the active profile.",
    },
    pending: "Work sessions on the server are still active. The team reports the loss and starts revocation from another device.",
    revoked: "The server rejects the lost device’s revoked session",
    localRemains: "Revoking the session cuts off access to this service. Copies already downloaded remain on the lost phone.",
    restoreTitle: "On the replacement phone",
    restore: [
      ["Work orders", "Resync from the server after sign-in and identity verification."],
      ["Personal photos", "Restore from an existing encrypted backup."],
      ["Local note", "Stays on the lost phone because it was stored only there."],
    ],
  },
};

export default function GrapheneProfiles({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("profiles");
  const [access, setAccess] = useState<Record<Permission, boolean>>({ contact: false, file: false });
  const [loss, setLoss] = useState<LossState>("signedOut");

  return (
    <div id="grapheneos-profiles" className={shared.example} role="region" aria-labelledby={`${id}-profiles`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-profiles`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={comparison.setup}>
        {copy.labels.map((label, index) => <div key={label}><h4>{label}</h4><p>{copy.examples[index]}</p></div>)}
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.phaseGroup}>
            {stages.map((option) => (
              <button key={option} type="button" aria-pressed={option === stage} onClick={() => setStage(option)}>{copy.stages[option]}</button>
            ))}
          </div>
          <button className={shared.primary} type="button" onClick={() => setStage(stages[(stages.indexOf(stage) + 1) % stages.length])}>{copy.next[stage]}</button>
          <div className={comparison.observation}>
            {stage === "profiles" && (
              <>
                <div className={comparison.outcomes}>
                  {copy.labels.map((label, index) => <div key={label}><h5>{label}</h5><p>{copy.examples[index]}</p></div>)}
                </div>
                <p>{copy.isolation}</p>
              </>
            )}
            {stage === "permissions" && (
              <>
                <h5>{copy.permissionsTitle}</h5>
                <p>{copy.scopes}</p>
                <div className={shared.simStages}>
                  {permissions.map((permission) => (
                    <button key={permission} type="button" aria-pressed={access[permission]} onClick={() => setAccess((previous) => ({ ...previous, [permission]: !previous[permission] }))}>
                      {copy.toggle[permission]}
                    </button>
                  ))}
                </div>
                <dl className={shared.results} aria-live="polite">
                  {permissions.map((permission) => (
                    <div key={permission} data-state={access[permission] ? "ok" : undefined}>
                      <dt>{copy.permissionLabels[permission]}</dt>
                      <dd>{(access[permission] ? copy.allowed : copy.limited)[permission]}</dd>
                    </div>
                  ))}
                  <div><dt>{copy.privateData}</dt><dd>{copy.isolated}</dd></div>
                </dl>
              </>
            )}
            {stage === "lost" && (
              <>
                <h5>{copy.lossGroup}</h5>
                <div className={shared.simStages} role="group" aria-label={copy.lossGroup}>
                  {lossStates.map((option) => (
                    <button key={option} type="button" aria-pressed={loss === option} onClick={() => setLoss(option)}>{copy.loss[option]}</button>
                  ))}
                </div>
                <div className={comparison.outcomes}>
                  <div role="status"><h5>{copy.localData}</h5><p>{copy.exposure[loss]}</p></div>
                  <div><h5>{copy.account}</h5><p>{copy.pending}</p></div>
                </div>
              </>
            )}
            {stage === "recovery" && (
              <>
                <div className={comparison.common}><h5>{copy.revoked}</h5><p>{copy.localRemains}</p></div>
                <div className={comparison.observation}>
                  <h5>{copy.restoreTitle}</h5>
                  <dl className={shared.results}>
                    {copy.restore.map(([label, outcome]) => <div key={label}><dt>{label}</dt><dd>{outcome}</dd></div>)}
                  </dl>
                </div>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
