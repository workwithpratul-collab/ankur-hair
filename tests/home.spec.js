import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

for (const path of ["", "hi/index.html"]) {
  test(`${path || "English"}: loads cleanly, fits the screen and is accessible`, async ({ page }) => {
    /** @type {string[]} */ const bad = [];
    page.on("pageerror", (e) => bad.push(String(e)));
    page.on("response", (r) => { if (r.status() >= 400) bad.push(r.url()); });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path || "./");
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    }
    const found = await new AxeBuilder({ page }).analyze();
    expect(found.violations.map((v) => v.id)).toEqual([]);
    expect(bad).toEqual([]);
  });
}

test("the opening plays and gets out of the way", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#veil")).toHaveCount(0, { timeout: 15000 });
  await expect(page.locator("h1")).toBeVisible();
});

test("the year follows the slider and the buttons", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.locator("[data-m='12']").click();
  await expect(page.locator(".now")).toHaveText("Month 12");
  await page.locator("#month").press("Home");
  await expect(page.locator(".now")).toHaveText("Month 0");
});

test("the plan adds up and travels to the form", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.locator("#grafts")).toHaveText("1,400 to 1,800");
  await page.locator(".cost input[value=mid]").check({ force: true });
  await expect(page.locator("#grafts")).toHaveText("2,500 to 3,300");
  await page.locator("#plan").click();
  await expect(page.locator("#myplan")).toContainText("Hairline, Middle");
});

test("the form helps, then says nothing was sent", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const send = page.locator("form button");
  await send.click();
  await expect(page.locator("#name")).toBeFocused();
  await page.locator("#name").fill("Asha");
  await page.locator("#phone").fill("+91 98765 43210");
  await send.click();
  await expect(page.locator(".done")).toContainText("nothing was sent");
});

test("the phone menu opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.locator("#menu").click();
  await expect(page.locator("#nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#nav")).toBeHidden();
});
