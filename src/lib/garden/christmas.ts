import { chimneyTop, hash, type Layout, PEAK, ROOF_TOP, WALL } from "./scene";
import type { Key } from "./palette";
import type { Pixel, Pose } from "./sprites";
import type { Box } from "./winter-terms";

// Paper: "Banner · 煤球的花园 圣诞节 spec" (Christmas Day · Dec 25).
// All sprites and coordinates snap to integer 3 px grid cells.

const rects = (specs: readonly [x: number, y: number, w: number, h: number, key: Key][]): Pixel[] => {
  const out: Pixel[] = [];
  for (const [x, y, w, h, key] of specs) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) out.push([x + dx, y + dy, key]);
    }
  }
  return out;
};

export const SANTA_CAP_TOP: Record<Pose, number> = {
  idle: -2,
  blink: -2,
  walk1: -2,
  walk2: -2,
  happy: -2,
  alert: -1,
  sleep: -1,
};

/** 12 × 6 red Santa cap with white trim and right-hanging pom-pom; leaves both cat ears clear. */
export const SANTA_CAP: Pixel[] = rects([
  [5, 0, 3, 1, "holly"],
  [4, 1, 5, 1, "holly"],
  [3, 2, 5, 1, "holly"],
  [3, 3, 5, 1, "holly"],
  [2, 4, 6, 1, "holly"],
  [5, 0, 1, 1, "hollyHi"],
  [4, 1, 1, 1, "hollyHi"],
  [3, 2, 1, 1, "hollyHi"],
  [2, 4, 1, 1, "hollyHi"],
  // 2 × 2 white pom-pom above the back ear with 1 cell of sky clearance
  [9, 0, 2, 2, "snow"],
  [10, 1, 1, 1, "frostRim"],
  // 6 × 1 white fur cuff nestled strictly inside the 6-cell gap between the ears
  [2, 5, 6, 1, "snow"],
  [3, 5, 1, 1, "frostRim"],
  [6, 5, 1, 1, "frostRim"],
]);

/** 9 × 9 candy-cane & holly berry charm floated on pet. */
export const CANDY_CANE_CHARM: Pixel[] = rects([
  [3, 0, 3, 1, "snow"],
  [2, 1, 2, 2, "snow"],
  [5, 1, 2, 7, "snow"],
  [6, 7, 1, 1, "frostRim"],
  [3, 0, 1, 1, "holly"],
  [2, 2, 2, 1, "holly"],
  [5, 2, 2, 1, "holly"],
  [5, 4, 2, 1, "holly"],
  [5, 6, 2, 1, "holly"],
  [1, 5, 3, 2, "pine"],
  [2, 4, 2, 1, "pine"],
  [2, 4, 1, 1, "pineHi"],
  [1, 5, 1, 1, "pineHi"],
  [4, 5, 1, 1, "hollyHi"],
  [0, 1, 1, 1, "starGold"],
  [8, 2, 1, 1, "starGold"],
  [8, 7, 1, 1, "starGold"],
]);

const TREE_STAR_IDLE_A: Pixel[] = rects([
  [3, 8, 3, 1, "pine"],
  [4, 0, 1, 8, "starGold"],
  [0, 4, 9, 1, "starGold"],
  [3, 2, 3, 5, "starGold"],
  [2, 3, 5, 3, "starGold"],
  [4, 3, 1, 3, "filament"],
  [3, 4, 3, 1, "filament"],
]);

const TREE_STAR_IDLE_B: Pixel[] = [
  ...TREE_STAR_IDLE_A,
  ...rects([
    [4, 2, 1, 5, "filament"],
    [2, 4, 5, 1, "filament"],
  ]),
];

const TREE_STAR_LIT: Pixel[] = rects([
  [3, 8, 3, 1, "pine"],
  [4, 0, 1, 8, "starGold"],
  [0, 4, 9, 1, "starGold"],
  [1, 1, 1, 1, "starGold"],
  [7, 1, 1, 1, "starGold"],
  [1, 7, 1, 1, "starGold"],
  [7, 7, 1, 1, "starGold"],
  [3, 2, 3, 5, "starGold"],
  [2, 3, 5, 3, "starGold"],
  [4, 1, 1, 7, "filament"],
  [1, 4, 7, 1, "filament"],
  [3, 3, 3, 3, "filament"],
]);

