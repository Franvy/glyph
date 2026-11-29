import { hash, ROOF_TOP, WALL, type Layout } from "./scene";
import type { Key } from "./palette";
import type { Pixel, Pose } from "./sprites";
import type { Box } from "./winter-terms";

// Paper: "Banner · 煤球的花园" — 立春 (NSW-0), 除夕 (O69-0), 新年 (OIE-0), 雨水 (OUL-0).
// Every sprite and coordinate snaps to integer 3 px grid cells.

const rects = (specs: readonly [x: number, y: number, w: number, h: number, key: Key][]): Pixel[] => {
  const out: Pixel[] = [];
  for (const [x, y, w, h, key] of specs) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) out.push([x + dx, y + dy, key]);
    }
  }
  return out;
};

// ============================================================================
// 立春 · Start of Spring ("start-of-spring")
// ============================================================================

export const SPRING_COLLAR_ROW: Record<Pose, number> = {
  idle: 9,
  blink: 9,
  walk1: 9,
  walk2: 9,
  happy: 9,
  alert: 10,
  sleep: 10,
};

/** 12 × 4新绿柳芽领巾: woven willow-green collar with twin sprouting buds and gold clasp. */
export const SPRING_COLLAR: Pixel[] = rects([
  [3, 0, 1, 1, "willowHi"],
  [6, 0, 1, 1, "willowHi"],
  [1, 1, 10, 1, "willowStem"],
  [2, 1, 2, 1, "willowBud"],
  [6, 1, 2, 1, "willowBud"],
  [9, 1, 1, 1, "willowBud"],
  [4, 2, 2, 1, "gold"],
  [6, 2, 1, 1, "willowBud"],
  [5, 3, 1, 1, "willowHi"],
]);

/** 9 × 9 咬春春卷 token: crisp golden spring roll sliced diagonally to show green sprouts. */
export const SPRING_ROLL_TOKEN: Pixel[] = rects([
  [3, 0, 1, 1, "zz"],
  [6, 1, 1, 1, "snow"],
  [5, 2, 2, 1, "willowHi"],
  [6, 3, 2, 1, "willowBud"],
  [4, 3, 2, 2, "rollGold"],
  [3, 4, 3, 2, "rollGold"],
  [2, 5, 3, 2, "rollGold"],
  [1, 6, 3, 2, "rollShade"],
  [4, 3, 1, 1, "cream"],
  [3, 5, 1, 1, "cream"],
  [5, 5, 1, 1, "rollShade"],
]);

/** 13 × 12 沙燕纸鸢: Beijing swallow kite in coral-vermilion, celadon, and bamboo ribs. */
const SWALLOW_KITE: Pixel[] = rects([
  [5, 0, 3, 1, "kiteCoral"],
  [4, 1, 5, 1, "kiteRib"],
  [4, 1, 1, 1, "ink"],
  [8, 1, 1, 1, "ink"],
  [1, 2, 11, 2, "kiteCoral"],
  [0, 3, 2, 2, "kiteCoral"],
  [11, 3, 2, 2, "kiteCoral"],
  [2, 2, 2, 1, "gold"],
  [9, 2, 2, 1, "gold"],
  [4, 2, 5, 3, "willowBud"],
  [6, 1, 1, 6, "kiteRib"],
  [2, 3, 9, 1, "kiteRib"],
  [4, 5, 5, 2, "kiteCoral"],
  [5, 6, 3, 1, "kiteRib"],
  [3, 7, 2, 2, "kiteCoral"],
  [8, 7, 2, 2, "kiteCoral"],
  [2, 9, 2, 2, "kiteCoral"],
  [9, 9, 2, 2, "kiteCoral"],
  [1, 11, 1, 1, "kiteRib"],
  [11, 11, 1, 1, "kiteRib"],
]);

/** 12 × 9 鞭春泥牛: folk terracotta spring ox with golden horns and festive red saddle cloth. */
const CLAY_SPRING_OX: Pixel[] = rects([
  [1, 0, 1, 1, "gold"],
  [4, 0, 1, 1, "gold"],
  [1, 1, 4, 1, "gold"],
  [0, 2, 5, 3, "oxClay"],
  [1, 3, 1, 1, "ink"],
  [0, 4, 2, 1, "oxShade"],
  [4, 3, 7, 4, "oxClay"],
  [5, 3, 4, 2, "red"],
  [6, 3, 2, 1, "gold"],
  [4, 6, 7, 1, "oxShade"],
  [11, 4, 1, 2, "oxShade"],
  [4, 7, 1, 2, "oxShade"],
  [6, 7, 1, 2, "oxClay"],
  [8, 7, 1, 2, "oxShade"],
  [10, 7, 1, 2, "oxClay"],
]);

