import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "dark"));
  await page.route("**/api/weather", (route) => route.fulfill({ status: 503, json: { error: "Off in this test." } }));
});

test("winter solar terms can be previewed and cycled via the banner switch", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=minor-snow");
  await expect(page.locator("html")).toHaveAttribute("data-festival", "minor-snow");
  await expect(page.locator("canvas[data-weather=minor-snow]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Minor Snow/ }).click();
  await expect(page.locator("canvas[data-weather=major-snow]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Major Snow/ }).click();
  await expect(page.locator("canvas[data-weather=winter-solstice]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Winter Solstice/ }).click();
  await expect(page.locator("canvas[data-weather=new-year]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: New Year's Day/ }).click();
  await expect(page.locator("canvas[data-weather=minor-cold]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Minor Cold/ }).click();
  await expect(page.locator("canvas[data-weather=major-cold]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Major Cold/ }).click();
  await expect(page.locator("canvas[data-weather=start-of-spring]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Start of Spring/ }).click();
  await expect(page.locator("canvas[data-weather=new-years-eve]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: New Year's Eve/ }).click();
  await expect(page.locator("canvas[data-weather=rain-water]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Rain Water/ }).click();
  await expect(page.locator("canvas[data-weather=lantern]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Lantern Festival/ }).click();
  await expect(page.locator("canvas[data-weather=awakening-of-insects]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Awakening of Insects/ }).click();
  await expect(page.locator("canvas[data-weather=qingming]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Qingming/ }).click();
  await expect(page.locator("canvas[data-weather=christmas]")).toBeVisible();

  await page.getByRole("button", { name: /^Banner theme: Christmas/ }).click();
  await expect(page.locator("canvas[data-weather=clear]")).toBeVisible();
});

test("Minor Snow keyboard controls work and enforce the reserve rule", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=minor-snow");
  const canvas = page.locator("canvas[data-weather=minor-snow]");
  await expect(canvas).toHaveAttribute("data-state", "still");

  const brazier = page.getByRole("button", { name: "Fan the brazier" });
  await brazier.focus();
  await brazier.press("Enter");
  await expect(canvas).toHaveAttribute("data-brazier-fanned", "true");
  await expect(brazier).toHaveAttribute("aria-pressed", "true");

  const bough = page.getByRole("button", { name: "Shake persimmon bough" });
  await bough.focus();
  for (let i = 0; i < 4; i++) await bough.press("Space");
  await expect(canvas).toHaveAttribute("data-persimmons-dropped", "3");
});

test("Major Snow keyboard controls cycle snow-Meiqiu and chime icicles", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=major-snow");
  const canvas = page.locator("canvas[data-weather=major-snow]");
  await expect(canvas).toHaveAttribute("data-snow-cat-stage", "3");

  const build = page.getByRole("button", { name: "Build snow-cat" });
  await build.focus();
  await build.press("Enter");
  await expect(canvas).toHaveAttribute("data-snow-cat-stage", "1");
  await build.press("Enter");
  await expect(canvas).toHaveAttribute("data-snow-cat-stage", "2");

  const icicles = page.getByRole("button", { name: "Chime eave icicles" });
  await icicles.focus();
  await icicles.press("Space");
  await expect(canvas).toHaveAttribute("data-icicle-glint", "true");
});

test("Winter Solstice keyboard controls stoke the hearth and bloom wintersweet", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=winter-solstice");
  const canvas = page.locator("canvas[data-weather=winter-solstice]");
  await expect(canvas).toHaveAttribute("data-wintersweet-blooms", "5");

  const hearth = page.getByRole("button", { name: "Stoke the hearth" });
  await hearth.focus();
  await hearth.press("Enter");
  await expect(canvas).toHaveAttribute("data-hearth-stoked", "true");
  await expect(hearth).toHaveAttribute("aria-pressed", "true");

  const bloom = page.getByRole("button", { name: "Bloom wintersweet" });
  await bloom.focus();
  await bloom.press("Space");
  await expect(canvas).toHaveAttribute("data-wintersweet-blooms", "6");
});


test("New Year's Day keyboard controls turn the calendar page and light a sparkler", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=new-year");
  const canvas = page.locator("canvas[data-weather=new-year]");
  await expect(canvas).toHaveAttribute("data-state", "still");
  await expect(canvas).toHaveAttribute("data-calendar-page", "01");

  const turn = page.getByRole("button", { name: "Turn calendar page" });
  await turn.focus();
  await turn.press("Enter");
  await expect(canvas).toHaveAttribute("data-calendar-page", "31");
  await expect(turn).toHaveAttribute("aria-pressed", "false");
  await turn.press("Enter");
  await expect(canvas).toHaveAttribute("data-calendar-page", "01");

  const sparkler = page.getByRole("button", { name: "Light a sparkler" });
  await sparkler.focus();
  await sparkler.press("Space");
  await expect(canvas).toHaveAttribute("data-sparklers", "1");
});

test("Minor Cold keyboard controls glide on ice and build the magpie nest", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=minor-cold");
  const canvas = page.locator("canvas[data-weather=minor-cold]");
  await expect(canvas).toHaveAttribute("data-nest-stage", "2");

  const glide = page.getByRole("button", { name: "Glide on ice" });
  await glide.focus();
  await glide.press("Enter");
  await expect(canvas).toHaveAttribute("data-ice-glide", "true");

  const nest = page.getByRole("button", { name: "Build magpie nest" });
  await nest.focus();
  await nest.press("Space");
  await expect(canvas).toHaveAttribute("data-nest-stage", "3");
  await nest.press("Space");
  await expect(canvas).toHaveAttribute("data-nest-stage", "3");
});

test("Major Cold keyboard controls sweep winter frost and pluck candied hawthorn", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=major-cold");
  const canvas = page.locator("canvas[data-weather=major-cold]");
  await expect(canvas).toHaveAttribute("data-hawthorns", "3");

  const sweep = page.getByRole("button", { name: "Sweep winter frost" });
  await sweep.focus();
  await sweep.press("Enter");
  await expect(canvas).toHaveAttribute("data-frost-swept", "true");
  await expect(sweep).toHaveAttribute("aria-pressed", "true");

  const hawthorn = page.getByRole("button", { name: "Pluck candied hawthorn" });
  await hawthorn.focus();
  await hawthorn.press("Space");
  await expect(canvas).toHaveAttribute("data-hawthorns", "2");
  await hawthorn.press("Space");
  await expect(canvas).toHaveAttribute("data-hawthorns", "1");
  await hawthorn.press("Space");
  await expect(canvas).toHaveAttribute("data-hawthorns", "3");
});

test("Start of Spring keyboard controls loft the swallow kite and pat the clay spring ox", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=start-of-spring");
  const canvas = page.locator("canvas[data-weather=start-of-spring]");
  await expect(canvas).toHaveAttribute("data-state", "still");
  await expect(canvas).toHaveAttribute("data-kite-lofted", "false");

  const kite = page.getByRole("button", { name: "Loft swallow kite" });
  await kite.focus();
  await kite.press("Enter");
  await expect(canvas).toHaveAttribute("data-kite-lofted", "true");
  await expect(kite).toHaveAttribute("aria-pressed", "true");

  const ox = page.getByRole("button", { name: "Pat clay spring ox" });
  await ox.focus();
  await ox.press("Space");
  await expect(canvas).toHaveAttribute("data-ox-sprouted", "true");
});

test("Rain Water keyboard controls twirl the oiled-paper umbrella and call returning geese", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=rain-water");
  const canvas = page.locator("canvas[data-weather=rain-water]");
  await expect(canvas).toHaveAttribute("data-state", "still");

  const umbrella = page.getByRole("button", { name: "Twirl oiled-paper umbrella" });
  await umbrella.focus();
  await umbrella.press("Enter");
  await expect(canvas).toHaveAttribute("data-shoots-sprouted", "true");
  await expect(canvas).toHaveAttribute("data-umbrella-twirl", "true");

  const geese = page.getByRole("button", { name: "Call returning geese" });
  await geese.focus();
  await geese.press("Space");
  await expect(canvas).toHaveAttribute("data-wild-geese", "true");
});

test("Lantern Festival keyboard controls pull the rabbit lantern and glide a koi lantern", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=lantern");
  const canvas = page.locator("canvas[data-weather=lantern]");
  await expect(canvas).toHaveAttribute("data-state", "still");
  await expect(canvas).toHaveAttribute("data-rabbit-pulled", "false");

  const rabbit = page.getByRole("button", { name: "Pull rabbit lantern" });
  await rabbit.focus();
  await rabbit.press("Enter");
  await expect(canvas).toHaveAttribute("data-rabbit-pulled", "true");
  await expect(rabbit).toHaveAttribute("aria-pressed", "true");

  const koi = page.getByRole("button", { name: "Glide koi lantern" });
  await koi.focus();
  await koi.press("Space");
  await expect(canvas).toHaveAttribute("data-koi-lantern", "true");
});

test("Awakening of Insects keyboard controls chirp the golden oriole and trigger spring thunder", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=awakening-of-insects");
  const canvas = page.locator("canvas[data-weather=awakening-of-insects]");
  await expect(canvas).toHaveAttribute("data-state", "still");
  await expect(canvas).toHaveAttribute("data-bugs-awake", "false");

  const oriole = page.getByRole("button", { name: "Chirp golden oriole" });
  await oriole.focus();
  await oriole.press("Enter");
  await expect(canvas).toHaveAttribute("data-bugs-awake", "true");

  const thunder = page.getByRole("button", { name: "Trigger spring thunder" });
  await thunder.focus();
  await thunder.press("Space");
  await expect(canvas).toHaveAttribute("data-spring-bolt", "true");
});

test("Qingming keyboard controls warm the paper lantern and call spring swallows", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?festival=qingming");
  const canvas = page.locator("canvas[data-weather=qingming]");
  await expect(canvas).toHaveAttribute("data-state", "still");
  await expect(canvas).toHaveAttribute("data-lantern-warm", "false");

  const lantern = page.getByRole("button", { name: "Warm paper lantern" });
  await lantern.focus();
  await lantern.press("Enter");
  await expect(canvas).toHaveAttribute("data-lantern-warm", "true");
  await expect(lantern).toHaveAttribute("aria-pressed", "true");

  const swallows = page.getByRole("button", { name: "Call spring swallows" });
  await swallows.focus();
  await swallows.press("Space");
  await expect(canvas).toHaveAttribute("data-spring-swallows", "true");
});