/** 9 × 9 holly door wreath with red ribbon bow and hearth-gold bell (hung above the cat flap). */
const HOLLY_WREATH: Pixel[] = rects([
  [2, 1, 5, 2, "pine"],
  [1, 2, 2, 5, "pine"],
  [6, 2, 2, 5, "pine"],
  [2, 6, 5, 2, "pine"],
  [2, 7, 5, 1, "pineDark"],
  [7, 3, 1, 3, "pineDark"],
  [2, 2, 1, 2, "pineHi"],
  [6, 2, 1, 1, "pineHi"],
  [1, 4, 1, 2, "pineHi"],
  [2, 0, 2, 1, "holly"],
  [5, 0, 2, 1, "holly"],
  [3, 1, 3, 1, "holly"],
  [1, 3, 1, 1, "holly"],
  [7, 4, 1, 1, "holly"],
  [2, 6, 1, 1, "holly"],
  [6, 6, 1, 1, "holly"],
  [4, 1, 1, 1, "hollyHi"],
  [4, 6, 1, 2, "starGold"],
]);

/** 8 × 10 fence stocking (closed). */
const STOCKING_CLOSED: Pixel[] = rects([
  [4, 0, 1, 1, "pineHi"],
  [2, 1, 5, 2, "snow"],
  [6, 2, 1, 1, "frostRim"],
  [3, 3, 4, 4, "holly"],
  [1, 6, 6, 2, "holly"],
  [0, 7, 6, 2, "holly"],
  [3, 3, 1, 3, "hollyHi"],
  [1, 6, 2, 1, "hollyHi"],
  [5, 7, 2, 2, "snow"],
  [0, 7, 1, 2, "snow"],
  [6, 8, 1, 1, "frostRim"],
]);

/** 8 × 12 fence stocking with green gold-ribbon gift box and mini candy cane peeking out. */
const STOCKING_GIFT: Pixel[] = rects([
  [2, 0, 4, 3, "pine"],
  [3, 0, 1, 3, "starGold"],
  [2, 1, 4, 1, "starGold"],
  [4, 0, 1, 1, "filament"],
  [5, 0, 2, 1, "holly"],
  [6, 1, 1, 2, "holly"],
  [5, 0, 1, 1, "snow"],
  [6, 2, 1, 1, "snow"],
  [2, 3, 5, 2, "snow"],
  [6, 4, 1, 1, "frostRim"],
  [3, 5, 4, 4, "holly"],
  [1, 8, 6, 2, "holly"],
  [0, 9, 6, 2, "holly"],
  [3, 5, 1, 3, "hollyHi"],
  [1, 8, 2, 1, "hollyHi"],
  [5, 9, 2, 2, "snow"],
  [0, 9, 1, 2, "snow"],
  [6, 10, 1, 1, "frostRim"],
]);

/** 11 × 7 warm milk mug & cat-ear gingerbread biscuit plate at the doorstep. */
const MILK_PLATE_BASE: Pixel[] = rects([
  [1, 2, 4, 3, "snow"],
  [5, 3, 1, 1, "snow"],
  [1, 4, 4, 1, "frostRim"],
  [0, 5, 11, 1, "snow"],
  [9, 5, 2, 1, "frostRim"],
  [2, 6, 7, 1, "zz"],
  // Cat-ear gingerbread biscuit
  [6, 1, 1, 1, "gingerbread"],
  [9, 1, 1, 1, "gingerbread"],
  [6, 2, 4, 3, "gingerbread"],
  [6, 2, 2, 1, "gingerbreadHi"],
  [7, 3, 1, 1, "filament"],
  [9, 3, 1, 1, "filament"],
  [8, 4, 1, 1, "holly"],
]);

