"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const stages = ["sent", "newPhone", "restored"] as const;
type Stage = typeof stages[number];
const protocols = ["SimpleX", "XMPP + OMEMO"] as const;

const content = {
  sr: {
    title: "Ista poruka u SimpleX-u i XMPP-u sa OMEMO",
    intro: "Ana šalje poruku Marku. Pratimo jedan razgovor između dve osobe, pa Marko menja telefon.",
    message: "Sastanak je pomeren na četvrtak u 10.",
    context: ["Prikazano je privatno rutiranje kroz dva SMP releja.", "Ana i Marko koriste različite XMPP servere i kompatibilne OMEMO klijente."],
    open: "Uporedi privatne poruke",
    close: "Zatvori",
    group: "Faza razgovora",
    stages: { sent: "Slanje poruke", newPhone: "Novi telefon", restored: "Posle podešavanja" },
    next: { sent: "Simuliraj promenu telefona", newPhone: "Nastavi razgovor na novom telefonu", restored: "Vrati se na slanje poruke" },
    route: "Put kroz mrežu",
    routes: [
      "Anin telefon → prosledni SMP relej → Markov red poruka na odredišnom SMP releju → Markov telefon",
      "Anin telefon → Anin XMPP server → Markov XMPP server → Markov uređaj kome je OMEMO poruka namenjena",
    ],
    visibility: "Šta server vidi",
    server: [
      "Prosledni relej vidi vezu od Ane i odredišni relej. Odredišni relej vidi red poruka, ali kod ovog rutiranja ne vidi Aninu izvornu IP adresu. Releji mogu da primete vreme saobraćaja. Sadržaj poruke je šifrovan, a za isporuku se koristi red umesto globalne adrese korisnika.",
      "Serveri vide adrese (JID) potrebne za rutiranje, ovde ana@example.org i marko@example.net, vreme prenosa i šifrovani sadržaj. Server koji direktno prima vezu od klijenta može da vidi i njegovu IP adresu.",
    ],
    deviceOutcome: "Šta se dešava sa razgovorom",
    history: "Prethodna poruka",
    later: "Naredne poruke",
    changes: {
      newPhone: [
        {
          status: "Profil još nije preseljen",
          history: "Sveža instalacija nema kopiju prethodne poruke. Red na releju ne služi za vraćanje istorije.",
          later: "Novi profil još nema Markove postojeće veze. One prelaze tek kad preseli svoju bazu.",
        },
        {
          status: "Isti nalog, novi OMEMO uređaj",
          history: "Arhiva može da vrati šifrovanu poruku, ali novi uređaj ne može da otvori poruku koja je bila šifrovana samo za stari uređaj.",
          later: "Klijent objavljuje ključeve novog uređaja. Ana mora da ga uključi u šifrovanje u skladu sa pravilima poverenja svog klijenta.",
        },
      ],
      restored: [
        {
          status: "Profil i razgovor preseljeni",
          history: "Prethodna poruka dostupna je iz prenete šifrovane baze, ako je bila sačuvana u njoj.",
          later: "Isti kontakti i veze rade na novom telefonu. Stara kopija baze se više ne koristi.",
        },
        {
          status: "Novi uređaj je potvrđen za naredne poruke",
          history: "U ovom primeru stara poruka ostaje nečitljiva na novom uređaju. Poseban prenos istorije zavisi od podrške klijenta i postojeće rezervne kopije.",
          later: "Ana šifruje naredne poruke i za Markov novi uređaj. Uklanjanje starog uređaja zaustavlja šifrovanje novih poruka za njegove ključeve kada klijenti osveže listu uređaja.",
        },
      ],
    },
    sourceDevice: "Primer pretpostavlja da je stari telefon još dostupan. Ako je izgubljen bez upotrebljive kopije SimpleX baze, Marko mora ponovo da uspostavi vezu sa Anom. Prijava na XMPP može da vrati nalog, dok pristup starim porukama zavisi od klijenta, ključeva i istorije.",
  },
  en: {
    title: "The same message in SimpleX and XMPP with OMEMO",
    intro: "Ana sends Marko a message. Follow a one-to-one conversation, then see what happens when Marko changes phones.",
    message: "The meeting has moved to Thursday at 10.",
    context: ["This example uses private routing through two SMP relays.", "Ana and Marko use different XMPP servers and compatible OMEMO clients."],
    open: "Compare private messaging",
    close: "Close",
    group: "Conversation stage",
    stages: { sent: "Send the message", newPhone: "New phone", restored: "After setup" },
    next: { sent: "Simulate changing phones", newPhone: "Continue the conversation on the new phone", restored: "Return to sending the message" },
    route: "Network path",
    routes: [
      "Ana’s phone → forwarding SMP relay → Marko’s queue on the destination SMP relay → Marko’s phone",
      "Ana’s phone → Ana’s XMPP server → Marko’s XMPP server → Marko’s device addressed by OMEMO",
    ],
    visibility: "What the server can see",
    server: [
      "The forwarding relay sees Ana’s connection and the destination relay. The destination relay sees the queue, while this routing mode keeps Ana’s originating IP from it. Relays can observe traffic timing. The content is encrypted, and delivery uses a queue instead of a global user address.",
      "Servers see the addresses (JIDs) needed for routing, here ana@example.org and marko@example.net, as well as transfer timing and the encrypted payload. A server that receives a connection directly from a client can also see that client’s IP address.",
    ],
    deviceOutcome: "What happens to the conversation",
    history: "Previous message",
    later: "Future messages",
    changes: {
      newPhone: [
        {
          status: "Profile has yet to be migrated",
          history: "A fresh install does not have the previous message. The relay queue is not a backup of the chat history.",
          later: "The new profile does not have Marko’s existing connections. They come across when he migrates his database.",
        },
        {
          status: "Same account, new OMEMO device",
          history: "The archive may return the encrypted message, but the new device cannot open a message encrypted only for the old device.",
          later: "The client publishes the new device’s keys. Ana must include it in encryption according to her client’s trust policy.",
        },
      ],
      restored: [
        {
          status: "Profile and conversation migrated",
          history: "The previous message is available from the migrated encrypted database if it was saved there.",
          later: "Marko uses his existing contacts and connections on the new phone. The old database copy is retired.",
        },
        {
          status: "New device trusted for future messages",
          history: "In this example the previous message stays unreadable on the new device. Moving history separately depends on client support and an available backup.",
          later: "Ana now encrypts future messages for Marko’s new device. Once clients update their device lists after the old phone is removed, they stop encrypting new messages for its keys.",
        },
      ],
    },
    sourceDevice: "This example assumes the old phone is still available. If it is lost without a usable SimpleX database backup, Marko has to reconnect with Ana. Signing in to XMPP can restore access to the account, while access to past messages depends on the client, keys and history.",
  },
};