/** 11 × 6 咬春春盘: celadon platter with golden spring rolls, red radish slices, and chives. */
const SPRING_PLATE: Pixel[] = rects([
  [2, 2, 3, 2, "rollGold"],
  [2, 2, 1, 1, "cream"],
  [4, 3, 1, 1, "rollShade"],
  [5, 1, 2, 2, "radish"],
  [5, 1, 1, 1, "apricotHi"],
  [7, 2, 2, 2, "willowBud"],
  [8, 1, 1, 1, "willowHi"],
  [1, 4, 9, 1, "celadonHi"],
  [2, 5, 7, 1, "celadonDark"],
]);

export const EAST_BREEZE_FOR = 1.4;

export interface EastBreeze {
  x: number;
  y: number;
  born: number;
}

function kiteAnchor(l: Layout): { x: number; y: number } {
  if (l.fence) return { x: l.fence.x + l.fence.w - 5, y: l.ground - 12 };
  return { x: Math.max(18, l.house.x - 52), y: l.ground - 12 };
}

export function swallowKiteBox(l: Layout, lofted: boolean): Box {
  const anchor = kiteAnchor(l);
  const x = Math.max(2, anchor.x - (lofted ? 18 : 14));
  const y = l.ground - (lofted ? 43 : 33);
  return { x, y, w: 13, h: 12 };
}

export function springOxBox(l: Layout): Box {
  const x = l.fence ? l.fence.x + l.fence.w + 8 : Math.max(2, l.house.x - 28);
  return { x, y: l.ground - 9, w: 12, h: 9 };
}

export function springPlateBox(l: Layout): Box {
  return { x: Math.max(2, l.bowl - 2), y: l.ground - 6, w: 11, h: 6 };
}

export function launchEastBreeze(
  current: EastBreeze | null,
  l: Layout,
  x: number,
  y: number,
  t: number,
): EastBreeze {
  if (current && t - current.born < EAST_BREEZE_FOR) return current;
  return {
    x: Math.max(24, Math.min(l.w - 6, Math.round(x))),
    y: Math.max(6, Math.min(l.ground - 22, Math.round(y))),
    born: t,
  };
}

