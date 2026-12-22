"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";
import styles from "./PrivacyRoute.module.css";

const stages = ["connected", "blocked", "fallback"] as const;
const hops = ["vm", "gateway", "isp", "vpn", "guard", "middle", "exit", "site"] as const;
type Stage = typeof stages[number];
type Hop = typeof hops[number];

const content = {
  sr: {
    title: "Od virtuelne mašine do sajta preko VPN-a i Tora",
    intro: "Radna VM šalje zahtev lokalnom gateway-u. Prva spoljašnja veza ide do VPN servera. Tor klijent na gateway-u zatim kroz VPN tunel uspostavlja vezu sa Tor mrežom.",
    overview: ["Privatna VM", "Lokalni gateway", "Prvo VPN", "Zatim Tor", "HTTPS sajt"],
    open: "Otvori simulaciju saobraćaja",
    close: "Zatvori",
    stagesLabel: "Stanje VPN veze",
    stages: { connected: "VPN radi", blocked: "VPN padne · uz kill switch", fallback: "VPN padne · bez kill switcha" },
    route: "Putanja zahteva",
    visibility: "Šta vidi ovaj učesnik?",
    names: { vm: "Privatna VM", gateway: "Gateway", isp: "Internet provajder", vpn: "VPN server", guard: "Tor ulaz", middle: "Tor srednji relej", exit: "Tor izlaz", site: "HTTPS sajt" },
    observed: {
      vm: "Pregledač u VM zna koji sajt otvara i šta šalje. VM koristi privatnu adresu.",
      gateway: "Gateway je lokalna VM sa Tor klijentom i firewall pravilima. Prima zahtev sa privatne adrese radne VM, a firewall ograničava dozvoljene izlazne veze.",
      isp: "Vidi javnu IP adresu priključka, adresu VPN servera, vreme i količinu saobraćaja. Odredišni sajt je unutar tunela.",
      vpn: "Vidi javnu IP adresu priključka, IP adresu Tor ulaznog releja i metapodatke veze. Sadržaj zahteva i krajnji sajt ostaju iza Tor slojeva.",
      guard: "Tor ulaz vidi izvornu IP adresu VPN servera i sledeći Tor relej.",
      middle: "Vidi prethodni i sledeći Tor relej.",
      exit: "Vidi odredište i podatke o vezi. HTTPS štiti sadržaj zahteva, poput teksta poruke ili podataka iz forme.",
      site: "Vidi IP adresu Tor izlaza i sadržaj koji mu korisnik pošalje. Prijava ili sadržaj koji korisnik unese i dalje mogu da otkriju njegov identitet.",
    },
    blocked: {
      gateway: "Gateway i dalje može da primi lokalni zahtev iz VM. Pravilo koje zahteva aktivan VPN blokira izlaz dok se tunel ne vrati.",
      isp: "Može da vidi pokušaje obnove VPN veze. Novi zahtev iz VM ostaje blokiran pre izlaska na internet.",
      downstream: "U ovom pokušaju do ove tačke ne stiže novi zahtev iz VM.",
    },
    fallback: {
      isp: "Vidi javnu IP adresu priključka i direktnu vezu do Tor ulaznog releja, uz vreme i količinu saobraćaja.",
      guard: "Tor ulaz sada vidi javnu IP adresu priključka, jer veza do njega više ne prolazi kroz VPN.",
    },
    outcome: {
      connected: "Sajt je dostupan. Internet provajder vidi vezu do VPN-a, a sajt vidi Tor izlaz.",
      blocked: "Zahtev je blokiran pre izlaska na internet. Sajt se ne učitava dok tunel ponovo ne radi.",
      fallback: "Ako gateway ima direktnu mrežnu rutu, Tor može ponovo da se poveže bez VPN-a. Sajt i dalje vidi Tor izlaz, dok se vidljivost na ulazu menja.",
    },
    down: "Tunel prekinut",
    idle: "Van putanje",
    assumptions: "U ovoj simulaciji VM ima samo gateway kao izlaz, gateway i dalje zahteva Tor, a odredište je javni HTTPS sajt. Bez blokade prikazujemo slučaj u kojem postoji direktna ruta do Tor mreže.",
    reverseTitle: "Šta se menja ako prvo ide Tor, pa VPN?",
    reverseRisk: "VPN tada postaje poslednja tačka pre sajta i može da vidi odredišta i vreme veza. Jedan VPN nalog ili dugotrajan tunel može da poveže aktivnosti iz više sesija. Sajt vidi IP adresu VPN-a, a podešavanje može da oslabi razdvajanje saobraćaja koje pruža Tor Browser.",
  },
  en: {
    title: "From a virtual machine to a site through VPN and Tor",
    intro: "The work VM sends its request to a local gateway. The VPN tunnel is established first, then the Tor client on the gateway connects to the Tor network through that tunnel.",
    overview: ["Private VM", "Local gateway", "VPN first", "Tor second", "HTTPS site"],
    open: "Open traffic simulation",
    close: "Close",
    stagesLabel: "VPN connection state",
    stages: { connected: "VPN connected", blocked: "VPN drops · kill switch on", fallback: "VPN drops · kill switch off" },
    route: "Request path",
    visibility: "What can this party see?",
    names: { vm: "Private VM", gateway: "Gateway", isp: "Internet provider", vpn: "VPN server", guard: "Tor entry", middle: "Tor middle relay", exit: "Tor exit", site: "HTTPS site" },
    observed: {
      vm: "The browser in the VM knows what site it is opening and what it sends. The VM uses a private address.",
      gateway: "The gateway is a local VM with a Tor client and firewall rules. It receives the request from the work VM’s private address, and its firewall limits allowed outbound connections.",
      isp: "It sees the connection’s public IP, the VPN server IP, and traffic timing and volume. The final site is inside the tunnel.",
      vpn: "It sees the connection’s public IP, the Tor entry relay’s IP, and traffic metadata. Tor’s layers protect the request contents and final destination from the VPN server.",
      guard: "The Tor entry relay sees the VPN server’s source IP and the next Tor relay.",
      middle: "It sees the previous and next Tor relays.",
      exit: "It sees the destination and connection metadata. HTTPS protects request contents, such as message text or form data.",
      site: "It sees the Tor exit relay’s IP and the data the user sends to the site. Signing in or sharing identifying details can still reveal who the user is.",
    },
    blocked: {
      gateway: "The gateway can still receive the local request from the VM. The rule requiring an active VPN blocks outbound access until the tunnel reconnects.",
      isp: "It can see attempts to reconnect to the VPN. The new request from the VM is blocked before it reaches the internet.",
      downstream: "No new request from the VM reaches this point in this run.",
    },
    fallback: {
      isp: "It sees the connection’s public IP and the direct connection to a Tor entry relay, along with traffic timing and volume.",
      guard: "The Tor entry relay now sees the connection’s public IP because it is reached without the VPN.",
    },
    outcome: {
      connected: "The site is reachable. The internet provider sees a connection to the VPN, and the site sees the Tor exit relay.",
      blocked: "The request is blocked before it reaches the internet. The site stays unavailable until the tunnel reconnects.",
      fallback: "If the gateway has a direct network route, Tor can reconnect without the VPN. The site still sees a Tor exit relay, while visibility on the entry side changes.",
    },
    down: "Tunnel down",
    idle: "Off path",
    assumptions: "In this simulation the VM can only go through its gateway, the gateway still requires Tor, and the destination is a public HTTPS site. With blocking off, we show the case where a direct route to the Tor network is available.",
    reverseTitle: "What changes if Tor comes before the VPN?",
    reverseRisk: "The VPN becomes the last hop before the website and can see destinations and connection timing. A single VPN account or persistent tunnel may link activity across sessions. The site sees the VPN’s IP, and this setup can weaken the traffic isolation provided by Tor Browser.",
  },
};

