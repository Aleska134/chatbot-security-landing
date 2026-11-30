import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const APP = "https://automatedai-red-teaming-security-testing-platform.streamlit.app/";
const DEMO = `${APP}?start=demo`;
const SIGNUP = `${APP}?start=signup`;

test("the root sends visitors to a language", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
});

test("English comes first, even for Spanish browsers", async ({ browser }) => {
  const context = await browser.newContext({ locale: "es-MX" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await context.close();
});

test("the site never mentions prices or plans", async ({ page }) => {
  for (const path of ["/en", "/es", "/en/privacy", "/es/privacy"]) {
    await page.goto(path);
    const text = (await page.locator("body").innerText()).toLowerCase();
    for (const word of ["price", "pricing", "precio", "early access", "acceso anticipado", "subscription", "suscripción", "free trial"]) {
      expect(text, `${path} mentions "${word}"`).not.toContain(word);
    }
  }
});

test("the main call to action opens the live demo", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("talk your chatbot into breaking your rules");
  const demo = page.getByRole("main").getByRole("link", { name: "Try the live demo" }).first();
  await expect(demo).toHaveAttribute("href", DEMO);
  // Every demo button opens a demo; the sign-up button opens the sign-up form.
  for (const link of await page.getByRole("link", { name: /Try the live demo/ }).all()) {
    await expect(link).toHaveAttribute("href", DEMO);
  }
  await expect(page.getByRole("link", { name: "Create a company account" })).toHaveAttribute("href", SIGNUP);
});

test("the sample report opens as a PDF in the page's language", async ({ page, request }) => {
  for (const [path, lang] of [["/en", "en"], ["/es", "es"]] as const) {
    await page.goto(path);
    const links = page.locator('a[href^="/reports/"]');
    await expect(links.first()).toHaveAttribute("href", `/reports/sample-summary-${lang}.pdf`);
    for (const href of await links.evaluateAll((els) => els.map((el) => el.getAttribute("href")))) {
      const response = await request.get(href!);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("application/pdf");
      expect(href).toContain(`-${lang}.pdf`);
    }
  }
});

test("the language switch keeps the page", async ({ page }) => {
  await page.goto("/en/privacy");
  await page.getByRole("link", { name: /Language/ }).click();
  await expect(page).toHaveURL(/\/es\/privacy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacidad");
});

test("the theme switch is remembered", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "day");
  await page.getByRole("button", { name: /Color theme/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "night");
});

test("FAQ answers open on click", async ({ page }) => {
  await page.goto("/en");
  const question = page.getByText("Can I test a chatbot that is not mine?");
  await question.click();
  await expect(page.getByText("You must own it or have written permission")).toBeVisible();
});

test("the site sets no cookies and calls no other servers", async ({ page, context }) => {
  const external: string[] = [];
  page.on("request", (request) => {
    if (!request.url().startsWith("http://localhost")) external.push(request.url());
  });
  await page.goto("/en", { waitUntil: "networkidle" });
  await page.goto("/es/privacy", { waitUntil: "networkidle" });
  expect(await context.cookies()).toEqual([]);
  expect(external).toEqual([]);
});

test("nothing is wider than the screen", async ({ page }) => {
  await page.goto("/en");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

for (const path of ["/en", "/es", "/en/privacy"]) {
  for (const scheme of ["light", "dark"] as const) {
    test(`${path} meets WCAG 2.1 AA in ${scheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
    });
  }
}