export function startOfSpringDecor(
  l: Layout,
  _night: boolean,
  t: number,
  state: {
    kiteLofted: boolean;
    kiteBorn: number | null;
    oxSprouted: boolean;
    oxNodUntil: number;
    breeze: EastBreeze | null;
  },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };

  // 1. 垂柳新芽 (east-wind-leaning willow strands on the right tree canopy).
  if (l.tree) {
    const strands: readonly [dx: number, topDy: number, len: number][] = [
      [31, 29, 12],
      [35, 31, 14],
      [39, 28, 13],
      [43, 26, 11],
      [47, 24, 9],
    ];
    strands.forEach(([dx, topDy, len], idx) => {
      const sway = still ? 0 : Math.sin(t * 1.8 + idx * 0.9) > 0.35 ? -1 : 0;
      const sx = l.tree!.x + dx;
      const sy = l.ground - topDy;
      for (let j = 0; j < len; j++) {
        // East wind (东风) leans strands gently right-to-left as they hang down.
        const lean = -Math.floor(j / 4) + (j > len - 4 ? sway : 0);
        const x = sx + lean;
        const y = sy + j;
        out.push([x, y, "willowStem"]);
        if (j >= 2 && j % 3 === 0) {
          out.push([x - 1, y, j === len - 1 ? "willowHi" : "willowBud"]);
        }
      }
    });
  }

  // 2. 沙燕纸鸢 + diagonal kite tether to fence/post.
  const anchor = kiteAnchor(l);
  const baseKite = swallowKiteBox(l, state.kiteLofted);
  const bob = !still && state.kiteBorn !== null && t - state.kiteBorn < 0.8
    ? Math.round(Math.sin((t - state.kiteBorn) * 10) * 1)
    : !still
      ? (Math.sin(t * 1.6) > 0.5 ? -1 : 0)
      : 0;
  const kx = baseKite.x;
  const ky = baseKite.y + bob;
  const steps = 9;
  const fromX = kx + 6;
  const fromY = ky + 8;
  for (let s = 1; s <= steps; s++) {
    const tx = Math.round(fromX + ((anchor.x - fromX) * s) / steps);
    const ty = Math.round(fromY + ((anchor.y - fromY) * s) / steps);
    out.push([tx, ty, "kiteRib"]);
  }
  put(SWALLOW_KITE, kx, ky);

  // 3. 鞭春泥牛 + optional extra spring shoots when patted.
  const ox = springOxBox(l);
  const nod = !still && t < state.oxNodUntil ? 1 : 0;
  for (const [dx, dy, key] of CLAY_SPRING_OX) {
    out.push([ox.x + dx, ox.y + dy + (dx <= 4 ? nod : 0), key]);
  }
  if (state.oxSprouted) {
    out.push(
      [ox.x - 2, l.ground - 1, "willowStem"],
      [ox.x - 2, l.ground - 2, "willowHi"],
      [ox.x + 13, l.ground - 1, "willowStem"],
      [ox.x + 13, l.ground - 2, "willowBud"],
      [ox.x + 14, l.ground - 2, "willowHi"],
    );
  }

  // 4. 咬春春盘 by the doorstep.
  const plate = springPlateBox(l);
  put(SPRING_PLATE, plate.x, plate.y);

  // 5. 东风微拂 (east-to-west wind trail with green leaf motes).
  if (state.breeze) {
    const age = still ? 0.35 : t - state.breeze.born;
    if (age >= 0 && age < EAST_BREEZE_FOR) {
      const p = age / EAST_BREEZE_FOR;
      const bx = Math.round(state.breeze.x - p * 36);
      const by = state.breeze.y;
      const trail: readonly Pixel[] = [
        [0, -2, "willowHi"],
        [1, -2, "snow"],
        [2, -2, "snow"],
        [4, 0, "willowBud"],
        [5, 0, "snow"],
        [6, 0, "snow"],
        [7, 0, "zz"],
        [2, 2, "willowHi"],
        [3, 2, "snow"],
        [4, 2, "zz"],
      ];
      put(trail, bx, by);
    }
  }

  return out;
}

// ============================================================================
// 除夕 · New Year's Eve ("new-years-eve")
// ============================================================================

export const EVE_SCARF_ROW: Record<Pose, number> = {
  idle: 9,
  blink: 9,
  walk1: 9,
  walk2: 9,
  happy: 9,
  alert: 10,
  sleep: 10,
};

/** 12 × 4 红织锦金铃围巾: crimson brocade scarf with golden bell and side tassel. */
export const EVE_SCARF: Pixel[] = rects([
  [1, 0, 10, 1, "red"],
  [3, 0, 1, 1, "gold"],
  [8, 0, 1, 1, "gold"],
  [1, 1, 10, 1, "redDark"],
  [5, 1, 2, 1, "gold"],
  [10, 1, 1, 1, "red"],
  [5, 2, 2, 1, "brass"],
  [10, 2, 1, 1, "red"],
  [10, 3, 1, 1, "gold"],
]);

/** 9 × 9 压岁红包 token: crimson silk envelope with gold seal and festive sparkles. */
export const YASUI_HONGBAO_TOKEN: Pixel[] = rects([
  [0, 1, 1, 1, "spark"],
  [8, 2, 1, 1, "gold"],
  [2, 1, 5, 1, "redDark"],
  [2, 2, 5, 6, "red"],
  [2, 2, 1, 2, "redLit"],
  [6, 2, 1, 2, "redLit"],
  [3, 3, 3, 1, "redDark"],
  [4, 4, 1, 1, "gold"],
  [3, 5, 3, 1, "gold"],
  [4, 6, 1, 1, "brass"],
]);

export const EVE_CRACKERS = 6;

function eveCrackerOrigin(l: Layout): { x: number; y: number } {
  if (l.tree) return { x: l.tree.x + 27, y: l.ground - 17 };
  return { x: Math.max(4, l.house.x - 16), y: l.ground - 17 };
}

export function eveCrackerBox(l: Layout): Box {
  const { x, y } = eveCrackerOrigin(l);
  return { x: x - 1, y: y - 1, w: 7, h: 18 };
}

