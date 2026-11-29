import { describe, expect, it } from "vitest";
import { PALETTES } from "./palette";
import { layout, PEAK, paintStatic, sunAltitude } from "./scene";
import {
  awakeningDecor,
  burrowBox,
  carouselLanternBox,
  KOI_LANTERN_FOR,
  LANTERN_COLLAR,
  lanternDecor,
  launchKoiLantern,
  launchSpringBolt,
  launchSwallows,
  lotusCandleBox,
  orioleBox,
  PEACH_COLLAR,
  PEAR_TOKEN,
  pearDishBox,
  qingmingDecor,
  qingmingMist,
  QINGTUAN_TOKEN,
  qingtuanDishBox,
  quietLanternBox,
  rabbitLanternBox,
  riddleLanternBox,
  SPRING_BOLT_COOLDOWN,
  SPRING_BOLT_FOR,
  SWALLOWS_FOR,
  thunderCloudBox,
  treeSwingBox,
  WILLOW_COLLAR,
  YUANXIAO_TOKEN,
} from "./spring-festivals";
import { sceneSpots, weather } from "./themes";

const wide = layout(222, 74);
const narrow = layout(140, 74);

describe("Lantern Festival, Awakening of Insects, and Qingming themes", () => {
  it("completes the seasonal daytime sun altitude arc from Rain Water through Qingming", () => {
    expect(sunAltitude("rain-water")).toBe(14);
    expect(sunAltitude("lantern")).toBe(14);
    expect(sunAltitude("awakening-of-insects")).toBe(12);
    expect(sunAltitude("qingming")).toBe(11);
  });

  it("restores the full moon (7 maria) on Lantern Festival night, keeps doorway 春联 clear of cat flap, and sweeps scraps clean", () => {
    // Even if passed a waning crescent phase, 正月十五 renders the full moon with 7 maria cells.
    const lanternNight = paintStatic(wide, true, "lantern", "waningCrescent");
    const moonMaria = lanternNight.keys.filter((k) => k === "moon2");
    expect(moonMaria).toHaveLength(7);
    expect(lanternNight.keys.some((k) => k === "moon")).toBe(true);

    const peak = wide.house.x + PEAK;
    const G = wide.ground;
    const at = (x: number, y: number) => lanternNight.keys[y * wide.w + x];
    // 春联 & 倒福 remain from 除夕/初一 while the cat flap (G - 5 .. G - 2) stays open.
    expect(at(peak, G - 15)).toBe("gold");
    expect(at(peak, G - 8)).toBe("gold");
    expect(at(peak, G - 3)).toBe("door");

    // Lawn is swept clean of red firecracker scraps.
    const soilScraps = lanternNight.keys
      .slice(G * wide.w)
      .filter((k) => k === "red" || k === "redDark" || k === "lionRed");
    expect(soilScraps).toEqual([]);
  });

  it("rolls the Lantern Festival wheeled rabbit lantern left and glides at most one koi lantern toward the full moon", () => {
    const rest = rabbitLanternBox(wide, false);
    const pulled = rabbitLanternBox(wide, true);
    expect(pulled.x).toBe(rest.x - 16);
    expect(pulled.y).toBe(rest.y);

    const k1 = launchKoiLantern(null, wide, 90, 15, 2);
    expect(launchKoiLantern(k1, wide, 50, 12, 3)).toBe(k1);
    expect(launchKoiLantern(k1, wide, 50, 12, 2 + KOI_LANTERN_FOR + 0.5)).not.toBe(k1);

    const early = lanternDecor(wide, true, 2.2, { pulled: false, koi: k1 });
    const late = lanternDecor(wide, true, 3.8, { pulled: false, koi: k1 });
    const meanKoiX = (dots: typeof early) => {
      const skyDots = dots.filter(([, y]) => y >= 8 && y <= 32);
      return skyDots.reduce((sum, [x]) => sum + x, 0) / skyDots.length;
    };
    expect(meanKoiX(late)).toBeGreaterThan(meanKoiX(early));
  });

  it("keeps Awakening of Insects distinct from WMO storm: open moon, free 煤球, no sky flash, and 3 s thunderbolt cooldown", () => {
    const { keys } = paintStatic(wide, true, "awakening-of-insects");
    expect(keys.some((k) => k === "moon" || k === "moon2")).toBe(true);
    expect(keys.some((k) => k === "deck" || k === "puddle")).toBe(false);
    expect(sceneSpots(wide, "awakening-of-insects")).toEqual(wide.spots);
    expect(weather(wide, "awakening-of-insects", true, 3).flash).toBe(false);

    const b1 = launchSpringBolt(null, 5);
    expect(launchSpringBolt(b1, 5 + 1.0)).toBe(b1);
    expect(launchSpringBolt(b1, 5 + SPRING_BOLT_COOLDOWN + 0.1)).not.toBe(b1);

    // Active bolt emits thunderCore pixels within SPRING_BOLT_FOR, then fades out cleanly.
    const during = awakeningDecor(wide, true, 5.1, { bugsAwake: true, chirpUntil: 0, bolt: b1, petals: [] });
    const after = awakeningDecor(wide, true, 5 + SPRING_BOLT_FOR + 0.2, {
      bugsAwake: true,
      chirpUntil: 0,
      bolt: b1,
      petals: [],
    });
    expect(during.some(([, , k]) => k === "thunderCore")).toBe(true);
    expect(after.some(([, , k]) => k === "thunderCore")).toBe(false);
  });

  it("keeps Qingming doorway willow sprigs outside peak ± 4, mist whisper-light, and at most one swallow pair gliding east-to-west", () => {
    const { keys } = paintStatic(wide, true, "qingming");
    const peak = wide.house.x + PEAK;
    const G = wide.ground;
    const at = (x: number, y: number) => keys[y * wide.w + x];
    // Willow sprigs flank the doorway at peak ± 5..6, leaving peak - 4 .. peak + 4 & cat flap clear.
    expect(at(peak - 5, G - 13)).toBe("mugwort");
    expect(at(peak + 5, G - 13)).toBe("mugwort");
    expect(at(peak, G - 3)).toBe("door");
    expect(keys.some((k) => k === "moon" || k === "moon2")).toBe(true);
    expect(keys.some((k) => k === "deck" || k === "puddle")).toBe(false);

    const mist = qingmingMist(wide, 1.5);
    expect(mist.length).toBeGreaterThan(0);
    expect(mist.length).toBeLessThanOrEqual(14);

    const s1 = launchSwallows(null, wide, 150, 15, 2);
    expect(launchSwallows(s1, wide, 120, 14, 2.5)).toBe(s1);
    expect(launchSwallows(s1, wide, 120, 14, 2 + SWALLOWS_FOR + 0.5)).not.toBe(s1);

    const early = qingmingDecor(wide, true, 2.2, { lanternWarm: false, swingBorn: null, swallows: s1, petals: [] });
    const late = qingmingDecor(wide, true, 3.2, { lanternWarm: false, swingBorn: null, swallows: s1, petals: [] });
    const meanSwallowX = (dots: typeof early) => {
      const skyDots = dots.filter(([, y, k]) => y < 32 && (k === "swallowWing" || k === "swallowHi"));
      return skyDots.reduce((sum, [x]) => sum + x, 0) / skyDots.length;
    };
    expect(meanSwallowX(late)).toBeLessThan(meanSwallowX(early));
  });

  it("provides reachable narrow-screen fallbacks (< 180 cells) for all three themes", () => {
    expect(narrow.tree).toBeNull();
    // Lantern Festival
    expect(rabbitLanternBox(narrow, false).x).toBe(Math.max(2, narrow.house.x - 24));
    expect(riddleLanternBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(lotusCandleBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(carouselLanternBox(narrow)).toBeNull();
    // Awakening of Insects
    expect(orioleBox(narrow).x).toBe(Math.max(2, narrow.house.x - 6));
    expect(burrowBox(narrow).x).toBe(Math.max(2, narrow.house.x - 24));
    expect(pearDishBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(thunderCloudBox(narrow).x).toBeGreaterThanOrEqual(2);
    // Qingming
    expect(quietLanternBox(narrow).x).toBe(Math.max(2, narrow.house.x - 24));
    expect(qingtuanDishBox(narrow).x).toBeGreaterThanOrEqual(2);
    expect(treeSwingBox(narrow)).toBeNull();
  });

  it("uses only defined palette keys across all sprites, wearables, tokens, and dynamic decorations", () => {
    const koi = launchKoiLantern(null, wide, 94, 15, 1);
    const bolt = launchSpringBolt(null, 1);
    const swallows = launchSwallows(null, wide, 140, 15, 1);
    const all = [
      ...LANTERN_COLLAR,
      ...YUANXIAO_TOKEN,
      ...PEACH_COLLAR,
      ...PEAR_TOKEN,
      ...WILLOW_COLLAR,
      ...QINGTUAN_TOKEN,
      ...lanternDecor(wide, true, 1.5, { pulled: true, koi }),
      ...lanternDecor(narrow, false, 1.5, { pulled: false, koi: null }),
      ...awakeningDecor(wide, true, 1.1, {
        bugsAwake: true,
        chirpUntil: 1.5,
        bolt,
        petals: [{ x: 34, y: 46, born: 1.0 }],
      }),
      ...awakeningDecor(narrow, false, 1.1, { bugsAwake: false, chirpUntil: 0, bolt, petals: [] }),
      ...qingmingDecor(wide, true, 1.5, {
        lanternWarm: true,
        swingBorn: 1.0,
        swallows,
        petals: [{ x: 36, y: 46, born: 1.0 }],
      }),
      ...qingmingDecor(narrow, false, 1.5, { lanternWarm: false, swingBorn: null, swallows, petals: [] }),
      ...qingmingMist(wide, 1.5),
    ];
    for (const [, , key] of all) {
      expect(PALETTES.dark, `dark ${key}`).toHaveProperty(key);
      expect(PALETTES.light, `light ${key}`).toHaveProperty(key);
    }
  });
});