function observation(copy: typeof content[Language], stage: Stage, hop: Hop) {
  if (stage === "blocked" && hop !== "vm") {
    if (hop === "gateway" || hop === "isp") return copy.blocked[hop];
    return copy.blocked.downstream;
  }
  if (stage === "fallback" && (hop === "isp" || hop === "guard")) return copy.fallback[hop];
  return copy.observed[hop];
}

export default function PrivacyRoute({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("connected");
  const [hop, setHop] = useState<Hop>("isp");

  function selectStage(next: Stage) {
    setStage(next);
    setHop(next === "blocked" ? "gateway" : "isp");
  }

  return (
    <div id="privacy-route" className={shared.example} role="region" aria-labelledby={`${id}-privacy`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-privacy`}>{copy.title}</h3>
        <p>{copy.intro}</p>
      </header>
      <div className={shared.diagram}>
        <ol className={styles.overview} aria-label={copy.route}>
          {copy.overview.map((node, index) => (
            <li key={node}>
              <span>{node}</span>
              {index < copy.overview.length - 1 && <span className={styles.arrow} aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      </div>
      <div className={comparison.actions}>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={shared.simStages} role="group" aria-label={copy.stagesLabel}>
            {stages.map((option) => (
              <button key={option} type="button" aria-pressed={stage === option} onClick={() => selectStage(option)}>{copy.stages[option]}</button>
            ))}
          </div>
          <div className={comparison.common} role="status"><p>{copy.outcome[stage]}</p></div>
          <div className={styles.diagram}>
            <h5>{copy.route}</h5>
            <ol className={styles.hops} aria-label={copy.route}>
              {hops.filter((node) => node !== "vpn" || stage !== "fallback").map((node) => {
                const marker = stage === "blocked" && node !== "vm" && node !== "gateway"
                  ? node === "vpn" ? copy.down : copy.idle
                  : undefined;
                return (
                  <li key={node}>
                    <button type="button" aria-pressed={hop === node} data-idle={marker ? "" : undefined} onClick={() => setHop(node)}>
                      {copy.names[node]}{marker && <small>{marker}</small>}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className={comparison.common} aria-live="polite">
            <h5>{copy.visibility} · {copy.names[hop]}</h5>
            <p>{observation(copy, stage, hop)}</p>
          </div>
          <p className={comparison.observation}>{copy.assumptions}</p>
          <div className={comparison.common}><h5>{copy.reverseTitle}</h5><p>{copy.reverseRisk}</p></div>
        </div>
      </dialog>
    </div>
  );
}