/** 18 × 8 starlight reindeer & gift sleigh (two galloping leg frames, 1-px red Rudolph nose). */
function sleighSprite(stride: 0 | 1): Pixel[] {
  const legs: [number, number, number, number, Key][] =
    stride === 0
      ? [
          [1, 5, 2, 1, "starGold"],
          [0, 6, 1, 1, "starGold"],
          [6, 6, 1, 1, "starGold"],
          [7, 7, 1, 1, "starGold"],
        ]
      : [
          [2, 6, 2, 1, "starGold"],
          [5, 6, 2, 1, "starGold"],
        ];
  return rects([
    // Branched antlers & highlights
    [2, 0, 1, 1, "filament"],
    [4, 0, 1, 1, "filament"],
    [3, 1, 1, 1, "filament"],
    [7, 3, 1, 1, "filament"],
    [4, 4, 2, 1, "filament"],
    [11, 3, 4, 1, "filament"],
    [13, 1, 1, 1, "filament"],
    // Reindeer head, neck & body
    [1, 2, 3, 1, "starGold"],
    [3, 3, 1, 1, "starGold"],
    [3, 4, 4, 2, "starGold"],
    // 1-px Rudolph red nose
    [0, 2, 1, 1, "hollyHi"],
    ...legs,
    // Reins
    [8, 4, 2, 1, "reins"],
    // Sleigh body & curved runners
    [10, 3, 1, 2, "starGold"],
    [11, 4, 6, 1, "starGold"],
    [16, 2, 2, 2, "starGold"],
    [9, 6, 1, 1, "starGold"],
    [10, 7, 7, 1, "starGold"],
    [12, 5, 1, 2, "starGold"],
    [15, 5, 1, 2, "starGold"],
    // Red gift sack
    [12, 1, 3, 3, "holly"],
    [13, 0, 2, 1, "holly"],
    [12, 1, 1, 1, "hollyHi"],
  ]);
}

const SLEIGH_FRAMES = [sleighSprite(0), sleighSprite(1)] as const;

export interface StarlightSleigh {
  x: number;
  y: number;
  born: number;
}

export const SLEIGH_FOR = 2.4;

/** 9 × 9 Bethlehem tree-topper star (moves to the roof ridge peak below 180 cells). */
export function treeStarBox(l: Layout): Box {
  if (l.tree) return { x: l.tree.x + 20, y: l.ground - 60, w: 9, h: 9 };
  const peak = l.house.x + PEAK;
  return { x: peak - 4, y: l.ground - ROOF_TOP - 8, w: 9, h: 9 };
}

/** 8 × 10 / 8 × 12 stocking on the frosted fence (or on a peg at hx - 13 below 180 cells). */
export function stockingBox(l: Layout, lit = false): Box {
  const h = lit ? 12 : 10;
  const x = l.fence ? l.fence.x + 20 : Math.max(2, l.house.x - 13);
  return { x, y: l.ground - (l.fence ? (lit ? 9 : 7) : h), w: 8, h };
}

/** 9 × 9 holly door wreath on the upper door, strictly above the cat flap. */
export function wreathBox(l: Layout): Box {
  const peak = l.house.x + PEAK;
  return { x: peak - 4, y: l.ground - 15, w: 9, h: 9 };
}

/** 11 × 7 warm milk & cat-ear gingerbread plate at the doorstep. */
export function milkPlateBox(l: Layout): Box {
  const x = l.fence ? l.bowl - 5 : Math.max(2, l.house.x - 4);
  return { x, y: l.ground - 7, w: 11, h: 7 };
}

/** Launch at most 1 active starlight sleigh across the sky. */
export function launchSleigh(
  current: StarlightSleigh | null,
  l: Layout,
  x: number,
  y: number,
  t: number,
): StarlightSleigh {
  if (current && t - current.born < SLEIGH_FOR) return current;
  return {
    x: Math.max(24, Math.min(l.w - 22, Math.round(x))),
    y: Math.max(6, Math.min(l.ground - 36, Math.round(y))),
    born: t,
  };
}

/** Render the active starlight sleigh and its trailing stardust motes. */
export function sleighFrame(sleigh: StarlightSleigh, t: number, still = false): Pixel[] {
  const age = still ? 0.9 : t - sleigh.born;
  if (age < 0 || age >= SLEIGH_FOR) return [];
  const p = age / SLEIGH_FOR;
  const sx = still
    ? Math.max(4, Math.min(sleigh.x - 9, sleigh.x))
    : Math.round(sleigh.x + 18 - p * 48);
  const sy = still
    ? sleigh.y
    : Math.round(sleigh.y - Math.sin(p * Math.PI) * 3);
  const stride: 0 | 1 = still ? 0 : (Math.floor(age * 8) % 2 as 0 | 1);
  const out: Pixel[] = [];
  for (const [dx, dy, k] of SLEIGH_FRAMES[stride]) {
    out.push([sx + dx, sy + dy, k]);
  }
  // Trailing stardust motes behind the sleigh
  const dust: [number, number, Key][] = [
    [20, 4, "filament"],
    [24, 3, "starGold"],
    [29, 5, "lamp"],
    [34, 4, "starGold"],
  ];
  dust.forEach(([dx, dy, k], idx) => {
    if (still || p < 0.88 - idx * 0.08) {
      out.push([sx + dx, sy + dy + ((idx + (still ? 0 : Math.floor(age * 6))) % 2), k]);
    }
  });
  return out;
}

