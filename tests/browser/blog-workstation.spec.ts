import { expect, test } from "@playwright/test";

test("hover previews a monitor and Enter opens its readable view", async ({
  page,
}) => {
  await page.goto("/blog");
  const station = page.getByRole("region", {
    name: "bok1c4 interactive workstation",
  });
  const browser = station
    .getByRole("button", { name: "Networks & Privacy", exact: true })
    .first();
  const git = station
    .getByRole("button", { name: "IDE", exact: true })
    .first();

  for (const label of [
    "Networks & Privacy",
    "IDE",
    "AI Workflows",
  ]) {
    await expect(
      station.getByRole("button", { name: label, exact: true }),
    ).toHaveCount(1);
  }

  const alignment = await station
    .locator("[data-monitor]")
    .evaluateAll((monitors) => {
      const frames = monitors.map((monitor) => monitor.getBoundingClientRect());
      return frames.every(
        (frame) =>
          frame.top === frames[0].top && frame.bottom === frames[0].bottom,
      );
    });
  expect(alignment).toBe(true);

  await browser.hover();
  await expect(
    station.getByRole("heading", { name: "Tor routing and VPN kill switch" }),
  ).toBeVisible();
  await expect(git).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("heading", { level: 1 }).hover();
  await expect(
    station.getByRole("heading", { name: "Code, changes and tests" }),
  ).toBeVisible();
  await expect(
    git.getByText("+ checkTotals(invoice);", { exact: true }),
  ).toBeVisible();

  await expect(
    station.getByRole("link", { name: "Learn more · IDE" }),
  ).toHaveAttribute("href", "/blog/provera-pre-produkcije");

  await browser.focus();
  await page.keyboard.press("Enter");
  const reader = page.getByRole("dialog", { name: "Networks & Privacy" });
  await expect(
    reader.getByText("Tor route connected", { exact: true }),
  ).toBeVisible();
  await expect(
    reader.getByRole("button", { name: "Back to all monitors" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(browser).toBeFocused();
  await expect(
    station.getByRole("link", { name: "Learn more · Networks & Privacy" }),
  ).toHaveAttribute("href", "/blog/digitalna-privatnost");
  await expect(browser).toHaveAttribute("aria-pressed", "true");
});

test.describe("on a touch screen", () => {
  test.use({
    viewport: { width: 360, height: 780 },
    hasTouch: true,
    reducedMotion: "reduce",
  });

  test("selects the agents, opens the network view with the phone and runs the demo", async ({
    page,
  }) => {
    await page.goto("/blog");
    const station = page.getByRole("region", {
      name: "bok1c4 interactive workstation",
    });
    const browser = station
      .getByRole("button", { name: "Networks & Privacy", exact: true })
      .first();
    const git = station
      .getByRole("button", { name: "IDE", exact: true })
      .first();
    const project = station
      .getByRole("button", { name: "AI Workflows", exact: true })
      .first();

    await project.tap();
    const reader = page.getByRole("dialog", { name: "AI Workflows" });
    await expect(
      reader.getByText("Running the validation test suite…", { exact: true }),
    ).toBeVisible();
    await expect(
      reader.getByText("2/4 running", { exact: true }),
    ).toBeVisible();
    await reader.getByRole("button", { name: "Back to all monitors" }).tap();
    await expect(reader).toBeHidden();
    await expect(project).toHaveAttribute("aria-pressed", "true");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);

    await station.getByRole("button", { name: /^GrapheneOS phone/ }).tap();
    await expect(browser).toHaveAttribute("aria-pressed", "true");
    await expect(
      browser.getByText("Tor route connected", { exact: true }).filter({ visible: true }),
    ).toBeVisible();

    await station.getByRole("button", { name: "Run demo" }).tap();
    await expect(
      browser.getByText("Egress blocked", { exact: true }).filter({ visible: true }),
    ).toBeVisible();
    await station.getByRole("button", { name: /Boris at the keyboard/ }).tap();
    await expect(
      git.getByText("Review · In review", { exact: true }).filter({ visible: true }),
    ).toBeVisible();
    await station
      .getByRole("button", { name: "Next step", exact: true })
      .tap();
    await expect(project).toHaveAttribute("aria-pressed", "true");
    await project.tap();
    await expect(
      reader.getByText("4/4 passed ✓", { exact: true }),
    ).toBeVisible();
    await reader.getByRole("button", { name: "Back to all monitors" }).tap();
    await station.getByRole("button", { name: "Replay demo" }).tap();
    await expect(
      browser.getByText("Egress blocked", { exact: true }).filter({ visible: true }),
    ).toBeVisible();
  });
});
