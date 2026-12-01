// Syncs Meiqiu's seasonal / festival outfit from the top GardenBanner onto the right-rail
// and footer DOM sprites, reusing the exact garden pixel art and palettes.
import { SANTA_CAP, SANTA_CAP_TOP } from "./garden/christmas";
import { HAT_TOP, WITCH_HAT } from "./garden/halloween";
import { PARTY_HAT, PARTY_HAT_TOP } from "./garden/new-year";
import { PALETTES, type Key } from "./garden/palette";
import type { SceneName } from "./garden/themes";

export type OutfitTheme = "dark" | "light";
import {
  LANTERN_COLLAR,
  LANTERN_COLLAR_ROW,
  PEACH_COLLAR,
  PEACH_COLLAR_ROW,
  WILLOW_COLLAR,
  WILLOW_COLLAR_ROW,
} from "./garden/spring-festivals";
import {
  EVE_SCARF,
  EVE_SCARF_ROW,
  LION_COLLAR,
  LION_COLLAR_ROW,
  LION_HOOD,
  LION_HOOD_TOP,
  LOTUS_CAPE,
  LOTUS_CAPE_ROW,
  SPRING_COLLAR,
  SPRING_COLLAR_ROW,
} from "./garden/spring-terms";
import type { Pixel } from "./garden/sprites";
import {
  CAP_TOP,
  CAPELET_ROW,
  EARMUFF_TOP,
  FLEECE_CAPELET,
  KNIT_CAP,
  PLAID_SCARF,
  PLAID_SCARF_ROW,
  PLUSH_EARMUFFS,
  QUILTED_VEST,
  VEST_ROW,
} from "./garden/winter-terms";
import { POSES, PX, type PoseName } from "./meiqiu";

interface OutfitLayer {
  kind: "head" | "neck";
  pixels: Pixel[];
  /** Horizontal offset relative to garden's idle cat origin (x = 0). */
  ox: number;
  /** Vertical offset relative to garden's idle cat origin (y = 0, ears at y = 2, cheeks at y = 8). */
  oy: number;
}

const SCENE_OUTFITS: Partial<Record<SceneName, OutfitLayer[]>> = {
  "start-of-spring": [{ kind: "neck", pixels: SPRING_COLLAR, ox: 1, oy: SPRING_COLLAR_ROW.idle }],
  "new-years-eve": [{ kind: "neck", pixels: EVE_SCARF, ox: 1, oy: EVE_SCARF_ROW.idle }],
  spring: [
    { kind: "head", pixels: LION_HOOD, ox: 0, oy: LION_HOOD_TOP.idle },
    { kind: "neck", pixels: LION_COLLAR, ox: 1, oy: LION_COLLAR_ROW.idle },
  ],
  "rain-water": [{ kind: "neck", pixels: LOTUS_CAPE, ox: 0, oy: LOTUS_CAPE_ROW.idle }],
  lantern: [{ kind: "neck", pixels: LANTERN_COLLAR, ox: 1, oy: LANTERN_COLLAR_ROW.idle }],
  "awakening-of-insects": [{ kind: "neck", pixels: PEACH_COLLAR, ox: 1, oy: PEACH_COLLAR_ROW.idle }],
  qingming: [{ kind: "neck", pixels: WILLOW_COLLAR, ox: 1, oy: WILLOW_COLLAR_ROW.idle }],
  halloween: [{ kind: "head", pixels: WITCH_HAT, ox: 2, oy: HAT_TOP.idle }],
  "minor-snow": [{ kind: "neck", pixels: PLAID_SCARF, ox: 1, oy: PLAID_SCARF_ROW.idle }],
  "major-snow": [{ kind: "head", pixels: PLUSH_EARMUFFS, ox: 0, oy: EARMUFF_TOP.idle }],
  "winter-solstice": [{ kind: "head", pixels: KNIT_CAP, ox: 1, oy: CAP_TOP.idle }],
  "new-year": [{ kind: "head", pixels: PARTY_HAT, ox: 2, oy: PARTY_HAT_TOP.idle }],
  christmas: [{ kind: "head", pixels: SANTA_CAP, ox: 2, oy: SANTA_CAP_TOP.idle }],
  "minor-cold": [{ kind: "neck", pixels: FLEECE_CAPELET, ox: 0, oy: CAPELET_ROW.idle }],
  "major-cold": [{ kind: "neck", pixels: QUILTED_VEST, ox: 1, oy: VEST_ROW.idle }],
};