/** Intact 6-unit red & brass firecracker string (or cord stub once popped) on tree or post. */
export function eveCrackers(l: Layout, popped: number): Pixel[] {
  const { x: x0, y: y0 } = eveCrackerOrigin(l);
  const out: Pixel[] = [];
  // On narrow screens without a tree, draw a neat wooden bracket post behind the string.
  if (!l.tree) {
    for (let dy = -1; dy < 17; dy++) out.push([x0 - 2, y0 + dy, "wood2"]);
    out.push([x0 - 1, y0 - 1, "wood3"], [x0, y0 - 1, "wood3"], [x0 + 1, y0 - 1, "wood3"], [x0 + 2, y0 - 1, "wood3"]);
  }
  const cordLen = popped >= EVE_CRACKERS ? 5 : 15;
  for (let y = 0; y < cordLen; y++) out.push([x0 + 2, y0 + y, "wood3"]);
  const units = [11, 7, 3].flatMap((g) => [
    [[3, g + 2, "red"], [4, g + 2, "red"], [3, g + 3, "redDark"], [4, g + 3, "brass"]],
    [[0, g, "red"], [1, g, "red"], [0, g + 1, "brass"], [1, g + 1, "redDark"]],
  ]) as [number, number, Key][][];
  units.forEach((unit, i) => {
    if (i < popped) return;
    for (const [x, y, k] of unit) out.push([x0 + x, y0 + y, k]);
  });
  if (popped === 0) out.push([x0 + 2, y0 + 15, "gold"], [x0 + 2, y0 + 16, "brass"]);
  return out;
}

export function eveCrackerAt(l: Layout, i: number): { x: number; y: number } {
  const g = [11, 7, 3][Math.floor(i / 2)];
  const { x: x0, y: y0 } = eveCrackerOrigin(l);
  return i % 2 === 0 ? { x: x0 + 3, y: y0 + g + 2 } : { x: x0, y: y0 + g };
}

export function dumplingPlatterBox(l: Layout): Box {
  return { x: Math.max(2, l.bowl - 2), y: l.ground - 7, w: 11, h: 7 };
}

/** 11 × 7 守岁水饺盘: porcelain platter of crescent dumplings + crimson vinegar saucer + steam. */
function dumplingPlatter(warm: boolean, t: number, still: boolean): Pixel[] {
  const frame = still ? 0 : Math.floor(t * 4) % 3;
  const steam: Pixel[] = still
    ? [[3, 1, "snow"], [6, 0, "zz"]]
    : frame === 0
      ? [[3, 1, "snow"], [5, 0, "zz"], ...(warm ? [[2, 0, "cream"] as Pixel, [7, 1, "snow"] as Pixel] : [])]
      : frame === 1
        ? [[4, 0, "snow"], [6, 1, "zz"], ...(warm ? [[3, 0, "gold"] as Pixel, [5, 1, "cream"] as Pixel] : [])]
        : [[2, 1, "zz"], [5, 1, "snow"], ...(warm ? [[4, 0, "cream"] as Pixel, [7, 0, "zz"] as Pixel] : [])];
  return [
    ...steam,
    ...rects([
      // Plump crescent dumplings
      [2, 3, 2, 2, "snow"],
      [3, 4, 1, 1, "dumplingShade"],
      [4, 2, 3, 2, "snow"],
      [5, 3, 2, 1, "dumplingShade"],
      [6, 3, 2, 2, "snow"],
      [7, 4, 1, 1, "dumplingShade"],
      // Vinegar dipping saucer on right
      [8, 4, 2, 1, "red"],
      [8, 5, 2, 1, "brass"],
      // Porcelain platter rim & foot
      [1, 5, 7, 1, "snow"],
      [2, 6, 5, 1, "celadonDark"],
    ]),
  ];
}

export function newYearsEveDecor(
  l: Layout,
  _night: boolean,
  t: number,
  state: { popped: number; platterWarm: boolean },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };

  // Intact (or freshly popped) Eve firecracker string.
  put(eveCrackers(l, state.popped), 0, 0);

  // Steaming 守岁水饺盘 at the doorstep.
  const platter = dumplingPlatterBox(l);
  put(dumplingPlatter(state.platterWarm, t, still), platter.x, platter.y);

  // Festive crimson-gold 中国结 pendant on the fence gatepost when roomy.
  if (l.fence) {
    const kx = l.fence.x + l.fence.w - 4;
    const ky = l.ground - 11;
    put(
      rects([
        [1, 0, 1, 1, "gold"],
        [0, 1, 3, 2, "red"],
        [1, 1, 1, 2, "gold"],
        [1, 3, 1, 2, "redLit"],
      ]),
      kx,
      ky,
    );
  }

  return out;
}

