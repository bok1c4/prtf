"use client";

import { useId, useRef, useState } from "react";
import type { Language } from "@/data/locale";
import shared from "./ArchitectureExample.module.css";
import comparison from "./ArchitectureComparison.module.css";

const plans = ["initial", "now", "later"] as const;
type Plan = typeof plans[number];

const initial = { cost: 2000, weeks: 2 };
const deposit = { costs: [250, 200, 150], weeks: 1 };
const addedCost = deposit.costs.reduce((total, cost) => total + cost, 0);

const content = {
  sr: {
    title: "Zakazivanje treninga · od prvog obima do avansa",
    goal: "Trener danas dogovara termine kroz poruke. Prva verzija omogućava klijentu da rezerviše slobodan termin sa telefona.",
    scope: "Šta ulazi u prvu verziju",
    items: [
      "Stranica sa vrstama treninga i cenama.",
      "Slobodni termini iz postojećeg kalendara i rezervacija za jednog trenera.",
      "Potvrda mejlom i link za otkazivanje.",
      "Probno zakazivanje, uključujući dva pokušaja rezervacije istog termina.",
    ],
    open: "Simuliraj promenu obima",
    close: "Zatvori",
    change: "Zahtev klijenta",
    quote: "Da li klijent može da uplati avans dok rezerviše termin?",
    options: "Plan isporuke",
    stages: { initial: "Prvobitni plan", now: "Avans u prvoj verziji", later: "Avans posle objave" },
    baseline: "Dogovorena prva verzija",
    estimate: "Prva objava po izabranom planu",
    price: "Cena izrade",
    delivery: "Rok isporuke",
    delta: "Promena u odnosu na prvi dogovor",
    weeks: (count: number) => `${count} ${count === 1 ? "nedelja" : "nedelje"}`,
    unchanged: "Ista cena i isti rok",
    status: {
      initial: "Klijent rezerviše slobodan termin i dobija potvrdu mejlom. Naplata se i dalje dogovara van sajta.",
      now: "Termin se privremeno čuva dok kupac plaća. Rezervacija je potvrđena kad stigne potvrda uplate. Ako rok za uplatu istekne, termin se oslobađa.",
      later: "Zakazivanje ide u prvu objavu po dogovorenoj ceni i roku. Avans se procenjuje i zakazuje kao druga isporuka.",
    },
    extra: "Odakle dolazi dodatak",
    tasks: [
      "Povezivanje stranice za uplatu kod provajdera i potvrde plaćanja",
      "Privremena rezervacija, istek i oslobađanje termina",
      "Provere neuspele uplate, zakašnjele i ponovljene potvrde",
    ],
    steps: "Provere prolaze kroz ceo tok pre objave, pa u ovom planu rad dodaje nedelju dana.",
    conditions: "Ilustrativna procena za jedan kalendar i postojeći nalog kod provajdera naplate. Rok teče od potvrde obima i pristupa. U proceni su izrada i provere. Hosting, provizije i održavanje se računaju posebno.",
  },
  en: {
    title: "Training bookings · from first release to deposits",
    goal: "A trainer currently arranges sessions by message. The first release lets a client book an available slot from their phone.",
    scope: "What ships in the first release",
    items: [
      "A page with training options and prices.",
      "Availability from the existing calendar and bookings for one trainer.",
      "Email confirmation and a cancellation link.",
      "Booking tests, including two attempts to reserve the same slot.",
    ],
    open: "Simulate a scope change",
    close: "Close",
    change: "Client request",
    quote: "Can clients pay a deposit while booking a session?",
    options: "Release plan",
    stages: { initial: "Original plan", now: "Deposit in the first release", later: "Deposit after launch" },
    baseline: "Agreed first release",
    estimate: "First release under the selected plan",
    price: "Build cost",
    delivery: "Delivery time",
    delta: "Change from the original plan",
    weeks: (count: number) => `${count} ${count === 1 ? "week" : "weeks"}`,
    unchanged: "Same cost and delivery time",
    status: {
      initial: "The client books an available slot and receives an email confirmation. Payment is arranged outside the site.",
      now: "The slot is held while the client pays. A payment confirmation finalizes the booking. If the payment window expires, the slot is released.",
      later: "Bookings go live at the agreed cost and delivery time. Deposits are estimated and scheduled as a second release.",
    },
    extra: "What the extra work covers",
    tasks: [
      "Connect the provider’s payment page and confirmation",
      "Hold the slot, expire the hold and release the slot",
      "Test failed payments and late or repeated confirmations",
    ],
    steps: "The full booking and payment flow needs to pass these checks before launch, adding one week in this plan.",
    conditions: "Illustrative estimate for one calendar and an existing payment provider account. The timeline starts once scope and access are confirmed. The estimate covers development and testing. Hosting, fees and maintenance are separate.",
  },
};