interface PoseAnchor {
  /** Horizontal shift from garden idle (body x=1..12) to this pose's body left edge. */
  dx: number;
  /** Vertical shift for headwear relative to garden idle (ears at y=2). */
  headDy: number;
  /** Vertical shift for neckwear relative to garden idle (cheeks at y=8, neck at y=9). */
  neckDy: number;
}

const SIT_ANCHOR: PoseAnchor = { dx: 0, headDy: -2, neckDy: -2 };
const PROFILE_ANCHOR: PoseAnchor = { dx: -1, headDy: -2, neckDy: -3 };
const SLEEP_ANCHOR: PoseAnchor = { dx: 0, headDy: -2, neckDy: -3 };
const ALERT_ANCHOR: PoseAnchor = { dx: 0, headDy: -2, neckDy: 0 };

const POSE_ANCHORS: Partial<Record<PoseName, PoseAnchor>> = {
  sit: SIT_ANCHOR,
  sitL: SIT_ANCHOR,
  sitU: SIT_ANCHOR,
  purr: SIT_ANCHOR,
  yawn: SIT_ANCHOR,
  lick: SIT_ANCHOR,
  swat: SIT_ANCHOR,
  yarnReach: SIT_ANCHOR,
  eat: { dx: 0, headDy: -1, neckDy: -1 },
  lie: SIT_ANCHOR,
  sleep: SLEEP_ANCHOR,
  twitch: { dx: 0, headDy: -1, neckDy: -2 },
  stretch: { dx: 0, headDy: -1, neckDy: -3 },
  crouch: { dx: -1, headDy: -2, neckDy: -3 },
  walk: PROFILE_ANCHOR,
  run: PROFILE_ANCHOR,
  skid: PROFILE_ANCHOR,
  pounce: PROFILE_ANCHOR,
  shock: ALERT_ANCHOR,
  angry: ALERT_ANCHOR,
  reach: { dx: 0, headDy: 3, neckDy: 3 },
  // 18-wide Option B koala pole poses (body at x=3..14 -> dx=+2 relative to garden idle x=1..12)
  poleHold: { dx: 2, headDy: -1, neckDy: -2 },
  poleSlide: { dx: 2, headDy: 0, neckDy: -2 },
  poleFast: { dx: 2, headDy: 1, neckDy: -2 },
  poleClimb: { dx: 2, headDy: -1, neckDy: -2 },
  poleBrake: { dx: 2, headDy: -2, neckDy: -3 },
  poleNap: { dx: 2, headDy: -2, neckDy: -4 },
};

/** Whether a GardenBanner scene dresses Meiqiu in a seasonal outfit. */
export function hasSceneOutfit(scene: SceneName): boolean {
  return Boolean(SCENE_OUTFITS[scene]?.length);
}

/**
 * Render an SVG overlay for Meiqiu's current banner outfit aligned to the given DOM pose.
 * Returns an empty string when the scene has no outfit or the pose is not a cat body (e.g. ball/fish).
 */
export function outfitSvg(scene: SceneName, theme: OutfitTheme, pose: PoseName): string {
  const layers = SCENE_OUTFITS[scene];
  const anchor = POSE_ANCHORS[pose];
  if (!layers?.length || !anchor) return "";

  const frame = POSES[pose].frames[0];
  const w = frame[0].length;
  const h = frame.length;
  const palette = PALETTES[theme];
  const paths: Partial<Record<Key, string[]>> = {};

  for (const layer of layers) {
    const dy = layer.kind === "head" ? anchor.headDy : anchor.neckDy;
    for (const [x, y, key] of layer.pixels) {
      const px = x + layer.ox + anchor.dx;
      const py = y + layer.oy + dy;
      (paths[key] ??= []).push(`M${px} ${py}h1v1h-1z`);
    }
  }

  const body = (Object.entries(paths) as [Key, string[]][])
    .map(([key, d]) => `<path fill="${palette[key]}" d="${d.join("")}"/>`)
    .join("");

  return `<svg viewBox="0 0 ${w} ${h}" width="${w * PX}" height="${h * PX}" shape-rendering="crispEdges" style="overflow:visible" aria-hidden="true">${body}</svg>`;
}