export function christmasDecor(
  l: Layout,
  night: boolean,
  t: number,
  state: { lit: boolean; sleigh: StarlightSleigh | null },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };
  const G = l.ground;
  const phase = still ? 0 : Math.floor(t / 0.9) % 2;

  // 1. Bethlehem topper star (on the tree crown when roomy, or roof peak when narrow)
  const starBox = treeStarBox(l);
  const starArt = state.lit
    ? TREE_STAR_LIT
    : phase === 0
      ? TREE_STAR_IDLE_A
      : TREE_STAR_IDLE_B;
  put(starArt, starBox.x, starBox.y);

  // 2. Three evergreen garlands with red/blue baubles & warm fairy bulbs across the tree crown
  if (l.tree) {
    const tx = l.tree.x;
    const swags: [number, number, number][] = [
      [14, G - 45, 21],
      [10, G - 37, 29],
      [8, G - 29, 34],
    ];
    for (const [sx, sy, sw] of swags) {
      for (let i = 0; i < sw; i++) {
        const sag = i >= 4 && i < sw - 4 ? 1 : 0;
        out.push([tx + sx + i, sy + sag, "pineDark"]);
      }
    }
    // Red & ice-blue glass ornaments
    for (const [ox, oy] of [
      [16, G - 44],
      [31, G - 36],
      [12, G - 28],
      [29, G - 27],
    ] as const) {
      out.push([tx + ox, oy, "hollyHi"], [tx + ox + 1, oy, "holly"]);
      out.push([tx + ox, oy + 1, "holly"], [tx + ox + 1, oy + 1, "holly"]);
    }
    for (const [ox, oy] of [
      [28, G - 44],
      [14, G - 36],
      [37, G - 28],
    ] as const) {
      out.push([tx + ox, oy, "lamp"], [tx + ox + 1, oy, "lamp"]);
      out.push([tx + ox, oy + 1, "lamp"], [tx + ox + 1, oy + 1, "lamp"]);
    }
    // Warm string bulbs (twinkling every 900 ms at night or when tree is lit)
    const bulbs: [number, number][] = [
      [22, G - 44],
      [20, G - 36],
      [26, G - 36],
      [36, G - 37],
      [18, G - 28],
      [24, G - 28],
      [33, G - 29],
    ];
    bulbs.forEach(([bx, by], idx) => {
      const bright = night || state.lit;
      const hi = bright && (state.lit || (idx + phase) % 2 === 0);
      out.push([tx + bx, by, hi ? "filament" : "starGold"]);
      if (bright && (state.lit || (idx + phase) % 2 === 0)) {
        out.push([tx + bx, by + 1, "starGold"]);
      }
    });
  } else {
    // Narrow screen: compact pine & bulb swag under the house eaves
    const peak = l.house.x + PEAK;
    for (const dx of [-13, -9, 9, 13]) {
      out.push([peak + dx, G - WALL, "pine"]);
      out.push([peak + dx + 1, G - WALL + 1, state.lit || night ? "filament" : "starGold"]);
    }
  }

  // 3. Pine bough garland on the fence rail + red stocking (with narrow-screen wooden peg fallback)
  const stock = stockingBox(l, state.lit);
  if (l.fence) {
    const fx = l.fence.x;
    const fy = G - 7;
    for (let x = fx + 2; x < stock.x - 1; x++) out.push([x, fy, "pine"]);
    for (let x = stock.x + stock.w + 1; x < fx + l.fence.w - 2; x++) out.push([x, fy, "pine"]);
    for (const hx of [fx + 4, fx + 14, fx + 31, fx + 40]) {
      if (hx < fx + l.fence.w - 2) out.push([hx, fy, "pineHi"], [hx + 1, fy, "pineHi"]);
    }
    for (const bx of [fx + 9, fx + 35]) {
      if (bx < fx + l.fence.w - 2) out.push([bx, fy, "holly"]);
    }
  } else {
    // Small wooden peg post at hx - 13 for the narrow-screen stocking
    for (let y = stock.y + 2; y < G; y++) out.push([stock.x + 4, y, "wood2"]);
    out.push([stock.x + 3, stock.y + 2, "wood3"], [stock.x + 5, stock.y + 2, "wood3"]);
  }
  put(state.lit ? STOCKING_GIFT : STOCKING_CLOSED, stock.x, stock.y);

  // 4. Holly door wreath on the upper door (clears cat flap below)
  const wreath = wreathBox(l);
  put(HOLLY_WREATH, wreath.x, wreath.y);

  // 5. Warm milk mug & cat-ear gingerbread plate on the doorstep
  const milk = milkPlateBox(l);
  put(MILK_PLATE_BASE, milk.x, milk.y);
  if (!night) {
    out.push(
      [milk.x + 1, milk.y + 2, "frostRim"],
      [milk.x + 5, milk.y + 3, "frostRim"],
      [milk.x, milk.y + 5, "frostRim"],
    );
  }
  if (!still && (night || state.lit)) {
    const steamShift = Math.floor(t * 2.5) % 2;
    out.push([milk.x + 2 + steamShift, milk.y + 1, "zz"]);
    out.push([milk.x + 3 - steamShift, milk.y, "zz"]);
  }

  // 6. Chimney hearth smoke curls
  const { x: cx, y: cy } = chimneyTop(l);
  if (still) {
    out.push([cx + 2, cy - 2, "zz"], [cx + 3, cy - 4, "zz"]);
  } else {
    const drift = Math.floor(t * 2) % 3;
    out.push([cx + 2 + (drift % 2), cy - 2 - (drift === 2 ? 1 : 0), "zz"]);
    out.push([cx + 3 + (drift === 1 ? 1 : 0), cy - 4 - (drift % 2), "zz"]);
    if (state.lit) out.push([cx + 4, cy - 6 - (drift % 2), "zz"]);
  }

  // 7. Starlight sleigh across the sky
  if (state.sleigh) {
    for (const px of sleighFrame(state.sleigh, t, still)) out.push(px);
  }

  return out;
}

