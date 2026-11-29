import { expect, test } from "@playwright/test";

test("Christmas garden banner links to /wish only when Christmas is active", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/api/weather", (route) => route.fulfill({ status: 503, json: { error: "Off in this test." } }));

  await page.goto("/?festival=none");
  await expect(page.getByRole("link", { name: /WISH TREE/i })).toHaveCount(0);

  await page.goto("/?festival=christmas");
  const entry = page.getByRole("link", { name: /WISH TREE/i });
  await expect(entry).toBeVisible();
  await expect(entry).toHaveAttribute("href", "/wish");
});

test("visitors can send a wish, light it with starlight, and open its shared ?w= link", async ({ page, browser }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/wish");

  await expect(page.locator("#garden-canvas")).toBeVisible();
  await page.locator('.seal-btn[data-stamp="cat"]').click();
  await page.locator("#wish-author").fill("小煤球");
  const uniqueText = `平安喜乐 ${Date.now().toString(36)}`;
  await page.locator("#wish-input").fill(uniqueText);
  await page.locator("#wish-submit").click();

  const card = page.locator("#wish-slip-card");
  await expect(card).toBeVisible();
  await expect(card).toContainText(uniqueText);
  await expect(card).toContainText("小煤球");
  await expect(page).toHaveURL(/\/wish\?w=\d+/);

  const sharedUrl = page.url();

  // Send starlight (+1) and verify atomic persistence in a fresh visitor context
  await page.locator("#card-star-btn").click();
  await expect(page.locator("#card-star-count")).toHaveText("1");

  const friendCtx = await browser.newContext({ reducedMotion: "reduce" });
  const friendPage = await friendCtx.newPage();
  await friendPage.goto(sharedUrl);
  await expect(friendPage.locator("#wish-slip-card")).toBeVisible();
  await expect(friendPage.locator("#card-text")).toContainText(uniqueText);
  await expect(friendPage.locator("#card-star-count")).toHaveText("1");
  await friendCtx.close();
});

test("/api/wishes refuses cross-origin writes and link spam", async ({ request }) => {
  const wrongOrigin = await request.post("/api/wishes", {
    headers: { origin: "https://evil.example", "content-type": "application/json" },
    data: { text: "Hello winter" },
  });
  expect(wrongOrigin.status()).toBe(403);

  const spamLink = await request.post("/api/wishes", {
    headers: { origin: "http://localhost:4321", "content-type": "application/json" },
    data: { text: "Buy now at https://spam.com" },
  });
  expect(spamLink.status()).toBe(400);
});
