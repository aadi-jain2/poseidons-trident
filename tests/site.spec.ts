import { estimate } from "../lib/cost";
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
      siteUrl + "/assets/ocean.webp",
    );
    await expect(page.locator("main")).not.toContainText(
      /placeholder|example\.org|microplastic|\[TODO/i,
    );
    if (measures.every((m) => m.observation.status === "reported"))
      await expect(page.locator(path === "/" ? "#evidence" : "main")).not.toContainText(/\d\s*%/);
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
    if (pathname === "/research-brief.pdf" || pathname.startsWith("/assets/")) {
      expect((await page.request.head(pathname)).status(), href).toBe(200);
      continue;
    }
    if (pathname === "/literature.csv" || pathname.startsWith("/images/")) {
      const asset = await page.request.head(pathname);
      expect(asset.status(), href).toBe(200);
      expect(asset.headers()["content-type"], href).toMatch(/^(text\/csv|image\/png)/);
      continue;
    }
    expect(ids.has(pathname), href).toBeTruthy();
    if (hash) expect(ids.get(pathname), href).toContain(hash.slice(1));
  }
  await page.close();
});
test("legacy links, social image and missing route", async ({ request }) => {
  for (const [path, to] of Object.entries({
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
  const toggle = page.locator("#menu");
  await toggle.press("Enter");
  await expect(page.locator("#nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.locator("#nav")).toBeHidden();
  await toggle.press("Enter");
  await page.locator("#nav").getByText("Sources").press("Enter");
  const field = page.getByRole("searchbox");
  await field.fill(references[13].doi);
  await expect(page.locator("#papers li:visible")).toHaveCount(1);
  await field.fill("zzzzzz");
  await expect(page.locator("#count")).toContainText("No matches");
  await field.fill("");
  await expect(page.locator("#papers li:visible")).toHaveCount(references.length);
});

test("trace both endpoints from overview to calculation and back", async ({page}) => {
  for (const m of measures) {
    await page.goto("/");
    if (m.id === "recovery") await page.locator('[data-mode="solid"]').click();
    await page.locator("#" + m.id + " .text").click();
    await expect(page).toHaveURL("/methods#" + m.id);
    await page.locator("#" + m.id + " .text").click();
    await expect(page).toHaveURL("/results#" + m.id);
    await page.locator("#" + m.id + " .action").click();
    await expect(page).toHaveURL("/methods#" + m.id);
  }
});
test("citations, proposed materials and print controls", async ({ page }) => {
  await page.goto("/science#materials");
  await page.locator(".constituents summary").nth(1).press("Space");
  await expect(
    page.locator(".constituents details").nth(1).locator("p"),
  ).toBeVisible();
  await page.locator(".constituents details").nth(1).locator(".cite").click();
  await expect(page.locator("#papers li:target")).toContainText(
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


test("open and reverse the carrier zoom, inspect credits and change the cost scenario", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  const lens = page.locator(".lens");
  await lens.press("Enter");
  await expect(page.locator("#near")).toBeVisible();
  await lens.press("Enter");
  await expect(page.locator("#far")).toBeVisible();
  await page.locator(".about-image").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.locator("#spend").press("End");
  await expect(page.locator("#factor")).toHaveText("1.50×");
  await page.locator("#reset-cost").click();
  await expect(page.locator("#factor")).toHaveText("1.00×");
});

test("PDF and literature entries match the archive", async ({page}) => {
  const pdf = await page.request.get("/research-brief.pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.goto("/references");
  for (const ref of references) {
    await expect(page.locator("#" + ref.id + " a").first()).toHaveAttribute("href", ref.url);
  }
});

test("archive includes all illustrations and original paper identifiers", async ({page}) => {
  await page.goto("/downloads");
  await expect(page.locator('#plates a[href$=".png"]')).toHaveCount(10);
  const res = await page.request.get("/literature.csv");
  expect(res.status()).toBe(200);
  const rows = (await res.text()).trim().split(/\r?\n/).slice(1);
  expect(rows).toHaveLength(references.length);
  for (const [i, ref] of references.entries()) {
    expect(rows[i]).toContain('"' + ref.doi + '"');
    expect(rows[i]).toContain('"' + ref.url + '"');
  }
});

test("costs account for partial, full and zero reuse", () => {
  expect(estimate([3, 10, 2, 80, 50, 4, 2, 12])?.fresh).toBe(22);
  expect(estimate([3, 10, 2, 100, 100, 4, 2, 12])?.fresh).toBe(10);
  expect(estimate([3, 10, 2, 100, 0, 4, 2, 12])?.unit).toBe(12);
  expect(estimate([1, 10, 2, 100, 100, 4, 2, 12])?.ceiling).toBe(4);
  expect(estimate([1, 10, 2, 100, 100, 4, 0, 12])).toBeNull();
  expect(estimate([2, 10, 2, 101, 100, 4, 2, 12])).toBeNull();
});

test("worksheet starts empty, recalculates and clears", async ({page}) => {
  await page.goto("/economics");
  const inputs = page.getByRole("spinbutton");
  const output = page.locator("[aria-live=polite]");
  for (const [i, value] of [3,10,2,100,0,4,2,12].entries())
    await inputs.nth(i).fill(String(value));
  await expect(output).toContainText("$12.00");
  await inputs.nth(4).fill("100");
  await expect(output).toContainText("$5.3333");
  await page.getByRole("button", {name: "Clear assumptions"}).click();
  await expect(output).toContainText("Enter all eight");
});