function crystalFlake(cx: number, cy: number): Pixel[] {
  return [
    [cx, cy - 2, "lamp"],
    [cx, cy - 1, "lamp"],
    [cx - 2, cy, "lamp"],
    [cx - 1, cy, "lamp"],
    [cx + 1, cy, "lamp"],
    [cx + 2, cy, "lamp"],
    [cx, cy + 1, "lamp"],
    [cx, cy + 2, "lamp"],
    [cx, cy, "snow"],
  ];
}

/** Gentle Christmas snowfall: 3 static crystal flakes under reduced motion, open sky above. */
export function christmasSnow(l: Layout, night: boolean, t: number, still = false): Pixel[] {
  const out: Pixel[] = [];
  const G = l.ground;
  if (still) {
    const anchors: [number, number][] = [
      [Math.round(l.w * 0.29), 14],
      [Math.round(l.w * 0.43), 22],
      [Math.min(l.w - 6, Math.round(l.w * 0.92)), 15],
    ];
    for (const [fx, fy] of anchors) {
      for (const p of crystalFlake(fx, fy)) out.push(p);
    }
    for (const ratio of [0.21, 0.51, 0.76]) {
      out.push([Math.round(l.w * ratio), 26, "frostRim"]);
    }
    return out;
  }

  const count = Math.max(8, Math.round(l.w * 0.075));
  for (let i = 0; i < count; i++) {
    const fall = G - 6;
    const speed = 2.4 + hash(i, 71) * 1.6;
    const y = 4 + Math.floor((hash(i, 72) * fall + t * speed) % fall);
    const x = Math.floor(hash(i, 73) * (l.w - 4)) + 2 + (Math.sin(t * 1.3 + i) > 0 ? 1 : 0);
    // Keep the moon / sun disc clear so celestial silhouettes read cleanly
    if (Math.abs(x - l.moon.x) <= 7 && y <= 28) continue;
    if (i % 5 === 0) {
      out.push([x, y, "snow"]);
      for (const [dx, dy] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ] as const) {
        out.push([x + dx, y + dy, night ? "lamp" : "frostRim"]);
      }
    } else {
      out.push([x, y, i % 2 === 0 ? "snow" : "frostRim"]);
    }
  }
  return out;
}