// ============================================================================
// 新年 · Lunar New Year ("spring" — 正月初一)
// ============================================================================

export const LION_HOOD_TOP: Record<Pose, number> = {
  idle: 0,
  blink: 0,
  walk1: 0,
  walk2: 0,
  happy: 0,
  alert: 1,
  sleep: 1,
};

/** 14 × 6 醒狮绒球帽: festive red lion-dance hood with gold pom-pom and white fur trim. */
export const LION_HOOD: Pixel[] = rects([
  [6, 0, 2, 1, "gold"],
  [4, 1, 6, 2, "lionRed"],
  [6, 2, 2, 1, "gold"],
  [4, 2, 1, 1, "brass"],
  [9, 2, 1, 1, "brass"],
  [2, 3, 10, 1, "lionFur"],
  [3, 3, 1, 1, "lionFurEdge"],
  [10, 3, 1, 1, "lionFurEdge"],
  [1, 4, 2, 2, "lionFur"],
  [11, 4, 2, 2, "lionFur"],
  [1, 5, 1, 1, "gold"],
  [12, 5, 1, 1, "gold"],
]);

export const LION_COLLAR_ROW: Record<Pose, number> = {
  idle: 10,
  blink: 10,
  walk1: 10,
  walk2: 10,
  happy: 10,
  alert: 11,
  sleep: 11,
};

/** 12 × 2 crimson-and-gold bell collar paired with the lion hood. */
export const LION_COLLAR: Pixel[] = rects([
  [0, 0, 12, 1, "lionRed"],
  [3, 0, 1, 1, "gold"],
  [8, 0, 1, 1, "gold"],
  [5, 1, 2, 1, "gold"],
]);

/** 9 × 9 新春金口福袋: crimson lucky pouch cinched with gold cord and 福 seal. */
export const FUDAI_TOKEN: Pixel[] = rects([
  [0, 4, 1, 1, "spark"],
  [8, 1, 1, 1, "spark"],
  [3, 1, 3, 1, "gold"],
  [2, 2, 5, 1, "brass"],
  [1, 2, 1, 1, "gold"],
  [7, 2, 1, 1, "gold"],
  [1, 3, 7, 4, "lionRed"],
  [2, 7, 5, 1, "redDark"],
  [2, 3, 1, 2, "redLit"],
  [4, 4, 1, 1, "gold"],
  [3, 5, 3, 1, "gold"],
  [4, 6, 1, 1, "gold"],
]);

/** 12 × 14 大吉年宵金桔盆: fruiting kumquat tree in a glazed red pot with 大吉 gold plaque. */
const KUMQUAT_CROWN: Pixel[] = rects([
  [3, 0, 6, 2, "kumquatLeaf"],
  [1, 2, 10, 3, "kumquatLeaf"],
  [2, 5, 8, 2, "kumquatLeafDark"],
  [3, 1, 2, 1, "kumquatLeafHi"],
  [7, 2, 2, 1, "kumquatLeafHi"],
  // Golden kumquats
  [2, 2, 2, 2, "kumquat"],
  [3, 3, 1, 1, "kumquatShade"],
  [6, 1, 2, 2, "kumquat"],
  [7, 2, 1, 1, "kumquatShade"],
  [8, 3, 2, 2, "kumquat"],
  [9, 4, 1, 1, "kumquatShade"],
  [4, 4, 2, 2, "kumquat"],
  [5, 5, 1, 1, "kumquatShade"],
  // Mini hanging 利是 envelope on right branch
  [10, 4, 2, 3, "lionRed"],
  [10, 5, 2, 1, "gold"],
]);

const KUMQUAT_POT_BASE: Pixel[] = rects([
  [5, 7, 2, 2, "wood2"],
  [2, 9, 8, 1, "lionRed"],
  [3, 10, 6, 3, "redDark"],
  [5, 10, 2, 2, "gold"],
  [4, 13, 4, 1, "clayFoot"],
]);

const KONGMING_LANTERN: Pixel[] = rects([
  [1, 0, 3, 1, "redLit"],
  [0, 1, 5, 4, "amber"],
  [1, 1, 3, 3, "cream"],
  [2, 2, 1, 2, "redLit"],
  [1, 5, 3, 1, "brass"],
  [2, 6, 1, 1, "spark"],
]);