export default function MessagingComparison({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("sent");

  return (
    <div id="messaging-comparison" className={shared.example} role="region" aria-labelledby={`${id}-comparison`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-comparison`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={comparison.setup}>
        {protocols.map((protocol, index) => <div key={protocol}><h4>{protocol}</h4><p>{copy.context[index]}</p></div>)}
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <blockquote className={comparison.common}><p>“{copy.message}”</p></blockquote>
          <div className={shared.simStages} role="group" aria-label={copy.group}>
            {stages.map((option) => (
              <button key={option} type="button" aria-pressed={stage === option} onClick={() => setStage(option)}>{copy.stages[option]}</button>
            ))}
          </div>
          <button className={shared.primary} type="button" onClick={() => setStage(stages[(stages.indexOf(stage) + 1) % stages.length])}>{copy.next[stage]}</button>
          <div className={comparison.observation} aria-live="polite">
            <div className={comparison.outcomes}>
              {protocols.map((protocol, index) => (
                <div key={protocol} role="group" aria-label={protocol}>
                  <h4>{protocol}</h4>
                  {stage === "sent" ? (
                    <>
                      <h5>{copy.route}</h5>
                      <p>{copy.routes[index]}</p>
                      <h5>{copy.visibility}</h5>
                      <p>{copy.server[index]}</p>
                    </>
                  ) : (
                    <>
                      <p>{copy.deviceOutcome}</p>
                      <h5>{copy.changes[stage][index].status}</h5>
                      <p><strong>{copy.history}</strong> · {copy.changes[stage][index].history}</p>
                      <p><strong>{copy.later}</strong> · {copy.changes[stage][index].later}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
          {stage !== "sent" && <p>{copy.sourceDevice}</p>}
        </div>
      </dialog>
    </div>
  );
}
