import { describe, expect, it } from "vitest";
import { PALETTES } from "./palette";
import { layout, paintStatic, sunAltitude } from "./scene";
import {
  APRICOT_BLOSSOM_TOKEN,
  bambooShootsBox,
  dumplingPlatterBox,
  EVE_SCARF,
  eveCrackerBox,
  eveCrackers,
  FUDAI_TOKEN,
  kumquatPotBox,
  launchEastBreeze,
  launchSkyLantern,
  launchWildGeese,
  LION_HOOD,
  LOTUS_CAPE,
  lunarNewYearDecor,
  MAX_SKY_LANTERNS,
  newYearsEveDecor,
  paperUmbrellaBox,
  rainBasinBox,
  rainWaterDecor,
  rainWaterMist,
  SPRING_COLLAR,
  SPRING_ROLL_TOKEN,
  springOxBox,
  startOfSpringDecor,
  swallowKiteBox,
  YASUI_HONGBAO_TOKEN,
} from "./spring-terms";
import { sceneSpots } from "./themes";

const wide = layout(222, 74);
const narrow = layout(140, 74);

describe("early-spring solar terms & lunar new year split", () => {
  it("climbs the daytime sun step by step from Major Cold through Start of Spring, Eve/New Year and Rain Water", () => {
    expect(sunAltitude("major-cold")).toBe(18);
    expect(sunAltitude("start-of-spring")).toBe(16);
    expect(sunAltitude("new-years-eve")).toBe(15);
    expect(sunAltitude("spring")).toBe(15);
    expect(sunAltitude("rain-water")).toBe(14);
  });

  it("keeps the sky open (no WMO rain cloud deck or puddles) in Start of Spring and Rain Water, and lets 煤球 roam freely", () => {
    for (const scene of ["start-of-spring", "rain-water"] as const) {
      const { keys } = paintStatic(wide, true, scene);
      expect(keys.some((k) => k === "moon" || k === "moon2")).toBe(true);
      expect(keys.some((k) => k === "deck" || k === "puddle")).toBe(false);
      expect(sceneSpots(wide, scene)).toEqual(wide.spots);
    }
  });

  it("separates 除夕 daytime (spotless lawn, intact 鞭炮) from 新年 初一 (unswept 满地红 scraps & spent cord stub)", () => {
    const eveDay = paintStatic(wide, false, "new-years-eve");
    // Pre-midnight lawn on 除夕 has zero red scraps in the soil rows.
    const soilScraps = (keys: typeof eveDay.keys) =>
      keys.slice(wide.ground * wide.w).filter((k) => k === "red" || k === "redDark" || k === "lionRed");
    expect(soilScraps(eveDay.keys)).toEqual([]);
    expect(eveCrackers(wide, 0).length).toBeGreaterThan(20);

    // 初一 keeps unswept red confetti across both night and day (初一不动帚) plus the spent cord stub on the tree.
    const nyNight = paintStatic(wide, true, "spring");
    const nyDay = paintStatic(wide, false, "spring");
    expect(soilScraps(nyNight.keys).length).toBeGreaterThan(4);
    expect(soilScraps(nyDay.keys).length).toBeGreaterThan(4);
    expect(nyNight.keys[(wide.ground - 16) * wide.w + wide.tree!.x + 29]).toBe("wood3");
  });

  it("leans Start of Spring willow strands and east-wind breeze trails right-to-left (东风解冻)", () => {
    const lowKite = swallowKiteBox(wide, false);
    const highKite = swallowKiteBox(wide, true);
    expect(highKite.y).toBeLessThan(lowKite.y);
    expect(highKite.x).toBeLessThanOrEqual(lowKite.x);

    const b0 = launchEastBreeze(null, wide, 140, 22, 2);
    // Active breeze ignores overlapping click until finished.
    expect(launchEastBreeze(b0, wide, 90, 18, 2.4)).toBe(b0);
    const early = startOfSpringDecor(wide, true, 2.1, {
      kiteLofted: false,
      kiteBorn: null,
      oxSprouted: false,
      oxNodUntil: 0,
      breeze: b0,
    });
    const late = startOfSpringDecor(wide, true, 2.8, {
      kiteLofted: false,
      kiteBorn: null,
      oxSprouted: false,
      oxNodUntil: 0,
      breeze: b0,
    });
    const meanBreezeX = (dots: typeof early) => {
      const skyDots = dots.filter(([, y]) => y >= 18 && y <= 30);
      return skyDots.reduce((sum, [x]) => sum + x, 0) / skyDots.length;
    };
    expect(meanBreezeX(late)).toBeLessThan(meanBreezeX(early));
  });

  it("caps Lunar New Year 祈福孔明灯 at 3 active lanterns and lifts them upward over time", () => {
    let list = launchSkyLantern([], wide, 80, 28, 1);
    list = launchSkyLantern(list, wide, 120, 30, 1.2);
    list = launchSkyLantern(list, wide, 150, 26, 1.4);
    list = launchSkyLantern(list, wide, 100, 24, 1.6);
    expect(list).toHaveLength(MAX_SKY_LANTERNS);

    const d1 = lunarNewYearDecor(wide, true, 2.0, { lanterns: [list[0]], potSwayUntil: 0 });
    const d2 = lunarNewYearDecor(wide, true, 5.0, { lanterns: [list[0]], potSwayUntil: 0 });
    const minLanternY = (dots: typeof d1) => Math.min(...dots.filter(([, y]) => y < 40).map(([, y]) => y));
    expect(minLanternY(d2)).toBeLessThan(minLanternY(d1));
  });

  it("aligns Rain Water 听雨青瓷钵 column 7 under the left eave tip and allows at most one wild-geese flock", () => {
    const basin = rainBasinBox(wide);
    expect(basin.x + 7).toBe(wide.house.x);
    expect(rainBasinBox(narrow).x + 7).toBe(narrow.house.x);

    const g1 = launchWildGeese(null, wide, 90, 18, 4);
    expect(launchWildGeese(g1, wide, 60, 14, 5)).toBe(g1);
    expect(launchWildGeese(g1, wide, 60, 14, 9)).not.toBe(g1);

    // Mist stays whisper-light compared with heavy WMO rain (> 40 drops).
    const mist = rainWaterMist(wide, 1.5);
    expect(mist.length).toBeGreaterThan(0);
    expect(mist.length).toBeLessThanOrEqual(30);
  });

  it("provides reachable narrow-screen fallbacks (< 180 cells) for all four themes", () => {
    expect(narrow.tree).toBeNull();
    expect(swallowKiteBox(narrow, false).x).toBeGreaterThanOrEqual(2);
    expect(springOxBox(narrow).x).toBe(Math.max(2, narrow.house.x - 28));
    expect(eveCrackerBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(eveCrackers(narrow, 0).length).toBeGreaterThan(10);
    expect(dumplingPlatterBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(kumquatPotBox(narrow).x).toBe(Math.max(2, narrow.house.x - 13));
    expect(paperUmbrellaBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(bambooShootsBox(narrow).x).toBeGreaterThanOrEqual(2);
  });

  it("uses only defined palette keys across all sprites, wearables, tokens, and dynamic decorations", () => {
    const breeze = launchEastBreeze(null, wide, 130, 22, 1);
    const lanterns = launchSkyLantern([], wide, 110, 26, 1);
    const geese = launchWildGeese(null, wide, 95, 18, 1);
    const all = [
      ...SPRING_COLLAR,
      ...SPRING_ROLL_TOKEN,
      ...EVE_SCARF,
      ...YASUI_HONGBAO_TOKEN,
      ...LION_HOOD,
      ...FUDAI_TOKEN,
      ...LOTUS_CAPE,
      ...APRICOT_BLOSSOM_TOKEN,
      ...startOfSpringDecor(wide, true, 1.3, { kiteLofted: true, kiteBorn: 1.0, oxSprouted: true, oxNodUntil: 1.5, breeze }),
      ...startOfSpringDecor(wide, false, 1.3, { kiteLofted: false, kiteBorn: null, oxSprouted: false, oxNodUntil: 0, breeze: null }),
      ...newYearsEveDecor(wide, true, 1.3, { popped: 2, platterWarm: true }),
      ...newYearsEveDecor(narrow, false, 1.3, { popped: 0, platterWarm: false }),
      ...lunarNewYearDecor(wide, true, 2.0, { lanterns, potSwayUntil: 2.2 }),
      ...lunarNewYearDecor(wide, false, 2.0, { lanterns: [], potSwayUntil: 0 }),
      ...rainWaterMist(wide, 1.3),
      ...rainWaterDecor(wide, true, 1.3, { sprouted: true, twirlBorn: 1.0, geese }),
      ...rainWaterDecor(wide, false, 1.3, { sprouted: false, twirlBorn: null, geese }),
    ];
    for (const [, , key] of all) {
      expect(PALETTES.dark, `dark ${key}`).toHaveProperty(key);
      expect(PALETTES.light, `light ${key}`).toHaveProperty(key);
    }
  });
});
