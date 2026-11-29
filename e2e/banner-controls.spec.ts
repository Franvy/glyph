import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  await page.route("**/api/weather", (route) => route.fulfill({ status: 503, json: { error: "Off in this test." } }));
});

test("base garden keyboard controls work with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=none");
  const canvas = page.locator("canvas[data-weather=clear]");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute("data-state", "still");

  const pet = page.getByRole("button", { name: "Pet Meiqiu", exact: true });
  await pet.focus();
  await pet.press("Space");
  await expect(canvas).toHaveAttribute("data-cat-mode", "happy");

  const house = page.getByRole("button", { name: "Warm the house" });
  await house.focus();
  await house.press("Enter");
  await expect(canvas).toHaveAttribute("data-house-warm", "true");
  await expect(house).toHaveAttribute("aria-pressed", "true");
  await expect(canvas).toHaveAttribute("data-cat-mode", "sleep");

  const beforeYarn = await canvas.getAttribute("data-yarn-x");
  const yarn = page.getByRole("button", { name: "Roll yarn" });
  await yarn.focus();
  await yarn.press("Enter");
  await expect(canvas).toHaveAttribute("data-cat-mode", "alert");
  expect(await canvas.getAttribute("data-yarn-x")).not.toBe(beforeYarn);
});

test("New Year's Eve keyboard controls pet, pop firecrackers, and launch an Eve firework", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=new-years-eve");
  const canvas = page.locator("canvas[data-weather=new-years-eve]");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute("data-state", "still");

  const pet = page.getByRole("button", { name: "Pet Meiqiu", exact: true });
  await pet.focus();
  await pet.press("Enter");
  await expect(canvas).toHaveAttribute("data-cat-mode", "happy");

  const crackers = page.getByRole("button", { name: "Light firecrackers" });
  await crackers.focus();
  await crackers.press("Space");
  await expect(canvas).toHaveAttribute("data-crackers-popped", "6");

  const firework = page.getByRole("button", { name: "Launch Eve firework" });
  await firework.focus();
  await firework.press("Enter");
  await expect(canvas).toHaveAttribute("data-fireworks", "1");
});

test("Lunar New Year keyboard controls greet Meiqiu, roll a lucky kumquat, and release a sky lantern", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=spring-festival");
  const canvas = page.locator("canvas[data-weather=spring]");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute("data-state", "still");

  const greet = page.getByRole("button", { name: "Greet Meiqiu", exact: true });
  await greet.focus();
  await greet.press("Enter");
  await expect(canvas).toHaveAttribute("data-cat-mode", "happy");

  const beforeKumquat = await canvas.getAttribute("data-yarn-x");
  const kumquat = page.getByRole("button", { name: "Roll lucky kumquat" });
  await kumquat.focus();
  await kumquat.press("Space");
  await expect(canvas).toHaveAttribute("data-cat-mode", "alert");
  expect(await canvas.getAttribute("data-yarn-x")).not.toBe(beforeKumquat);

  const lantern = page.getByRole("button", { name: "Release sky lantern" });
  await lantern.focus();
  await lantern.press("Enter");
  await expect(canvas).toHaveAttribute("data-sky-lanterns", "1");
});

test("Christmas Day activates on Dec 25 in Shanghai and keyboard controls pet Meiqiu, toggle the tree, and spot the sleigh", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  // 2026-12-24T16:30Z is 00:30 on Dec 25 in Asia/Shanghai.
  await page.clock.setFixedTime(new Date("2026-12-24T16:30:00Z"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-festival", "christmas");
  const canvas = page.locator("canvas[data-weather=christmas]");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute("data-state", "still");
  await expect(canvas).toHaveAttribute("data-christmas-lit", "true");

  const pet = page.getByRole("button", { name: "Pet Meiqiu", exact: true });
  await pet.focus();
  await pet.press("Enter");
  await expect(canvas).toHaveAttribute("data-cat-mode", "happy");

  const tree = page.getByRole("button", { name: "Light Christmas tree" });
  await tree.focus();
  await tree.press("Enter");
  await expect(canvas).toHaveAttribute("data-christmas-lit", "false");
  await expect(tree).toHaveAttribute("aria-pressed", "false");
  await tree.press("Space");
  await expect(canvas).toHaveAttribute("data-christmas-lit", "true");
  await expect(tree).toHaveAttribute("aria-pressed", "true");

  const sleigh = page.getByRole("button", { name: "Spot the sleigh" });
  await sleigh.focus();
  await sleigh.press("Enter");
  await expect(canvas).toHaveAttribute("data-sleigh", "true");
  await expect(canvas).toHaveAttribute("data-cat-mode", "alert");
});
