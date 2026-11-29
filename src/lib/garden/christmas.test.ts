import { describe, expect, it } from "vitest";
import {
  CANDY_CANE_CHARM,
  christmasDecor,
  christmasSnow,
  launchSleigh,
  milkPlateBox,
  SANTA_CAP,
  SANTA_CAP_TOP,
  SLEIGH_FOR,
  sleighFrame,
  stockingBox,
  treeStarBox,
  wreathBox,
} from "./christmas";
import { type Key, PALETTES } from "./palette";
import { chimneyTop, layout, PEAK, paintStatic, ROOF_TOP, sunAltitude } from "./scene";
import { POSES, type Pose } from "./sprites";

const wide = layout(222, 74);
const narrow = layout(120, 74);
const at = (keys: (Key | null)[], w: number, x: number, y: number) => keys[y * w + x];

describe("Christmas garden (Dec 25)", () => {
  it("places midday winter sun at y = 23 between Winter Solstice (24) and New Year's Day (22)", () => {
    expect(sunAltitude("winter-solstice")).toBe(24);
    expect(sunAltitude("christmas")).toBe(23);
    expect(sunAltitude("new-year")).toBe(22);
  });

  it("keeps the sky open for the moon and sleigh, adds the frosted chimney, and clears the default kibble bowl", () => {
    const night = paintStatic(wide, true, "christmas");
    expect(night.keys.some((k) => k === "moon" || k === "moon2")).toBe(true);
    expect(night.keys.some((k) => k === "deck")).toBe(false);

    const { x: cx, y: cy } = chimneyTop(wide);
    expect(at(night.keys, wide.w, cx, cy)).toBe("snow");
    expect(at(night.keys, wide.w, cx + 1, cy + 2)).toBe("brick");
    // Default wooden bowl at (l.bowl, G - 3) is omitted for the milk & gingerbread plate.
    expect(at(night.keys, wide.w, wide.bowl + 2, wide.ground - 4)).not.toBe("petalC");

    const clear = paintStatic(wide, true, "clear");
    for (let x = wide.tree!.x; x < wide.tree!.x + 44; x++) {
      for (let y = 0; y < wide.ground - 18; y++) {
        if (at(night.keys, wide.w, x, y) === "snow") {
          const under = at(clear.keys, wide.w, x, y);
          expect(["g1", "g2", "g3", "g4"], `snow cell (${x},${y}) should rest on foliage`).toContain(under);
        }
      }
    }

    const day = paintStatic(wide, false, "christmas");
    expect(day.keys.some((k) => k === "sunGold")).toBe(true);
    expect(day.keys.some((k) => k === "sunPatch")).toBe(true);
    // Every daytime tree-crown snow cap has a 1-cell frostRim contrast shadow right beneath it.
    for (let x = wide.tree!.x; x < wide.tree!.x + 44; x++) {
      for (let y = 0; y < wide.ground - 18; y++) {
        if (at(day.keys, wide.w, x, y) === "snow") {
          expect(at(day.keys, wide.w, x, y + 1), `day snow cell (${x},${y}) needs frostRim under-edge`).toBe("frostRim");
        }
      }
    }
  });

  it("keeps 煤球's ears and body completely clear of the 12 × 6 Santa pom-pom cap across every pose and direction", () => {
    const poses = Object.keys(POSES) as Pose[];
    for (const pose of poses) {
      for (const flip of [false, true]) {
        const catCells = new Set(
          POSES[pose].map(([x, y]) => `${flip ? 15 - x : x},${y}`),
        );
        const top = SANTA_CAP_TOP[pose];
        for (const [cx, cy] of SANTA_CAP) {
          const px = 2 + (flip ? 11 - cx : cx);
          const py = top + cy;
          expect(catCells.has(`${px},${py}`), `pose=${pose} flip=${flip} cell=${px},${py}`).toBe(false);
        }
      }
    }
  });

  it("hangs the holly door wreath above the cat flap so the doorway flap stays unobstructed", () => {
    const wreath = wreathBox(wide);
    const catFlapTop = wide.ground - 5;
    expect(wreath.y + wreath.h - 1).toBeLessThan(catFlapTop);
    expect(wreath.x).toBe(wide.house.x + PEAK - 4);
  });

  it("moves the topper star to the roof peak and hangs the stocking at hx - 13 below 180 cells without overlapping milk", () => {
    const starWide = treeStarBox(wide);
    const starNarrow = treeStarBox(narrow);
    expect(starWide.x).toBe(20);
    expect(starNarrow.x).toBe(narrow.house.x + PEAK - 4);
    expect(starNarrow.y).toBe(narrow.ground - ROOF_TOP - 8);

    const stockNarrow = stockingBox(narrow, true);
    expect(stockNarrow.x).toBe(Math.max(2, narrow.house.x - 13));

    const milkNarrow = milkPlateBox(narrow);
    expect(stockNarrow.x + stockNarrow.w).toBeLessThanOrEqual(milkNarrow.x);
  });

  it("reveals the green ribbon gift box & candy cane in the stocking when lit, and caps sleighs at 1 active flight", () => {
    const unlit = christmasDecor(wide, true, 0.5, { lit: false, sleigh: null });
    const lit = christmasDecor(wide, true, 0.5, { lit: true, sleigh: null });
    expect(lit.length).toBeGreaterThan(unlit.length);

    const first = launchSleigh(null, wide, 140, 14, 2);
    expect(launchSleigh(first, wide, 90, 12, 3)).toBe(first);
    const afterExpiry = launchSleigh(first, wide, 90, 12, 2 + SLEIGH_FOR + 0.1);
    expect(afterExpiry).not.toBe(first);

    const midFlight = sleighFrame(first, 2.8);
    expect(midFlight.some(([, , k]) => k === "starGold")).toBe(true);
    expect(midFlight.some(([, , k]) => k === "hollyHi")).toBe(true); // 1-px Rudolph red nose
    expect(sleighFrame(first, 2 + SLEIGH_FOR + 0.2)).toEqual([]);
  });

  it("renders 3 static crystal snowflakes in reduced motion and uses only defined dark/light palette keys", () => {
    const stillSnow = christmasSnow(wide, true, 0, true);
    const movingSnow = christmasSnow(wide, true, 1.4, false);
    expect(stillSnow.length).toBeGreaterThanOrEqual(15);
    expect(movingSnow.length).toBeGreaterThan(stillSnow.length);

    const sleigh = launchSleigh(null, wide, 130, 15, 1);
    const all = [
      ...SANTA_CAP,
      ...CANDY_CANE_CHARM,
      ...christmasDecor(wide, true, 1.3, { lit: true, sleigh }),
      ...christmasDecor(wide, false, 1.3, { lit: false, sleigh }),
      ...christmasDecor(narrow, true, 0, { lit: true, sleigh }, true),
      ...stillSnow,
      ...movingSnow,
    ];
    for (const [, , key] of all) {
      expect(PALETTES.dark, `dark.${key}`).toHaveProperty(key);
      expect(PALETTES.light, `light.${key}`).toHaveProperty(key);
    }
  });
});