export const MAX_SKY_LANTERNS = 3;
export const SKY_LANTERN_FOR = 8.0;

export interface SkyLantern {
  x: number;
  y: number;
  born: number;
  phase: number;
}

export function kumquatPotBox(l: Layout): Box {
  return { x: Math.max(2, l.house.x - 13), y: l.ground - 14, w: 12, h: 14 };
}

export function launchSkyLantern(
  current: readonly SkyLantern[],
  l: Layout,
  x: number,
  y: number,
  t: number,
): SkyLantern[] {
  if (current.length >= MAX_SKY_LANTERNS) return [...current];
  return [
    ...current,
    {
      x: Math.max(8, Math.min(l.w - 10, Math.round(x))),
      y: Math.max(6, Math.min(l.ground - 24, Math.round(y))),
      born: t,
      phase: current.length * 1.7,
    },
  ];
}

export function lunarNewYearDecor(
  l: Layout,
  night: boolean,
  t: number,
  state: { lanterns: readonly SkyLantern[]; potSwayUntil: number },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };

  // 1. 大吉金桔盆 by the left eave / doorstep.
  const pot = kumquatPotBox(l);
  const sway = !still && t < state.potSwayUntil ? (Math.floor(t * 14) % 2 === 0 ? 1 : -1) : 0;
  put(KUMQUAT_POT_BASE, pot.x, pot.y);
  put(KUMQUAT_CROWN, pot.x + sway, pot.y);

  // 2. Rising 祈福孔明灯 sky lanterns.
  if (still && night && state.lanterns.length === 0) {
    put(KONGMING_LANTERN, Math.round(l.w * 0.38), 16);
  }
  for (const item of state.lanterns) {
    const age = still ? 0.4 : t - item.born;
    if (!still && (age < 0 || age >= SKY_LANTERN_FOR)) continue;
    const lx = Math.round(item.x + (still ? 0 : Math.sin(age * 1.4 + item.phase) * 2));
    const ly = Math.round(item.y - (still ? 0 : age * 4.5));
    if (ly + 7 < 0) continue;
    put(KONGMING_LANTERN, lx, ly);
  }

  return out;
}

// ============================================================================
// 雨水 · Rain Water ("rain-water")
// ============================================================================

export const LOTUS_CAPE_ROW: Record<Pose, number> = {
  idle: 8,
  blink: 8,
  walk1: 8,
  walk2: 8,
  happy: 8,
  alert: 9,
  sleep: 9,
};

/** 14 × 5 青荷叶小蓑衣: scalloped jade lotus-leaf rain cape with rolling dewdrop pearl. */
export const LOTUS_CAPE: Pixel[] = rects([
  [3, 0, 8, 1, "lotusCapeHi"],
  [6, 0, 2, 1, "gold"],
  [2, 1, 10, 1, "lotusCape"],
  [4, 1, 2, 1, "lotusCapeHi"],
  [9, 1, 1, 1, "dewdrop"],
  [1, 2, 12, 1, "lotusCape"],
  [3, 2, 1, 1, "lotusCapeDark"],
  [7, 2, 1, 1, "lotusCapeDark"],
  [10, 2, 1, 1, "lotusCapeDark"],
  [1, 3, 2, 1, "lotusCapeDark"],
  [4, 3, 3, 1, "lotusCape"],
  [8, 3, 3, 1, "lotusCape"],
  [12, 3, 1, 1, "lotusCapeDark"],
  [2, 4, 1, 1, "dewdrop"],
]);

/** 9 × 9 润春红杏花 token: five-petal blush apricot blossom with gold stamen and dewdrop. */
export const APRICOT_BLOSSOM_TOKEN: Pixel[] = rects([
  [3, 1, 3, 2, "apricotPetal"],
  [4, 1, 1, 1, "apricotHi"],
  [1, 3, 2, 3, "apricotPetal"],
  [6, 3, 2, 3, "apricotPetal"],
  [1, 3, 1, 1, "apricotHi"],
  [2, 6, 2, 2, "apricotPetal"],
  [5, 6, 2, 2, "apricotPetal"],
  [3, 3, 3, 3, "apricotHi"],
  [4, 4, 1, 1, "gold"],
  [3, 4, 1, 1, "red"],
  [5, 4, 1, 1, "gold"],
  [7, 6, 1, 2, "dewdrop"],
]);