export default function BudgetComparison({ language }: { language: Language }) {
  const copy = content[language];
  const id = useId();
  const drawer = useRef<HTMLDialogElement>(null);
  const [plan, setPlan] = useState<Plan>("initial");
  const includeDeposit = plan === "now";
  const price = initial.cost + (includeDeposit ? addedCost : 0);
  const delivery = initial.weeks + (includeDeposit ? deposit.weeks : 0);
  const amount = new Intl.NumberFormat(language === "sr" ? "sr-Latn-RS" : "en-US");
  const eur = (cost: number) => `${amount.format(cost)} EUR`;

  return (
    <div id="budget-comparison" className={shared.example} role="region" aria-labelledby={`${id}-comparison`}>
      <header className={shared.caseHead}>
        <h3 id={`${id}-comparison`}>{copy.title}</h3>
        <p>{copy.goal}</p>
      </header>
      <div className={shared.more}>
        <h4>{copy.scope}</h4>
        <ol className={shared.viewFlow}>{copy.items.map((item) => <li key={item}>{item}</li>)}</ol>
        <button className={shared.primary} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>{copy.open}</button>
      </div>
      <dialog ref={drawer} className={`${shared.drawer} ${comparison.comparisonDrawer}`} aria-labelledby={`${id}-title`}>
        <header><h4 id={`${id}-title`}>{copy.title}</h4><form method="dialog"><button type="submit">{copy.close}</button></form></header>
        <div className={shared.drawerBody}>
          <div className={comparison.common}><h5>{copy.change}</h5><p>“{copy.quote}”</p></div>
          <div className={shared.simStages} role="group" aria-label={copy.options}>
            {plans.map((option) => (
              <button key={option} type="button" aria-pressed={option === plan} onClick={() => setPlan(option)}>{copy.stages[option]}</button>
            ))}
          </div>
          <div className={comparison.outcomes}>
            <div role="group" aria-label={copy.baseline}>
              <h5>{copy.baseline}</h5>
              <dl>
                <div><dt>{copy.price}</dt><dd>{eur(initial.cost)}</dd></div>
                <div><dt>{copy.delivery}</dt><dd>{copy.weeks(initial.weeks)}</dd></div>
              </dl>
              <p>{copy.status.initial}</p>
            </div>
            <div role="group" aria-label={copy.estimate} aria-live="polite">
              <h5>{copy.estimate}</h5>
              <dl>
                <div><dt>{copy.price}</dt><dd data-state={includeDeposit ? "attention" : undefined}>{eur(price)}</dd></div>
                <div><dt>{copy.delivery}</dt><dd data-state={includeDeposit ? "attention" : undefined}>{copy.weeks(delivery)}</dd></div>
              </dl>
              <p><strong>{copy.delta}</strong> · {includeDeposit ? `+${eur(addedCost)} · +${copy.weeks(deposit.weeks)}` : copy.unchanged}</p>
              {plan !== "initial" && <p>{copy.status[plan]}</p>}
            </div>
          </div>
          {includeDeposit && (
            <div className={comparison.observation}>
              <h5>{copy.extra}</h5>
              <dl className={shared.results}>
                {copy.tasks.map((task, index) => <div key={task}><dt>{task}</dt><dd>{eur(deposit.costs[index])}</dd></div>)}
              </dl>
              <p>{copy.steps}</p>
            </div>
          )}
          <p className={comparison.observation}>{copy.conditions}</p>
        </div>
      </dialog>
    </div>
  );
}
