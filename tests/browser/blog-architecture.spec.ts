import { expect, test } from "@playwright/test";

// Measured at rest: an entrance in progress moves the page under a measurement,
// and what it has not shown yet would be skipped by a check of colours.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const paths = {
  apps: "/blog/web-ili-mobilna-aplikacija",
  ai: "/blog/ai-u-svakodnevnom-radu",
  privacy: "/blog/digitalna-privatnost",
};

for (const language of ["sr", "en"] as const) {
  test(`the ${language} automation options link to an inventory preview that imports only approved rows`, async ({ page }) => {
    const sr = language === "sr";
    const blog = sr ? "/sr/blog" : "/blog";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      article: "Šta možemo da automatizujemo u svakodnevnom radu?", heading: "Automatizacije prema zadatku",
      wrapper: "Povezivanje starog programa za zalihe", open: "Otvori simulaciju integracije",
      prepare: "Pripremi pregled promena", approve: "Odobri izabrano i simuliraj uvoz",
      result: "Ishod u starom programu", updated: /Ažuriranih artikala · 1/,
      kept: "Stanje posle uvoza · 8 kom · Ostaje isto", pending: "Neuparena šifra ostaje na proveri.",
    } : {
      article: "What can we automate in daily work?", heading: "Automation options by task",
      wrapper: "Connecting older inventory software", open: "Open integration simulation",
      prepare: "Prepare the change preview", approve: "Approve selected rows and simulate import",
      result: "Result in the old program", updated: /Products updated · 1/,
      kept: "Stock after import · 8 units · Unchanged", pending: "The unmatched code stays in review.",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(blog);
    await expect(page.locator("#featured-automation")).toHaveCount(0);
    await page.getByRole("link", { name: new RegExp(copy.article.slice(0, -1)) }).click();
    await expect(page.getByRole("heading", { name: copy.heading })).toBeVisible();
    await expect(page.getByText(/Power Automate.*Microsoft 365/)).toBeVisible();
    await page.getByRole("link", { name: copy.wrapper }).click();
    await expect(page).toHaveURL((url) => url.hash === "#inventory-integration");
    const section = page.locator("#inventory-integration");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    await panel.getByRole("button", { name: copy.prepare }).click();
    await expect(panel.getByRole("checkbox", { name: /A-DDR32V2/ })).toBeDisabled();
    const approve = panel.getByRole("button", { name: copy.approve });
    await expect(approve).toBeDisabled();
    await panel.getByRole("checkbox", { name: /SSD-1TB/ }).check();
    await approve.click();
    await expect(panel.getByRole("heading", { name: copy.result })).toBeFocused();
    await expect(panel.getByRole("status")).toContainText(copy.updated);
    await expect(panel.getByText(copy.kept)).toBeVisible();
    await expect(panel.getByText(copy.pending)).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

test("both article languages export the four examples and their localized diagrams", async ({ page }) => {
  const articles = [
    ["", paths.apps, ["Booking a training session", "A portal for a computer repair shop"], "Booking data"],
    ["/sr", paths.apps, ["Rezervacija termina na sajtu trenera", "Portal za servis računara"], "Podaci o rezervaciji"],
    ["", paths.ai, ["Drafting customer support replies"], "From question to context"],
    ["/sr", paths.ai, ["AI nacrt odgovora za korisničku podršku"], "Od upita do konteksta"],
    ["", paths.privacy, ["Confidential messaging and private service access"], "Message path and metadata"],
    ["/sr", paths.privacy, ["Poverljiva komunikacija i pristup internim podacima"], "Put poruke i metapodaci"],
  ] as const;

  for (const [prefix, path, titles, diagram] of articles) {
    await page.goto(prefix + path);
    for (const title of titles) await expect(page.getByRole("region", { name: title })).toBeVisible();
    const example = page.getByRole("region", { name: titles[0] });
    await example.getByRole("button", { name: new RegExp(diagram, "i") }).click();
    await expect(example.getByRole("dialog", { name: diagram })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(example.getByRole("dialog")).toBeHidden();
  }
});

test("mobile simulation panels preserve the layout and compare two booking outcomes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/sr" + paths.apps);
  const example = page.getByRole("region", { name: "Rezervacija termina na sajtu trenera" });
  const measure = () => example.evaluate((element) => ({
    height: element.getBoundingClientRect().height,
    width: document.documentElement.scrollWidth,
  }));
  const before = await measure();
  const constrained = example.getByRole("button", { name: "Simuliraj sa ograničenjem u bazi" });
  await constrained.click();
  const dialog = example.getByRole("dialog");
  await expect(dialog.getByText("1 aktivna rezervacija za termin u 18:30.")).toBeVisible();
  expect(await measure()).toEqual(before);
  const bounds = await dialog.boundingBox();
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(801);
  await dialog.getByRole("button", { name: "Zatvori" }).click();
  await expect(constrained).toBeFocused();

  await example.getByRole("button", { name: "Prikaži običnu proveru" }).click();
  await expect(dialog.getByText(/2 aktivne rezervacije/)).toBeVisible();
  expect(await measure()).toEqual(before);
  await page.keyboard.press("Escape");

  await example.getByRole("button", { name: "Testiranje", exact: true }).click();
  const testHeight = await measure();
  await example.getByRole("button", { name: "Prikaži simulaciju provere" }).click();
  await expect(dialog.getByText("Samo jedan klijent dobija poslednje mesto.")).toBeVisible();
  expect(await measure()).toEqual(testHeight);
});

for (const language of ["sr", "en"] as const) {
  test(`all four ${language} payment panels handle late and repeated confirmations`, async ({ page }) => {
    const sr = language === "sr";
    await page.setViewportSize({ width: sr ? 360 : 1060, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/online-naplata`);
    for (const method of ["card", "ips", "link", "crypto"]) {
      const section = page.locator(`#architecture-payment-${method}`);
      const before = await section.evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        width: document.documentElement.scrollWidth,
      }));
      const action = section.getByRole("button", { name: sr ? "Simuliraj ishod" : "Simulate outcome", exact: true });
      await action.click();
      const drawer = section.getByRole("dialog", { name: sr ? "Potvrda kasni" : "Confirmation arrives late" });
      await expect(drawer).toBeVisible();
      const expired = method === "link" || method === "crypto";
      if (expired) await expect(drawer.getByText(sr ? "Ručna provera" : "Manual review", { exact: true })).toBeVisible();
      await expect(drawer.locator("dd").last()).toHaveText(new RegExp(`^${expired ? 0 : 1} ·`));
      expect(await section.evaluate((node) => ({
        height: node.getBoundingClientRect().height,
        width: document.documentElement.scrollWidth,
      }))).toEqual(before);
      await page.keyboard.press("Escape");
      await expect(action).toBeFocused();

      const repeated = sr ? "Ista potvrda stiže dvaput" : "The same confirmation arrives twice";
      await section.getByRole("button", { name: repeated, exact: true }).click();
      await action.click();
      const duplicateDrawer = section.getByRole("dialog", { name: repeated });
      await expect(duplicateDrawer.getByText(sr ? "Ista referenca je već obrađena." : "This reference has already been processed.")).toBeVisible();
      await expect(duplicateDrawer.locator("dd").last()).toHaveText(/^1 ·/);
      await page.keyboard.press("Escape");
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(sr ? 360 : 1060);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} testing article traces both failures and recovery in the panel`, async ({ page }) => {
    const sr = language === "sr";
    const labels = sr ? {
      database: "Baza uspori", external: "Spoljni servis padne", run: "Simuliraj ishod",
      slow: "Simuliraj usporenje baze", outage: "Simuliraj pad servisa", recovery: "Pokreni oporavak",
    } : {
      database: "Database slowdown", external: "External service outage", run: "Simulate outcome",
      slow: "Simulate database slowdown", outage: "Simulate service outage", recovery: "Start recovery",
    };
    await page.setViewportSize({ width: sr ? 360 : 1080, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/provera-pre-produkcije`);
    const section = page.locator("#architecture-reliability");
    const height = () => section.evaluate((element) => element.getBoundingClientRect().height);
    const run = section.getByRole("button", { name: labels.run, exact: true });

    const baseline = await height();
    await run.click();
    const databasePanel = section.getByRole("dialog", { name: labels.database });
    await databasePanel.getByText("62 ms", { exact: true }).waitFor();
    await databasePanel.getByRole("button", { name: labels.slow, exact: true }).click();
    await expect(databasePanel.locator("[data-hotspot]")).toContainText(/SQL.*780 ms/);
    await expect(databasePanel.getByText("430 ms", { exact: true })).toBeVisible();
    await databasePanel.getByRole("button", { name: labels.recovery, exact: true }).click();
    await expect(databasePanel.getByText("74 ms", { exact: true })).toBeVisible();
    await expect(databasePanel.locator("[data-hotspot]")).toHaveCount(0);
    expect(await height()).toBe(baseline);
    await page.keyboard.press("Escape");
    await expect(run).toBeFocused();

    await section.getByRole("button", { name: labels.external, exact: true }).click();
    const outageBaseline = await height();
    await run.click();
    const externalPanel = section.getByRole("dialog", { name: labels.external });
    await externalPanel.getByRole("button", { name: labels.outage, exact: true }).click();
    await expect(externalPanel.locator("[data-hotspot]")).toContainText("1500 ms");
    await expect(externalPanel.getByText(/24 (posla|jobs)/)).toBeVisible();
    await externalPanel.getByRole("button", { name: labels.recovery, exact: true }).click();
    await expect(externalPanel.getByText("125 ms", { exact: true })).toBeVisible();
    await expect(externalPanel.getByText(sr ? "Obaveštenje je poslato jednom." : "The notification is delivered once.")).toBeVisible();
    expect(await height()).toBe(outageBaseline);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(sr ? 360 : 1080);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} architecture comparison separates a shared database bottleneck from a worker crash`, async ({ page }) => {
    const sr = language === "sr";
    const copy = sr ? {
      database: "Baza uspori", worker: "Radnik padne", slow: "Simuliraj usporenje baze",
      crash: "Simuliraj pad radnika", recover: "Pokreni oporavak",
      monolith: "Modularni monolit", split: "API i zaseban mikroservis", off: "Nedostupan", on: "Dostupan",
    } : {
      database: "Database slowdown", worker: "Worker crash", slow: "Simulate database slowdown",
      crash: "Simulate worker crash", recover: "Start recovery",
      monolith: "Modular monolith", split: "API and a separate microservice", off: "Unavailable", on: "Available",
    };
    const width = sr ? 360 : 1100;
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/monolit-ili-mikroservisi#architecture-comparison`);
    const section = page.locator("#architecture-comparison");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);

    const database = section.getByRole("button", { name: copy.database, exact: true });
    await database.click();
    const panel = section.getByRole("dialog");
    const monolith = panel.getByRole("group", { name: copy.monolith, exact: true });
    const split = panel.getByRole("group", { name: copy.split, exact: true });
    await panel.getByRole("button", { name: copy.slow, exact: true }).click();
    await expect(monolith.getByText("820 ms", { exact: true })).toBeVisible();
    await expect(split.getByText("820 ms", { exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(database).toBeFocused();

    await section.getByRole("button", { name: copy.worker, exact: true }).click();
    await panel.getByRole("button", { name: copy.crash, exact: true }).click();
    await expect(monolith.getByText(copy.off, { exact: true })).toBeVisible();
    await expect(split.getByText(copy.on, { exact: true })).toBeVisible();
    await expect(split.getByText("60", { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.recover, exact: true }).click();
    await expect(monolith.getByText(copy.on, { exact: true })).toBeVisible();
    await expect(split.getByText("0", { exact: true })).toBeVisible();

    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} automation comparison holds a wrong AI reply and counts the correction time`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju automatizacije", error: "Simuliraj AI grešku", correct: "Ispravi i odobri odgovor",
      sent: "Poslato kupcu", held: "Nacrt zadržan", draft: "Od porudžbine je prošlo 20 dana", reply: "Od dostave je prošlo 9 dana",
    } : {
      open: "Open automation simulation", error: "Simulate an AI error", correct: "Correct and approve the reply",
      sent: "Sent to the customer", held: "Draft held", draft: "You placed the order 20 days ago", reply: "It was delivered 9 days ago",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/ai-u-svakodnevnom-radu#ai-automation-comparison`);
    const section = page.locator("#ai-automation-comparison");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    await expect(panel.getByRole("heading", { name: /6 min/ })).toBeVisible();
    await expect(panel.getByRole("heading", { name: /2 min/ })).toBeVisible();
    await expect(panel.getByText("4 min", { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.error }).click();
    await expect(panel.getByRole("heading", { name: new RegExp(copy.held) })).toBeVisible();
    await expect(panel.getByText(copy.draft, { exact: false })).toBeVisible();
    await expect(panel.getByRole("heading", { name: new RegExp(copy.sent) })).toHaveCount(0);
    await panel.getByRole("button", { name: copy.correct }).click();
    await expect(panel.getByRole("heading", { name: new RegExp(copy.sent) })).toBeVisible();
    await expect(panel.getByText(copy.reply, { exact: false })).toBeVisible();
    await expect(panel.getByRole("heading", { name: /4 min/ })).toBeVisible();
    await expect(panel.getByText("2 min", { exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} private AI comparison recalculates costs and blocks inference without a permitted source`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Uporedi privatni AI", gpu: "Iznajmljeni GPU", denied: "Uloga nema pristup", missing: "Dokument nije u indeksu",
      allowed: "Dokument je dostupan", usage: "24 h/dan", blocked: /ne šalju na GPU/, retried: /Tim proverava indeksiranje/,
      sent: /odlaze na GPU/, answer: /Nabavku odobrava finansijski menadžer/, localCost: "32,20 USD", gpuCost: "154,00 USD", fullDayGpuCost: "442,00 USD",
    } : {
      open: "Compare private AI setups", gpu: "Rented GPU", denied: "Role has no access", missing: "Document absent from index",
      allowed: "Document available", usage: "24 h/day", blocked: /are not sent to the GPU/, retried: /The team checks the index/,
      sent: /travel to the GPU/, answer: /The finance manager approves the purchase/, localCost: "32.20 USD", gpuCost: "154.00 USD", fullDayGpuCost: "442.00 USD",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/privatni-ai#private-ai-comparison`);
    const section = page.locator("#private-ai-comparison");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const gpu = panel.getByRole("group", { name: copy.gpu, exact: true });
    await expect(gpu).toContainText(copy.sent);
    await expect(panel.getByText(copy.answer)).toBeVisible();
    await panel.getByRole("button", { name: copy.denied }).click();
    await expect(gpu).toContainText(copy.blocked);
    await expect(panel.getByText(copy.answer)).toHaveCount(0);
    await panel.getByRole("button", { name: copy.missing }).click();
    await expect(gpu).toContainText(copy.blocked);
    await expect(panel.getByText(copy.retried)).toBeVisible();
    await expect(panel.getByText(copy.localCost, { exact: true })).toBeVisible();
    await expect(panel.getByText(copy.gpuCost, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.usage }).click();
    await expect(panel.getByText(copy.fullDayGpuCost, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.allowed }).click();
    await expect(gpu).toContainText(copy.sent);
    await expect(panel.getByText(copy.fullDayGpuCost, { exact: true })).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} budget comparison keeps the first release estimate when an added feature is deferred`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Simuliraj promenu obima", now: "Avans u prvoj verziji", later: "Avans posle objave", initial: "Prvobitni plan",
      scope: "Šta ulazi u prvu verziju", original: "Dogovorena prva verzija", selected: "Prva objava po izabranom planu",
      baseCost: "60 sati", increasedCost: "78 sati", baseTime: "2 nedelje", increasedTime: "3 nedelje",
      breakdown: "Odakle dolazi dodatak", deferred: /Avans se procenjuje i zakazuje kao druga isporuka/,
    } : {
      open: "Simulate a scope change", now: "Deposit in the first release", later: "Deposit after launch", initial: "Original plan",
      scope: "What ships in the first release", original: "Agreed first release", selected: "First release under the selected plan",
      baseCost: "60 hours", increasedCost: "78 hours", baseTime: "2 weeks", increasedTime: "3 weeks",
      breakdown: "What the extra work covers", deferred: /Deposits are estimated and scheduled as a second release/,
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/budzet-za-softver#budget-comparison`);
    const section = page.locator("#budget-comparison");
    await expect(section.getByRole("heading", { name: copy.scope })).toBeVisible();
    await expect(section.getByRole("listitem")).toHaveCount(4);
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const original = panel.getByRole("group", { name: copy.original });
    const estimate = panel.getByRole("group", { name: copy.selected });
    await expect(estimate.getByText(copy.baseCost, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.now }).click();
    await expect(original.getByText(copy.baseCost, { exact: true })).toBeVisible();
    await expect(estimate.getByText(copy.increasedCost, { exact: true })).toBeVisible();
    await expect(estimate.getByText(copy.increasedTime, { exact: true })).toBeVisible();
    await expect(estimate.getByText(/\+18 (sati|hours)/)).toBeVisible();
    await expect(panel.getByRole("heading", { name: copy.breakdown })).toBeVisible();
    await panel.getByRole("button", { name: copy.later }).click();
    await expect(estimate.getByText(copy.baseCost, { exact: true })).toBeVisible();
    await expect(estimate.getByText(copy.baseTime, { exact: true })).toBeVisible();
    await expect(estimate.getByText(copy.deferred)).toBeVisible();
    await expect(panel.getByRole("heading", { name: copy.breakdown })).toHaveCount(0);
    await panel.getByRole("button", { name: copy.initial }).click();
    await expect(estimate.getByText(copy.deferred)).toHaveCount(0);
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} design workflow shows a revised post before approval and release`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju dizajna", brief: "Isporuka", identity: "Prikaži vizuelni identitet", draft: "Otvori prvi nacrt",
      revision: "Simuliraj zahtev za izmenu", feedback: "Povratna informacija klijenta", pending: "Izmena čeka odobrenje",
      pickup: "Subota · 8–12 h", approve: "Odobri izmenu i simuliraj objavu", published: "Objavljeno u simulaciji",
    } : {
      open: "Open design simulation", brief: "Deliverables", identity: "Show the visual identity", draft: "Open the first draft",
      revision: "Simulate a revision request", feedback: "Client feedback", pending: "Revision awaiting approval",
      pickup: "Saturday · 8 a.m.–noon", approve: "Approve the revision and simulate publishing", published: "Published in the simulation",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/od-brenda-do-objave#design-workflow`);
    const section = page.locator("#design-workflow");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    await expect(panel.getByText(copy.brief, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.identity }).click();
    await expect(panel.getByText("#A83C28", { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.draft }).click();
    await expect(panel.locator("figure")).toHaveCount(1);
    await expect(panel.getByText(copy.pickup, { exact: true })).toHaveCount(0);
    await panel.getByRole("button", { name: copy.revision }).click();
    await expect(panel.getByRole("heading", { name: copy.feedback })).toBeVisible();
    await expect(panel.getByRole("heading", { name: copy.pending })).toBeVisible();
    await expect(panel.locator("figure")).toHaveCount(2);
    await expect(panel.getByText(copy.pickup, { exact: true })).toHaveCount(1);
    await panel.getByRole("button", { name: copy.approve }).click();
    await expect(panel.getByRole("heading", { name: copy.published })).toBeVisible();
    await expect(panel.locator("figure")).toHaveCount(1);
    await expect(panel.getByText(copy.pickup, { exact: true })).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} traffic simulation distinguishes blocked VPN loss from reconnecting through Tor`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju saobraćaja", blocked: "VPN padne · uz kill switch", fallback: "VPN padne · bez kill switcha",
      connected: "VPN radi", site: "HTTPS sajt", guard: "Tor ulaz", vpn: "VPN server",
      outage: /Zahtev je blokiran/, idleSite: /ne stiže novi zahtev/, exitSeen: /Vidi IP adresu Tor izlaza/,
      guardDirect: /Tor ulaz sada vidi javnu IP adresu priključka/, guardVpn: /Tor ulaz vidi izvornu IP adresu VPN servera/,
    } : {
      open: "Open traffic simulation", blocked: "VPN drops · kill switch on", fallback: "VPN drops · kill switch off",
      connected: "VPN connected", site: "HTTPS site", guard: "Tor entry", vpn: "VPN server",
      outage: /The request is blocked/, idleSite: /No new request from the VM reaches this point/, exitSeen: /It sees the Tor exit relay’s IP/,
      guardDirect: /The Tor entry relay now sees the connection’s public IP/, guardVpn: /The Tor entry relay sees the VPN server’s source IP/,
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/digitalna-privatnost#privacy-route`);
    const section = page.locator("#privacy-route");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    await expect(panel.getByRole("heading", { name: sr ? "Šta se menja ako prvo ide Tor, pa VPN?" : "What changes if Tor comes before the VPN?" })).toBeVisible();
    await panel.getByRole("button", { name: copy.guard, exact: true }).click();
    await expect(panel.getByText(copy.guardVpn)).toBeVisible();
    await panel.getByRole("button", { name: copy.blocked, exact: true }).click();
    await expect(panel.getByRole("status")).toContainText(copy.outage);
    await panel.getByRole("button", { name: copy.site }).click();
    await expect(panel.getByText(copy.idleSite)).toBeVisible();
    await panel.getByRole("button", { name: copy.fallback, exact: true }).click();
    await expect(panel.getByRole("button", { name: copy.vpn, exact: true })).toHaveCount(0);
    await panel.getByRole("button", { name: copy.guard, exact: true }).click();
    await expect(panel.getByText(copy.guardDirect)).toBeVisible();
    await panel.getByRole("button", { name: copy.site, exact: true }).click();
    await expect(panel.getByText(copy.exitSeen)).toBeVisible();
    await panel.getByRole("button", { name: copy.connected, exact: true }).click();
    await expect(panel.getByRole("button", { name: copy.vpn, exact: true })).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} pricing report excludes missing files and holds only unmatched product rows`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju cenovnika", missing: "Nedostaje fajl", unmatched: "Šifra se ne poklapa",
      partial: /Delimičan izveštaj/, retry: "Simuliraj prijem fajla i ponovni uvoz", approve: "Potvrdi model i odobri uparivanje",
      review: /Red čeka ručnu proveru/, resolved: /Potpun izveštaj/, best: "Boreal · 5.900 RSD",
    } : {
      open: "Open price list simulation", missing: "File missing", unmatched: "Product code mismatch",
      partial: /Partial report/, retry: "Simulate receiving and importing the file", approve: "Verify the model and approve the match",
      review: /Row awaits manual review/, resolved: /Complete report/, best: "Boreal · 5,900 RSD",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/n8n-ai-workflow#supplier-workflow`);
    const section = page.locator("#supplier-workflow");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const ssd = panel.getByRole("group", { name: "SSD-1TB" });
    const ram = panel.getByRole("group", { name: "RAM-16GB" });
    await expect(ssd.getByText(copy.best, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.missing }).click();
    await expect(panel.getByRole("heading", { name: copy.partial })).toBeVisible();
    await expect(ssd.getByText("Boreal")).toHaveCount(0);
    await expect(ram.getByText("Boreal")).toHaveCount(0);
    await panel.getByRole("button", { name: copy.retry }).click();
    await expect(ssd.getByText(copy.best, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.unmatched }).click();
    await expect(panel.getByText(copy.review)).toBeVisible();
    await expect(panel.getByText("D1000-V2")).toBeVisible();
    await expect(ssd.getByText("Boreal")).toHaveCount(0);
    await expect(ram.getByText("Boreal")).toBeVisible();
    await panel.getByRole("button", { name: copy.approve }).click();
    await expect(panel.getByRole("heading", { name: copy.resolved })).toBeFocused();
    await expect(ssd.getByText(copy.best, { exact: true })).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} Monero simulation separates detection, signing, broadcast and confirmation`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori Monero simulaciju", detected: "Pronađena primljena uplata", draft: "Pripremi nacrt isplate", unsigned: "Nacrt je nepotpisan",
      sign: "Simuliraj offline potpis", signed: "Potpisano · nije poslato", signer: /Spend key ostaje van mreže/,
      send: "Simuliraj slanje preko čvora", sent: "Prosleđeno mreži · 0 potvrda", confirm: "Simuliraj potvrdu u bloku", confirmed: "U bloku · 1 potvrda",
      balance: /trebaju odgovarajuće key images/, deposit: "0,50 XMR",
    } : {
      open: "Open Monero simulation", detected: "Incoming payment detected", draft: "Prepare a payment draft", unsigned: "Unsigned draft",
      sign: "Simulate offline signing", signed: "Signed · not broadcast", signer: /The spend key stays offline/,
      send: "Simulate broadcasting through the node", sent: "Broadcast · 0 confirmations", confirm: "Simulate confirmation in a block",
      confirmed: "Included in a block · 1 confirmation", balance: /needs the corresponding key images/, deposit: "0.50 XMR",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/digitalna-privatnost#monero-workflow`);
    const section = page.locator("#monero-workflow");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    await expect(panel.getByRole("heading", { name: copy.detected })).toBeVisible();
    await expect(panel.getByText(copy.deposit, { exact: false })).toBeVisible();
    await expect(panel.getByText(copy.balance)).toBeVisible();
    await panel.getByRole("button", { name: copy.draft }).click();
    await expect(panel.getByRole("heading", { name: copy.unsigned })).toBeVisible();
    await panel.getByRole("button", { name: copy.sign }).click();
    await expect(panel.getByRole("heading", { name: copy.signed })).toBeVisible();
    await expect(panel.getByText(copy.signer)).toBeVisible();
    await panel.getByRole("button", { name: copy.send }).click();
    await expect(panel.getByRole("heading", { name: copy.sent })).toBeVisible();
    await panel.getByRole("button", { name: copy.confirm }).click();
    await expect(panel.getByRole("heading", { name: copy.confirmed })).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} private messaging comparison separates routing metadata from phone migration`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Uporedi privatne poruke", sent: "Slanje poruke", change: "Simuliraj promenu telefona",
      finish: "Nastavi razgovor na novom telefonu", message: /pomeren na četvrtak/, relay: /ne vidi Aninu izvornu IP adresu/,
      freshSimplex: "Profil još nije preseljen", freshXmpp: "Isti nalog, novi OMEMO uređaj", oldPhone: /šifrovana samo za stari uređaj/,
      restoredSimplex: "Profil i razgovor preseljeni", restoredMessage: /dostupna je iz prenete šifrovane baze/,
      trustedXmpp: "Novi uređaj je potvrđen za naredne poruke", unreadable: /stara poruka ostaje nečitljiva/,
    } : {
      open: "Compare private messaging", sent: "Send the message", change: "Simulate changing phones",
      finish: "Continue the conversation on the new phone", message: /moved to Thursday/, relay: /keeps Ana’s originating IP from it/,
      freshSimplex: "Profile has yet to be migrated", freshXmpp: "Same account, new OMEMO device", oldPhone: /encrypted only for the old device/,
      restoredSimplex: "Profile and conversation migrated", restoredMessage: /available from the migrated encrypted database/,
      trustedXmpp: "New device trusted for future messages", unreadable: /previous message stays unreadable/,
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/digitalna-privatnost#messaging-comparison`);
    const section = page.locator("#messaging-comparison");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const simplex = panel.getByRole("group", { name: "SimpleX", exact: true });
    const xmpp = panel.getByRole("group", { name: "XMPP + OMEMO", exact: true });
    await expect(panel.getByText(copy.message)).toBeVisible();
    await expect(simplex).toContainText(copy.relay);
    await expect(xmpp).toContainText("ana@example.org");
    await panel.getByRole("button", { name: copy.change }).click();
    await expect(simplex.getByRole("heading", { name: copy.freshSimplex })).toBeVisible();
    await expect(xmpp.getByRole("heading", { name: copy.freshXmpp })).toBeVisible();
    await expect(xmpp).toContainText(copy.oldPhone);
    await panel.getByRole("button", { name: copy.finish }).click();
    await expect(simplex.getByRole("heading", { name: copy.restoredSimplex })).toBeVisible();
    await expect(simplex).toContainText(copy.restoredMessage);
    await expect(xmpp.getByRole("heading", { name: copy.trustedXmpp })).toBeVisible();
    await expect(xmpp).toContainText(copy.unreadable);
    await expect(panel.getByText(copy.message)).toBeVisible();
    await panel.getByRole("button", { name: copy.sent, exact: true }).click();
    await expect(xmpp).toContainText("ana@example.org");
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} GrapheneOS simulation limits app access and separates account revocation from device data`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju GrapheneOS profila", permissions: "Proveri dozvole aplikacije", contact: "Dozvoli broj klijenta",
      file: "Dozvoli jedan PDF", noContacts: "Nijedan kontakt.", selectedContact: /odabrani broj jednog klijenta/,
      selectedFile: /Jedan odabrani PDF/, isolated: /Nedostupni poslovnoj aplikaciji/, lost: "Simuliraj gubitak telefona",
      signedOut: /uklonio je ključeve poslovnog profila iz memorije/, unlocked: "Poslovni profil je otključan", exposed: /sadržaj otvorenih poslovnih aplikacija/,
      recovery: "Simuliraj opoziv i oporavak", revoked: /Server odbija opozvanu sesiju/, local: /ostaju na izgubljenom telefonu/,
    } : {
      open: "Open GrapheneOS profile simulation", permissions: "Check app permissions", contact: "Allow one client number",
      file: "Allow one PDF", noContacts: "No contacts.", selectedContact: /selected phone number/,
      selectedFile: /One selected PDF/, isolated: /Outside the work app’s reach/, lost: "Simulate losing the phone",
      signedOut: /removed the work profile’s keys from memory/, unlocked: "Work profile unlocked", exposed: /contents of open work apps/,
      recovery: "Simulate revocation and recovery", revoked: /The server rejects the lost device’s revoked session/, local: /remain on the lost phone/,
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/digitalna-privatnost#grapheneos-profiles`);
    const section = page.locator("#grapheneos-profiles");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    await panel.getByRole("button", { name: copy.permissions }).click();
    await expect(panel.getByText(copy.noContacts, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.contact }).click();
    await panel.getByRole("button", { name: copy.file }).click();
    await expect(panel.getByText(copy.selectedContact)).toBeVisible();
    await expect(panel.getByText(copy.selectedFile)).toBeVisible();
    await expect(panel.getByText(copy.isolated)).toBeVisible();
    await panel.getByRole("button", { name: copy.contact }).click();
    await expect(panel.getByText(copy.noContacts, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.lost }).click();
    await expect(panel.getByRole("status")).toContainText(copy.signedOut);
    await panel.getByRole("button", { name: copy.unlocked }).click();
    await expect(panel.getByRole("status")).toContainText(copy.exposed);
    await panel.getByRole("button", { name: copy.recovery }).click();
    await expect(panel.getByRole("heading", { name: copy.revoked })).toBeVisible();
    await expect(panel.getByText(copy.local)).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const language of ["sr", "en"] as const) {
  test(`the ${language} invoice simulation blocks a wrong total and prevents duplicate imports`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju fakture", error: "Pogrešan iznos", blocked: /Uvoz blokiran/, correct: "Prepiši tačan iznos iz PDF-a",
      approve: "Odobri i simuliraj uvoz", draft: "Podaci za uvoz", wrong: "48.200 RSD", right: "48.000 RSD",
      imported: /Faktura je uvezena/, resend: "Pošalji istu fakturu ponovo", duplicate: /faktura je već uvezena/,
      entries: /Zapisi za ovu fakturu · 1 · Dodato u ovom pokušaju · 0/,
    } : {
      open: "Open invoice simulation", error: "Wrong total", blocked: /Import blocked/, correct: "Use the verified total from the PDF",
      approve: "Approve and simulate import", draft: "Import fields", wrong: "48,200 RSD", right: "48,000 RSD",
      imported: /Invoice imported/, resend: "Send the same invoice again", duplicate: /invoice already imported/,
      entries: /Entries for this invoice · 1 · Added in this attempt · 0/,
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/n8n-ai-workflow#invoice-workflow`);
    const section = page.locator("#invoice-workflow");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const approve = panel.getByRole("button", { name: copy.approve });
    const draft = panel.getByRole("group", { name: copy.draft });
    const checklist = panel.getByRole("checkbox");
    await expect(approve).toBeDisabled();
    await panel.getByRole("button", { name: copy.error }).click();
    await expect(panel.getByRole("heading", { name: copy.blocked })).toBeVisible();
    await expect(draft.getByText(copy.wrong, { exact: true })).toBeVisible();
    await expect(checklist.first()).toBeDisabled();
    await panel.getByRole("button", { name: copy.correct }).click();
    await expect(draft.getByText(copy.right, { exact: true })).toBeVisible();
    await expect(approve).toBeDisabled();
    for (const check of await checklist.all()) await check.check();
    await approve.click();
    await expect(panel.getByRole("heading", { name: copy.imported })).toBeVisible();
    await panel.getByRole("button", { name: copy.resend }).click();
    await expect(panel.getByRole("heading", { name: copy.duplicate })).toBeVisible();
    await expect(panel.getByRole("status")).toContainText(copy.entries);
    await expect(approve).toBeDisabled();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

test.describe("with motion", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });

  test("the centered technology carousel runs on the home page only", async ({ page, request }) => {
    await page.setViewportSize({ width: 1100, height: 800 });
    await page.goto("/");
    const home = page.getByRole("region", { name: "Technologies" });
    const logos = home.getByRole("list");
    await expect(logos.getByText("n8n", { exact: true })).toBeVisible();
    await expect(logos.locator("..")).not.toHaveCSS("animation-name", "none");
    await expect(home.getByRole("checkbox")).toHaveCount(0);
    const bounds = await home.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x + bounds!.width / 2).toBeCloseTo(550);

    for (const route of ["/blog", "/sr/blog"]) {
      await page.goto(route);
      await expect(page.getByRole("region", { name: /Technolog|Tehnolog/ })).toHaveCount(0);
    }

    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/sr");
    const strip = page.getByRole("region", { name: "Tehnologije" });
    await expect(strip.getByRole("list").locator("..")).toHaveCSS("animation-name", "none");
    await expect(strip.getByRole("list")).toHaveCSS("justify-content", "center");
    await expect(strip.getByRole("checkbox")).toHaveCount(0);
    await page.goto("/sr/blog/n8n-ai-workflow");
    const article = page.getByRole("list", { name: "Tehnologije" });
    await expect(article.getByText("n8n", { exact: true })).toBeVisible();
    const sprite = await request.get("/technology-logos.svg");
    expect(sprite.ok()).toBe(true);
    expect(await sprite.text()).toContain('id="si-n8n"');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});

