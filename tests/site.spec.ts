import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { routes, siteUrl } from "../lib/site";
import { references } from "../content/references";
import { measures } from "../content/study";

for (const path of routes) {
  test(path + " layout, metadata and assets", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      path === "/" ? siteUrl : siteUrl + path,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      siteUrl + "/collection.png",
    );
    await expect(page.locator("main")).not.toContainText(
      /placeholder|example\.org|microplastic|\[TODO/i,
    );
    if (measures.every((m) => m.observation.status === "reported"))
      await expect(page.locator("main")).not.toContainText(/\d\s*%/);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    for (const width of [
      320, 375, 390, 425, 740, 741, 768, 820, 900, 901, 941, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: width === 820 ? 390 : 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + " at " + width,
      ).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
  });
  test(path + " accessibility", async ({ page }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect
        .soft(
          result.violations.map((v) => [
            v.id,
            v.nodes.map((n) => [n.target, n.failureSummary]),
          ]),
          path + " at " + width,
        )
        .toEqual([]);
    }
  });
}
test("internal links work without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  const ids = new Map<string, string[]>();
  const links = new Set<string>();
  for (const path of routes) {
    await page.goto(path);
    ids.set(
      path,
      await page
        .locator("[id]")
        .evaluateAll((elements) => elements.map((e) => e.id)),
    );
    for (const href of await page
      .locator("a")
      .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href)))
      links.add(href);
    await expect(page.locator("main h1")).toBeVisible();
  }
  for (const href of links) {
    const { origin, pathname, hash } = new URL(href);
    if (origin !== baseURL) continue;
    expect(ids.has(pathname), href).toBeTruthy();
    if (hash) expect(ids.get(pathname), href).toContain(hash.slice(1));
  }
  await page.close();
});
test("legacy links, social image and missing route", async ({ request }) => {
  for (const [path, to] of Object.entries({
    research: "/science",
    design: "/science#materials",
    downloads: "/references#project-documents",
    process: "/about#decisions",
    judge: "/brief",
  })) {
    const res = await request.get("/" + path, { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers().location).toBe(to);
  }
  expect((await request.get("/collection.png")).headers()["content-type"]).toBe(
    "image/png",
  );
  expect((await request.get("/absent-route")).status()).toBe(404);
});
test("navigate mobile menu and source search by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const toggle = page.locator(".compact summary");
  await toggle.press("Enter");
  await expect(page.locator(".compact nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.locator(".compact nav")).toBeHidden();
  await expect(page.getByRole("radio", { name: "Collection" })).toBeChecked();
  await toggle.press("Enter");
  await page.locator(".compact nav").getByText("Sources").press("Enter");
  const field = page.getByRole("searchbox");
  await field.fill(references[13].doi);
  await expect(page.locator(".papers li")).toHaveCount(1);
  await field.fill("zzzzzz");
  await page.getByText("Show all papers").press("Enter");
  await expect(page.locator(".papers li")).toHaveCount(references.length);
});
test("trace both endpoints from overview to calculation and back", async ({
  page,
}) => {
  for (const m of measures) {
    await page.goto("/");
    await page.getByRole("link", { name: m.title, exact: true }).click();
    await expect(page).toHaveURL("/results#" + m.id);
    await page.locator("#" + m.id + " .action").click();
    await expect(page).toHaveURL("/methods#" + m.id);
    await page.locator("#" + m.id + " .action").click();
    await expect(page).toHaveURL("/results#" + m.id);
  }
});
test("citations, proposed materials and print controls", async ({ page }) => {
  await page.goto("/science#materials");
  await page.locator(".constituents summary").nth(1).press("Space");
  await expect(
    page.locator(".constituents details").nth(1).locator("p"),
  ).toBeVisible();
  await page.locator(".constituents details").nth(1).locator(".cite").click();
  await expect(page.locator(".papers li:target")).toContainText(
    references[12].title,
  );
  await page.goto("/brief");
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.print = "requested";
    };
  });
  await page.getByRole("button", { name: /Print/ }).click();
  await expect(page.locator("body")).toHaveAttribute("data-print", "requested");
});


test("follow oil and carrier without scripts or motion", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const magnet = page.locator('img[src="/mechanism/collector.png"]');
    const collection = page.getByRole("radio", { name: "Collection" });
    await expect(collection).toBeChecked();
    await expect(magnet).toHaveCSS("transition-duration", "0s");
    await expect(magnet).toHaveCSS("transform", "none");
    await collection.press("ArrowLeft");
    await expect(page.getByRole("radio", { name: "Binding" })).toBeChecked();
    await expect(page.locator("#description-capture")).toBeVisible();
    await expect(magnet).not.toHaveCSS("transform", "none");
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("radio", { name: "Contact" })).toBeChecked();
    await expect(page.locator("#description-contact")).toBeVisible();
    await expect(page.locator("#description-capture")).toBeHidden();
    await collection.check();
    await expect(page.locator("#description-collect")).toBeVisible();
    await expect(magnet).toHaveCSS("transform", "none");
  }
  await page.close();
});