/** 15 × 13 斜倚青竹油纸伞: Jiangnan celadon oiled-paper umbrella with apricot motif & bamboo shaft. */
const PAPER_UMBRELLA_BASE: Pixel[] = rects([
  [6, 0, 3, 1, "bamboo"],
  [4, 1, 7, 2, "paperUmbrellaHi"],
  [2, 3, 11, 3, "paperUmbrella"],
  [1, 6, 13, 2, "paperUmbrella"],
  [2, 8, 11, 1, "paperUmbrellaDark"],
  // Painted apricot blossom on canopy
  [5, 4, 2, 2, "apricotPetal"],
  [5, 4, 1, 1, "apricotHi"],
  // Bamboo rib & angled handle resting on grass
  [7, 1, 1, 7, "paperUmbrellaDark"],
  [5, 9, 2, 1, "bamboo"],
  [3, 10, 2, 1, "bamboo"],
  [1, 11, 2, 2, "bambooDark"],
]);

export const UMBRELLA_TWIRL_FOR = 0.85;
export const GEESE_FOR = 4.5;

export interface WildGeese {
  x: number;
  y: number;
  born: number;
}

export function paperUmbrellaBox(l: Layout): Box {
  const x = l.fence ? l.fence.x + l.fence.w - 6 : Math.max(2, l.house.x - 36);
  return { x, y: l.ground - 13, w: 15, h: 13 };
}

/** Column 7 (`x + 7 === l.house.x`) sits directly under the left eave tip (`l.house.x`). */
export function rainBasinBox(l: Layout): Box {
  return { x: l.house.x - 7, y: l.ground - 6, w: 11, h: 6 };
}

export function bambooShootsBox(l: Layout): Box {
  const x = l.tree ? l.tree.x + 33 : Math.max(2, l.house.x - 20);
  return { x, y: l.ground - 7, w: 9, h: 7 };
}

export function launchWildGeese(
  current: WildGeese | null,
  l: Layout,
  x: number,
  y: number,
  t: number,
): WildGeese {
  if (current && t - current.born < GEESE_FOR) return current;
  return {
    x: Math.max(14, Math.min(l.w - 28, Math.round(x))),
    y: Math.max(8, Math.min(l.ground - 32, Math.round(y))),
    born: t,
  };
}

/** Whisper-light diagonal mist threads (随风潜入夜，润物细无声) — <= 30 pixels across the banner. */
export function rainWaterMist(l: Layout, t: number, still = false): Pixel[] {
  const out: Pixel[] = [];
  const G = l.ground;
  const roofTop = G - ROOF_TOP;
  const inHouse = (x: number, y: number) => x >= l.house.x && x <= l.house.x + 38 && y >= roofTop;
  if (still) {
    for (let i = 0; i < 8; i++) {
      const x = Math.floor(hash(i, 91) * (l.w - 8)) + 4;
      const y = Math.floor(hash(i, 92) * (G - 18)) + 6;
      if (!inHouse(x, y)) out.push([x, y, i % 2 === 0 ? "mistDrop" : "mistThread"]);
    }
    return out;
  }
  const threads = 12;
  const fall = G - 8;
  for (let i = 0; i < threads; i++) {
    const speed = 10 + hash(i, 93) * 4;
    const y = 4 + Math.floor((hash(i, 94) * fall + t * speed) % fall);
    const x = ((Math.floor(hash(i, 95) * l.w - (y - 4) * 0.25) % l.w) + l.w) % l.w;
    if (!inHouse(x, y)) {
      out.push([x, y, "mistThread"]);
      if (y + 1 < G - 1 && !inHouse(x, y + 1)) out.push([x, y + 1, "mistDrop"]);
    }
  }
  return out;
}