for (const language of ["sr", "en"] as const) {
  test(`the ${language} reminder simulation skips stale, cancelled and repeated jobs`, async ({ page }) => {
    const sr = language === "sr";
    const width = sr ? 320 : 1100;
    const copy = sr ? {
      open: "Otvori simulaciju podsetnika", moved: "Termin pomeren", cancelled: "Termin otkazan", repeated: "Posao pokrenut dvaput",
      first: "Pokreni proveru u 14:00", second: "Pokreni proveru u 16:00", zero: "Poslati podsetnici · 0", one: "Poslati podsetnici · 1",
      stale: /stara verzija termina/, skip: /Preskočeno · termin otkazan/, sent: "Podsetnik poslat",
      duplicate: /ključ već zauzet/, newTime: /Klijent dobija podsetnik za trening u 18:00/,
    } : {
      open: "Open reminder simulation", moved: "Booking rescheduled", cancelled: "Booking cancelled", repeated: "Job runs twice",
      first: "Run the 14:00 check", second: "Run the 16:00 check", zero: "Reminders sent · 0", one: "Reminders sent · 1",
      stale: /outdated booking version/, skip: /Skipped · booking cancelled/, sent: "Reminder sent",
      duplicate: /key already claimed/, newTime: /client receives a reminder for the 18:00 session/,
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/n8n-ai-workflow#calendar-reminder-workflow`);
    const section = page.locator("#calendar-reminder-workflow");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const first = panel.getByRole("button", { name: copy.first });

    await panel.getByRole("button", { name: copy.moved }).click();
    await first.click();
    await expect(panel.getByRole("heading", { name: copy.stale })).toBeVisible();
    await expect(panel.getByText(copy.zero, { exact: true })).toBeVisible();
    await panel.getByRole("button", { name: copy.second }).click();
    await expect(panel.getByText(copy.newTime)).toBeVisible();
    await expect(panel.getByText("TR-024:v2:reminder-2h", { exact: true })).toBeVisible();
    await expect(panel.getByText(copy.one, { exact: true })).toBeVisible();

    await panel.getByRole("button", { name: copy.cancelled }).click();
    await first.click();
    await expect(panel.getByRole("heading", { name: copy.skip })).toBeVisible();
    await expect(panel.getByText(copy.zero, { exact: true })).toBeVisible();

    await panel.getByRole("button", { name: copy.repeated }).click();
    await first.click();
    await first.click();
    await expect(panel.getByRole("heading", { name: copy.sent, exact: true })).toHaveCount(1);
    await expect(panel.getByRole("heading", { name: copy.duplicate })).toBeVisible();
    await expect(panel.getByText("TR-024:v1:reminder-2h", { exact: true })).toHaveCount(2);
    await expect(panel.getByText(copy.one, { exact: true })).toBeVisible();
    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

for (const [language, width] of [["sr", 320], ["en", 1100]] as const) {
  test(`the ${language} pull request review separates a real result from an unfair test`, async ({ page }) => {
    const sr = language === "sr";
    const copy = sr ? {
      open: "Otvori proveru kandidata", easy: "Ispravka na jednom mestu", unfair: "Test odbija dobra rešenja", ready: "Jedan simptom, dva uzroka",
      run: /^Pokreni ·/, skip: "Preporuka · Preskoči", inconclusive: /ništa ne dokazuje/, person: "Preporuka · Spremno za odluku čoveka",
    } : {
      open: "Open candidate review", easy: "Fix in one place", unfair: "Test rejects good fixes", ready: "One symptom, two causes",
      run: /^Run ·/, skip: "Recommendation · Skip", inconclusive: /proves nothing/, person: "Recommendation · Ready for a person to decide",
    };
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/github-pr-analiza#pull-request-review`);
    const section = page.locator("#pull-request-review");
    const height = await section.evaluate((node) => node.getBoundingClientRect().height);
    const trigger = section.getByRole("button", { name: copy.open });
    await trigger.click();
    const panel = section.getByRole("dialog");
    const run = panel.getByRole("button", { name: copy.run });

    await panel.getByRole("button", { name: copy.easy }).click();
    await run.click();
    await expect(panel.getByRole("heading", { name: copy.skip })).toBeVisible();
    await expect(panel.getByText("$0.00", { exact: true })).toBeVisible();

    await panel.getByRole("button", { name: copy.unfair }).click();
    for (let step = 0; step < 3; step++) await run.click();
    await expect(panel.getByText(copy.inconclusive)).toBeVisible();
    await expect(panel.getByText(/^L2 · (bez promene|no change)$/)).toBeVisible();
    await run.click();
    await expect(panel.getByRole("heading", { name: copy.skip })).toBeVisible();
    await expect(panel.getByText("$2.65", { exact: true })).toBeVisible();

    await panel.getByRole("button", { name: copy.ready }).click();
    for (let step = 0; step < 3; step++) await run.click();
    await expect(panel.getByRole("heading", { name: copy.person })).toBeVisible();
    await expect(panel.getByText("$1.45", { exact: true })).toBeVisible();

    expect(await panel.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await panel.evaluate((node) => node.clientWidth));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    expect(await section.evaluate((node) => node.getBoundingClientRect().height)).toBe(height);
  });
}

// R-084: an example uses made-up data and says so. The notes example filters
// six made-up project notes by two of their properties.
for (const language of ["sr", "en"] as const) {
  test(`r084_the_${language}_notes_example_filters_made_up_notes_by_their_properties`, async ({ page }) => {
    const sr = language === "sr";
    const copy = sr ? {
      title: "Šest beleški kao jedna tabela", status: "Status", technology: "Tehnologija", all: "Sve", paused: "Pauziran",
      shown: (count: number) => `Prikazano ${count} od 6`, orders: "Nalozi na terenu", bakery: "Sajt pekare",
      none: "Nijedna beleška nema oba svojstva.", madeUp: "Beleške su izmišljene.",
    } : {
      title: "Six notes as one table", status: "Status", technology: "Technology", all: "All", paused: "Paused",
      shown: (count: number) => `Showing ${count} of 6`, orders: "Field work orders", bakery: "Bakery website",
      none: "No note has both properties.", madeUp: "The notes are made up.",
    };
    const width = sr ? 360 : 1100;
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${sr ? "/sr" : ""}/blog/baza-znanja-u-beleskama#notes-filter`);
    const example = page.getByRole("region", { name: copy.title });
    const status = example.getByRole("group", { name: copy.status });
    await expect(example.getByText(copy.shown(6))).toBeVisible();
    await expect(example.getByText(copy.madeUp)).toBeVisible();

    await status.getByRole("button", { name: copy.paused, exact: true }).click();
    await expect(example.getByText(copy.shown(2))).toBeVisible();
    await expect(example.getByText(copy.orders, { exact: true })).toBeVisible();
    await expect(example.getByText(copy.bakery, { exact: true })).toBeHidden();

    await example.getByRole("group", { name: copy.technology }).getByRole("button", { name: "PostgreSQL", exact: true }).click();
    await expect(example.getByText(copy.none)).toBeVisible();

    await status.getByRole("button", { name: copy.all, exact: true }).click();
    await expect(example.getByText(copy.shown(3))).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