export function rainWaterDecor(
  l: Layout,
  _night: boolean,
  t: number,
  state: { sprouted: boolean; twirlBorn: number | null; geese: WildGeese | null },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };

  // 1. 斜倚青竹油纸伞 + dewdrop spin arc when twirled.
  const umb = paperUmbrellaBox(l);
  const twirlAge = state.twirlBorn !== null ? (still ? 0.2 : t - state.twirlBorn) : -1;
  const twirling = twirlAge >= 0 && twirlAge < UMBRELLA_TWIRL_FOR;
  const spinShift = twirling && !still && Math.floor(twirlAge * 16) % 2 === 1 ? 1 : 0;
  for (const [dx, dy, k] of PAPER_UMBRELLA_BASE) {
    const swapped: Key =
      spinShift && k === "paperUmbrella" && (dx + dy) % 2 === 0 ? "paperUmbrellaHi" : k;
    out.push([umb.x + dx, umb.y + dy, swapped]);
  }
  if (twirling) {
    const r = still ? 2 : 1 + Math.round((twirlAge / UMBRELLA_TWIRL_FOR) * 4);
    for (const [ox, oy] of [
      [-r, 4 - r],
      [7, -r],
      [14 + r, 4 - r],
      [-r, 7],
      [14 + r, 7],
    ]) {
      out.push([umb.x + ox, umb.y + oy, "dewdrop"]);
    }
  } else {
    out.push([umb.x + 2, umb.y + 5, "dewdrop"], [umb.x + 12, umb.y + 6, "dewdrop"]);
  }

  // 2. 听雨青瓷钵 aligned so column 7 (`basin.x + 7 === l.house.x`) catches the left eave drip.
  const basin = rainBasinBox(l);
  put(
    rects([
      [2, 2, 9, 1, "celadonHi"],
      [3, 2, 7, 1, "mistThread"],
      [2, 3, 9, 2, "celadon"],
      [4, 5, 5, 1, "celadonDark"],
    ]),
    basin.x,
    basin.y,
  );
  const eaveY = l.ground - WALL;
  if (still) {
    out.push([l.house.x, eaveY + 1, "dewdrop"], [basin.x + 6, basin.y + 2, "dewdrop"], [basin.x + 8, basin.y + 2, "dewdrop"]);
  } else {
    const cycle = (t % 2.4) / 2.4;
    if (cycle < 0.32) {
      out.push([l.house.x, eaveY + 1, "dewdrop"]);
    } else if (cycle < 0.65) {
      const k = (cycle - 0.32) / 0.33;
      const dropY = Math.round(eaveY + 1 + (basin.y + 2 - (eaveY + 1)) * k * k);
      out.push([l.house.x, dropY, "dewdrop"]);
    } else {
      const r = cycle < 0.82 ? 1 : 2;
      out.push(
        [basin.x + 7 - r, basin.y + 2, "dewdrop"],
        [basin.x + 7 + r, basin.y + 2, "dewdrop"],
      );
    }
  }

  // 3. 破土春笋簇 (2 shoots by default; 3 taller shoots once nourished).
  const shoots = bambooShootsBox(l);
  put(
    rects([
      // Tall shoot
      [2, 2, 1, 1, "shootTip"],
      [1, 3, 3, 2, "shootSheath"],
      [1, 5, 3, 2, "shootDark"],
      [3, 3, 1, 1, "dewdrop"],
      // Second shoot
      [5, 4, 1, 1, "shootTip"],
      [5, 5, 2, 2, "shootSheath"],
    ]),
    shoots.x,
    shoots.y,
  );
  if (state.sprouted) {
    put(
      rects([
        [2, 1, 1, 1, "willowHi"],
        [5, 3, 1, 1, "willowHi"],
        [7, 3, 1, 1, "shootTip"],
        [7, 4, 2, 3, "shootSheath"],
        [8, 6, 1, 1, "shootDark"],
      ]),
      shoots.x,
      shoots.y,
    );
  }

  // 4. 鸿雁北归 (`人`-shaped 5-goose V-formation gliding north-east).
  if (state.geese) {
    const age = still ? 1.2 : t - state.geese.born;
    if (still || (age >= 0 && age < GEESE_FOR)) {
      const p = Math.max(0, Math.min(1, age / GEESE_FOR));
      const gx = Math.round(state.geese.x + (p - 0.25) * 36);
      const gy = Math.round(state.geese.y - p * 6);
      const vOffsets: readonly [dx: number, dy: number][] = [
        [6, 0],
        [3, 2],
        [9, 2],
        [0, 4],
        [12, 4],
      ];
      vOffsets.forEach(([dx, dy], idx) => {
        const flap = still ? 0 : Math.floor(t * 5 + idx) % 2 === 0 ? -1 : 0;
        out.push(
          [gx + dx, gy + dy, "geeseWing"],
          [gx + dx - 1, gy + dy + flap, "geeseTip"],
          [gx + dx + 1, gy + dy + flap, "geeseTip"],
        );
      });
    }
  }

  return out;
}
