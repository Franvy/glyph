// @ts-nocheck
// Pure 3px pixel-grid Christmas wish tree engine shared with /wish.
// Pure 3 px cell-grid Christmas Tree Event engine for "煤球的花园 · 3:4 圣诞树竖版".
// Shared by the Paper spec SVG generator, 1080×1440 static cover renderer, and interactive canvas.
// Every coordinate snaps strictly to the integer 3 px grid; light halos, cones & aurora use 2×2 / 4×4 Bayer dithering.

export type CatPose = "idle" | "blink" | "walk1" | "walk2" | "happy" | "alert" | "sleep";

export interface GardenRipple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha?: number;
}

export const CELL = 3;

export const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export const PALETTES = {
  dark: {
    bg: "#111111",
    star: "#2a2927",
    star2: "#6e6b65",
    star3: "#c2beb5",
    moon: "#edeae3",
    moon2: "#c2beb5",
    moonDark: "#1f1f1e",
    farPeak: "#131923",
    farSnow: "#2a3b54",
    midRidge: "#162131",
    farPine: "#112622",
    hill: "#141a24",
    soil: "#161615",
    soil2: "#1c1c1b",
    soilTop: "#2a2927",
    pebble: "#2a2927",
    g1: "#1c2b44",
    g2: "#24467a",
    g3: "#3466b0",
    g4: "#4a8fef",
    wood: "#2a2927",
    wood2: "#3a3936",
    wood3: "#6e6b65",
    iron: "#2c2e36",
    ironHi: "#595e6e",
    roof: "#24548f",
    roof2: "#1b3557",
    ridge: "#4a8fef",
    wall: "#1f1f1e",
    wallEdge: "#3a3936",
    door: "#0a0a0a",
    lamp: "#8db4f0",
    lamp2: "#4a8fef",
    lampOff: "#1b3557",
    warmGlass: "#fff6d6",
    warmGlassShade: "#f2c478",
    ink: "#edeae3",
    petalC: "#c2beb5",
    pink: "#f4a0ae",
    cushion: "#c9808c",
    halo: "#1b3557",
    cat: "#3c3b42",
    eye: "#f4f2ee",
    zz: "#8f8b83",
    heart: "#f4a0ae",
    snow: "#edeae3",
    snowShade: "#8f8b83",
    frostRim: "#c9d9f3",
    ice: "#9bc0f5",
    glint: "#ffffff",
    pineShadow: "#0f2b1f",
    pineDark: "#194a35",
    pine: "#287855",
    pineHi: "#48ad7f",
    pineTip: "#86e3b6",
    holly: "#d94848",
    hollyHi: "#f27474",
    hollyDark: "#7d2323",
    carrot: "#f07c38",
    violet: "#8b98f2",
    auroraViolet: "#23284d",
    starGold: "#f5c85c",
    goldShade: "#8c6822",
    filament: "#fff6d6",
    amberHalo: "#241e14",
    amberHaloMid: "#47381b",
    iceHalo: "#152233",
    iceHaloMid: "#213c5c",
    auroraDeep: "#132426",
    auroraMid: "#1a423b",
    auroraHi: "#2f8a63",
    auroraBlue: "#1b3557",
    reins: "#a87c28",
    gingerbread: "#b8733e",
    gingerbreadHi: "#d9955b",
    brick: "#5c4438",
    brickLit: "#7d5b4b",
    sunPatch: "#1c1c1b",
    sunGold: "#f2c478",
    sunEdge: "#e3a32a",
    redLit: "#f0603f",
    lanternPaper: "#f2b23d",
    lanternCore: "#fff6d6",
    lanternRib: "#a86d1f",
  },
  light: {
    bg: "#fbfaf8",
    star: "#fbfaf8",
    star2: "#fbfaf8",
    star3: "#fbfaf8",
    moon: "#a9c6f4",
    moon2: "#d6e4fa",
    moonDark: "#fbfaf8",
    farPeak: "#edf2fa",
    farSnow: "#ffffff",
    midRidge: "#e2ebf8",
    farPine: "#b8d4c8",
    hill: "#e3ecfa",
    soil: "#f2f1ee",
    soil2: "#ecebe7",
    soilTop: "#d4d1ca",
    pebble: "#d4d1ca",
    g1: "#a9c6f4",
    g2: "#6a9ee9",
    g3: "#3d82e6",
    g4: "#1f6fe0",
    wood: "#d4d1ca",
    wood2: "#b9b5ad",
    wood3: "#8f8b83",
    iron: "#545761",
    ironHi: "#848894",
    roof: "#1f6fe0",
    roof2: "#6a9ee9",
    ridge: "#1a4fa0",
    wall: "#ffffff",
    wallEdge: "#b9b5ad",
    door: "#3a3936",
    lamp: "#6a9ee9",
    lamp2: "#3d82e6",
    lampOff: "#ecebe7",
    warmGlass: "#f6d48a",
    warmGlassShade: "#e8b85a",
    ink: "#1a1a19",
    petalC: "#8f8b83",
    pink: "#f4a0ae",
    cushion: "#e8a3ad",
    halo: "#d6e4fa",
    cat: "#3c3b42",
    eye: "#f4f2ee",
    zz: "#8f8b83",
    heart: "#e86a82",
    snow: "#ffffff",
    snowShade: "#b8cde8",
    frostRim: "#9bc0f5",
    ice: "#6a9ee9",
    glint: "#ffffff",
    pineShadow: "#16422f",
    pineDark: "#1f5c42",
    pine: "#267352",
    pineHi: "#48a47a",
    pineTip: "#7ed4ab",
    holly: "#c83a3a",
    hollyHi: "#eb6a6a",
    hollyDark: "#7d2020",
    carrot: "#e06824",
    violet: "#6c7be0",
    auroraViolet: "#e6e9fa",
    starGold: "#e0a526",
    goldShade: "#9e7019",
    filament: "#fff5d6",
    amberHalo: "#f5efe2",
    amberHaloMid: "#efe1c2",
    iceHalo: "#eaf2fc",
    iceHaloMid: "#d4e5fa",
    auroraDeep: "#f2f7f5",
    auroraMid: "#e3f1eb",
    auroraHi: "#bddfd1",
    auroraBlue: "#e3eefb",
    reins: "#8f651e",
    gingerbread: "#a66332",
    gingerbreadHi: "#c98249",
    brick: "#6e5244",
    brickLit: "#8f6c5a",
    sunPatch: "#f3e7cf",
    sunGold: "#f6d48a",
    sunEdge: "#e8b85a",
    redLit: "#e0412f",
    lanternPaper: "#e6a429",
    lanternCore: "#fff5d6",
    lanternRib: "#9e631d",
  },
};

export function hash(x, y, seed = 0) {
  let n = (x * 374761393 + y * 668265263 + seed * 2147483647) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

const rects = (specs) => {
  const out = [];
  for (const [x, y, w, h, key] of specs) {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) out.push([x + dx, y + dy, key]);
    }
  }
  return out;
};

// Authentic 16×16 煤球 poses from src/lib/garden/sprites.ts
function expandRuns(source) {
  const out = [];
  for (const [key, runs] of Object.entries(source)) {
    for (const run of runs.split("|")) {
      const [y, x, w] = run.split(",").map(Number);
      for (let i = 0; i < w; i++) out.push([x + i, y, key]);
    }
  }
  return out;
}

const BODY = [4, 5, 6, 7, 8, 9, 10, 11].map((y) => `${y},1,12`).join("|");
const EARS = "2,1,1|2,12,1|3,1,3|3,10,3";
const TAIL = "7,14,1|8,14,1|9,14,1|10,13,2";
const EYES = "6,3,1|6,10,1|7,3,1|7,10,1";
const CHEEKS = "8,2,2|8,10,2";

export const POSES = {
  idle: expandRuns({ cat: `${BODY}|${EARS}|${TAIL}|12,2,2|12,10,2`, eye: EYES, pink: CHEEKS }),
  blink: expandRuns({ cat: `${BODY}|${EARS}|${TAIL}|12,2,2|12,10,2`, eye: "7,3,1|7,10,1", pink: CHEEKS }),
  walk1: expandRuns({ cat: `${BODY}|${EARS}|${TAIL}|12,1,2|12,9,2`, eye: EYES, pink: CHEEKS }),
  walk2: expandRuns({ cat: `${BODY}|${EARS}|${TAIL}|12,3,2|12,11,2`, eye: EYES, pink: CHEEKS }),
  happy: expandRuns({
    cat: `${BODY}|${EARS}|6,14,1|${TAIL}|12,2,2|12,10,2`,
    eye: "5,3,1|5,10,1|6,2,1|6,4,1|6,9,1|6,11,1",
    pink: CHEEKS,
  }),
  alert: expandRuns({
    cat:
      [5, 6, 7, 8, 9, 10, 11, 12].map((y) => `${y},1,12`).join("|") +
      "|1,1,1|1,12,1|2,1,1|2,12,1|3,1,1|3,12,1|4,1,3|4,10,3|" +
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map((y) => `${y},15,1`).join("|") +
      "|10,13,3|13,2,2|13,10,2",
    eye: "6,3,1|6,10,1|7,3,1|7,10,1|8,3,1|8,10,1",
    pink: "9,2,2|9,10,2",
  }),
  sleep: expandRuns({
    cat: [5, 6, 7, 8, 9, 10, 11, 12].map((y) => `${y},1,12`).join("|") + "|4,1,3|4,10,3|12,13,3",
    eye: "8,2,2|8,10,2",
    pink: "9,2,2|9,10,2",
  }),
};

export const ZED_SMALL = expandRuns({ zz: "0,0,3|1,2,1|2,1,1|3,0,1|4,0,3" });
export const ZED_BIG = expandRuns({ zz: "0,0,4|1,3,1|2,2,1|3,1,1|4,0,1|5,0,4" });

export const FEET = { idle: 13, blink: 13, walk1: 13, walk2: 13, happy: 13, alert: 14, sleep: 13 };
export const SANTA_CAP_TOP = { idle: -2, blink: -2, walk1: -2, walk2: -2, happy: -2, alert: -1, sleep: -1 };

export const SANTA_CAP = rects([
  [5, 0, 3, 1, "holly"],
  [4, 1, 5, 1, "holly"],
  [3, 2, 5, 1, "holly"],
  [3, 3, 5, 1, "holly"],
  [2, 4, 6, 1, "holly"],
  [5, 0, 1, 1, "hollyHi"],
  [4, 1, 1, 1, "hollyHi"],
  [3, 2, 1, 1, "hollyHi"],
  [2, 4, 1, 1, "hollyHi"],
  [9, 0, 2, 2, "snow"],
  [10, 1, 1, 1, "frostRim"],
  [2, 5, 6, 1, "snow"],
  [3, 5, 1, 1, "frostRim"],
  [6, 5, 1, 1, "frostRim"],
]);

export const CANDY_CANE_CHARM = rects([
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

export const HOLLY_WREATH = rects([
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

export const STOCKING_CLOSED = rects([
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

export const STOCKING_GIFT = rects([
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

export const MILK_PLATE = rects([
  [1, 2, 4, 3, "snow"],
  [5, 3, 1, 1, "snow"],
  [1, 4, 4, 1, "frostRim"],
  [0, 5, 11, 1, "snow"],
  [9, 5, 2, 1, "frostRim"],
  [2, 6, 7, 1, "zz"],
  [6, 1, 1, 1, "gingerbread"],
  [9, 1, 1, 1, "gingerbread"],
  [6, 2, 4, 3, "gingerbread"],
  [6, 2, 2, 1, "gingerbreadHi"],
  [7, 3, 1, 1, "filament"],
  [9, 3, 1, 1, "filament"],
  [8, 4, 1, 1, "holly"],
]);

// Crimson cast-iron winter wish postbox (8 × 14 cells)
export function postboxSprite(openFlap = false) {
  return rects([
    [2, 0, 4, 1, "snow"],
    [1, 1, 6, 1, "snow"],
    [5, 1, 2, 1, "frostRim"],
    [1, 2, 6, 10, "holly"],
    [1, 2, 2, 10, "hollyHi"],
    [6, 2, 1, 10, "hollyDark"],
    [2, 4, 4, 1, "starGold"],
    [2, 5, 4, 1, openFlap ? "filament" : "door"],
    [3, 8, 2, 2, "starGold"],
    ...(openFlap ? [[3, 3, 2, 1, "glint"]] : []),
    [2, 12, 4, 2, "iron"],
    [1, 13, 6, 1, "iron"],
    [1, 13, 2, 1, "ironHi"],
  ]);
}

// Cat-ear pixel snowman with changeable winter headwear & glowing star wand (12 × 18 cells)
export function snowmanSprite(hatStyle = 0, wave = 0) {
  const hat =
    hatStyle === 1
      ? [
          // Golden star crown
          [4, 1, 5, 2, "starGold"],
          [4, 0, 1, 1, "filament"],
          [6, 0, 1, 1, "glint"],
          [8, 0, 1, 1, "filament"],
        ]
      : hatStyle === 2
        ? [
            // Rudolph antlers + holly berry
            [3, 0, 1, 2, "reins"],
            [2, 1, 2, 1, "reins"],
            [4, 2, 1, 1, "reins"],
            [9, 0, 1, 2, "reins"],
            [9, 1, 2, 1, "reins"],
            [8, 2, 1, 1, "reins"],
            [6, 2, 1, 1, "hollyHi"],
          ]
        : [
            // Classic silk top hat with crimson ribbon
            [4, 0, 5, 2, "iron"],
            [4, 0, 2, 2, "ironHi"],
            [4, 2, 5, 1, "holly"],
            [3, 3, 7, 1, "iron"],
          ];
  return rects([
    ...hat,
    // Snow cat ears
    [4, 3, 1, 1, "snow"],
    [8, 3, 1, 1, "snow"],
    // Head sphere (5 × 5)
    [4, 4, 5, 5, "snow"],
    [3, 5, 7, 3, "snow"],
    [8, 5, 2, 3, "frostRim"],
    [5, 6, 1, 1, "door"],
    [8, 6, 1, 1, "door"],
    [6, 7, 2, 1, "carrot"],
    // Fluttering crimson scarf
    [3, 9, 7, 1, "holly"],
    [4, 9, 2, 1, "hollyHi"],
    [8 + wave, 10, 2, 2, "holly"],
    [9 + wave, 12, 1, 1, "hollyHi"],
    // Lower snow body (7 × 7)
    [3, 10, 7, 7, "snow"],
    [2, 11, 9, 5, "snow"],
    [9, 12, 2, 4, "frostRim"],
    [4, 16, 6, 1, "frostRim"],
    [6, 12, 1, 1, "iron"],
    [6, 14, 1, 1, "iron"],
    // Twig arms + starlight wand
    [0, 11 - wave, 2, 1, "wood3"],
    [10, 11, 2, 1, "wood3"],
    [11, 8 - wave, 1, 3, "reins"],
    [11, 7 - wave, 1, 1, "glint"],
    [10, 7 - wave, 1, 1, "starGold"],
  ]);
}

// Twin-reindeer starlight sleigh (26 × 9 cells)
export function sleighSprite(stride) {
  const legsA =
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
  const legsB =
    stride === 0
      ? [
          [10, 6, 2, 1, "starGold"],
          [13, 6, 2, 1, "starGold"],
        ]
      : [
          [9, 5, 2, 1, "starGold"],
          [14, 6, 1, 2, "starGold"],
        ];
  return rects([
    // Lead Rudolph reindeer
    [2, 0, 1, 1, "filament"],
    [4, 0, 1, 1, "filament"],
    [3, 1, 1, 1, "filament"],
    [1, 2, 3, 1, "starGold"],
    [3, 3, 1, 1, "starGold"],
    [3, 4, 4, 2, "starGold"],
    [4, 4, 2, 1, "filament"],
    [0, 2, 1, 1, "hollyHi"],
    ...legsA,
    // Second reindeer in tandem harness
    [10, 0, 1, 1, "filament"],
    [12, 0, 1, 1, "filament"],
    [11, 1, 1, 1, "filament"],
    [9, 2, 3, 1, "starGold"],
    [11, 3, 1, 1, "starGold"],
    [11, 4, 4, 2, "starGold"],
    [12, 4, 2, 1, "filament"],
    ...legsB,
    // Golden harness & crimson Santa sleigh
    [7, 4, 3, 1, "reins"],
    [15, 4, 3, 1, "reins"],
    [18, 3, 1, 2, "starGold"],
    [19, 4, 6, 1, "starGold"],
    [19, 3, 4, 1, "filament"],
    [24, 2, 2, 2, "starGold"],
    [17, 6, 1, 1, "starGold"],
    [18, 7, 7, 1, "starGold"],
    [20, 5, 1, 2, "starGold"],
    [23, 5, 1, 2, "starGold"],
    [20, 1, 3, 3, "holly"],
    [21, 0, 2, 1, "holly"],
    [20, 1, 1, 1, "hollyHi"],
    [23, 2, 2, 1, "pineHi"],
  ]);
}

const CRESCENT_MOON = [
  "....###....",
  "..+#####...",
  ".+####.....",
  "+####......",
  "####.......",
  "####.......",
  "####.......",
  "+####......",
  ".+####.....",
  "..+#####...",
  "....###....",
];

const FULL_DISC = [
  "...#####...",
  ".+#######+.",
  ".#########.",
  "###########",
  "###########",
  "###########",
  "###########",
  "###########",
  ".#########.",
  ".+#######+.",
  "...#####...",
];

const ROOF = [4, 6, 7, 9, 10, 12, 13, 15, 16, 18, 19];
const WALL = 16;
const PEAK = 19;

// Cat-Crown Star Constellation in upper-left sky (8 stars + connecting edges)
export const CONSTELLATION_STARS = [
  [18, 36], // 0: left cheek
  [16, 18], // 1: left ear tip
  [28, 25], // 2: left brow
  [36, 21], // 3: crown jewel star
  [44, 25], // 4: right brow
  [56, 18], // 5: right ear tip
  [54, 36], // 6: right cheek
  [36, 44], // 7: heart chin
];

export const CONSTELLATION_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 0],
  [2, 4],
];

// 7 sculpted bough tiers for the towering 134-cell Nordmann Christmas Fir
export const FIR_TIERS = [
  { id: 0, topDy: 134, botDy: 117, topHW: 1.5, botHW: 9.5, lobes: 3 },
  { id: 1, topDy: 119, botDy: 101, topHW: 4.5, botHW: 14.5, lobes: 5 },
  { id: 2, topDy: 103, botDy: 84, topHW: 7.5, botHW: 19.5, lobes: 5 },
  { id: 3, topDy: 86, botDy: 66, topHW: 10.5, botHW: 24.0, lobes: 7 },
  { id: 4, topDy: 69, botDy: 48, topHW: 13.5, botHW: 28.5, lobes: 7 },
  { id: 5, topDy: 51, botDy: 29, topHW: 16.5, botHW: 32.5, lobes: 9 },
  { id: 6, topDy: 32, botDy: 10, topHW: 19.5, botHW: 36.0, lobes: 9 },
];

// 5 sweeping catenary-helix garlands draped across the 7 bough tiers
export const GARLAND_SWAGS = [
  { id: 0, x0: -6, y0: 120, x1: 11, y1: 104, sag: 2.6 },
  { id: 1, x0: -12, y0: 102, x1: 17, y1: 86, sag: 3.3 },
  { id: 2, x0: -18, y0: 84, x1: 22, y1: 67, sag: 4.0 },
  { id: 3, x0: -23, y0: 65, x1: 27, y1: 46, sag: 4.7 },
  { id: 4, x0: -29, y0: 44, x1: 32, y1: 17, sag: 5.4 },
];

// 12 hand-pixelated musical ornaments (full 12-note music box scale across the 7 tiers!)
export const ORNAMENT_SPECS = [
  { id: 0, name: "冬青红琉璃球", tier: 0, dx: 3, dy: 121, kind: "bauble", note: 523.25 },
  { id: 1, name: "冰晶八芒星", tier: 1, dx: -6, dy: 107, kind: "icestar", note: 587.33 },
  { id: 2, name: "红白拐杖糖", tier: 2, dx: 10, dy: 92, kind: "cane", note: 659.25 },
  { id: 3, name: "水晶雪花球", tier: 2, dx: -11, dy: 88, kind: "snowglobe", note: 698.46 },
  { id: 4, name: "红胸小知更鸟", tier: 3, dx: 16, dy: 74, kind: "robin", note: 783.99 },
  { id: 5, name: "金铜小铃铛", tier: 3, dx: -13, dy: 72, kind: "bell", note: 880.0 },
  { id: 6, name: "猫耳姜饼人", tier: 4, dx: 15, dy: 56, kind: "ginger", note: 987.77 },
  { id: 7, name: "蓝宝石冰柱坠", tier: 4, dx: -16, dy: 53, kind: "prism", note: 1046.5 },
  { id: 8, name: "守夜小提灯", tier: 5, dx: -18, dy: 38, kind: "lantern", note: 1174.66 },
  { id: 9, name: "丝绒蝴蝶结", tier: 5, dx: 20, dy: 35, kind: "bow", note: 1318.51 },
  { id: 10, name: "发条小木马", tier: 6, dx: 13, dy: 19, kind: "horse", note: 1396.91 },
  { id: 11, name: "覆雪金松果", tier: 6, dx: -21, dy: 18, kind: "cone", note: 1567.98 },
];

// 4 hanging crimson-and-gold pixel wish talismans (祈愿红笺) on outer bough tips
export const WISH_SLIP_SPECS = [
  { id: 0, dx: -31, dy: 20, tier: 6 },
  { id: 1, dx: 29, dy: 33, tier: 5 },
  { id: 2, dx: -24, dy: 51, tier: 4 },
  { id: 3, dx: 21, dy: 69, tier: 3 },
];

// 4 hand-pixelated gift boxes nestled around the cedar trunk (Gift #3 holds Meiqiu's golden fish!)
export const GIFT_SPECS = [
  { id: 0, name: "红丝带礼盒", dx: -26, w: 9, h: 8, body: "holly", hi: "hollyHi", rib: "starGold" },
  { id: 1, name: "花园蓝礼盒", dx: -15, w: 10, h: 9, body: "g3", hi: "g4", rib: "snow" },
  { id: 2, name: "冷杉绿礼盒", dx: 8, w: 9, h: 7, body: "pine", hi: "pineHi", rib: "starGold" },
  { id: 3, name: "小鱼干金礼盒", dx: 19, w: 8, h: 8, body: "reins", hi: "starGold", rib: "hollyHi" },
];

export function createLayout(w = 220, h = 248) {
  const ground = h - 11;
  const treeCx = 75;
  const fence = { x: 4, w: 25 };
  const postbox = { x: 30, y: ground - 14, w: 8, h: 14 };
  const snowman = { x: 115, y: ground - 17, w: 12, h: 18 };
  const streetlamp = { x: 156, postX: 162, topY: ground - 44, w: 9, h: 44 };
  const house = { x: w - 44, w: 39 };
  const chimney = { x: w - 44 + PEAK + 8, y: ground - WALL - ROOF.length + 2, w: 4, h: 6 };
  const hillTower = { x: 139, y: ground - 49, w: 7, h: 12 };
  const moon = { x: w - 33, y: 23 };
  const milk = { x: house.x - 12, y: ground - 7, w: 11, h: 7 };
  const stocking = { x: fence.x + 9, y: ground - 9, w: 8, h: 12 };
  const wreath = { x: house.x + PEAK - 4, y: ground - 15, w: 9, h: 9 };
  const star = { x: treeCx, y: ground - 139 };
  const lawn = { minX: 127, maxX: streetlamp.x - 16 };
  return {
    w,
    h,
    ground,
    treeCx,
    fence,
    postbox,
    snowman,
    streetlamp,
    house,
    chimney,
    hillTower,
    moon,
    milk,
    stocking,
    wreath,
    star,
    lawn,
  };
}

export function ornamentSprite(kind, lit, sway = 0) {
  if (kind === "bauble") {
    return rects([
      [2, 0, 2, 1, "starGold"],
      [1, 1, 4, 4, lit ? "holly" : "hollyDark"],
      [0, 2, 6, 2, lit ? "holly" : "hollyDark"],
      [1, 1, 2, 2, lit ? "hollyHi" : "holly"],
      ...(lit ? [[2, 2, 1, 1, "filament"]] : []),
    ]);
  }
  if (kind === "icestar") {
    return rects([
      [3, 0, 1, 7, lit ? "lamp" : "g2"],
      [0, 3, 7, 1, lit ? "lamp" : "g2"],
      [2, 2, 3, 3, lit ? "frostRim" : "g3"],
      [3, 3, 1, 1, lit ? "glint" : "lamp"],
    ]);
  }
  if (kind === "cane") {
    return rects([
      [1, 0, 3, 1, lit ? "snow" : "frostRim"],
      [0, 1, 2, 2, lit ? "holly" : "hollyDark"],
      [3, 1, 2, 6, lit ? "snow" : "frostRim"],
      [3, 2, 2, 1, lit ? "holly" : "hollyDark"],
      [3, 4, 2, 1, lit ? "holly" : "hollyDark"],
      [3, 6, 2, 1, lit ? "holly" : "hollyDark"],
    ]);
  }
  if (kind === "snowglobe") {
    return rects([
      [1, 0, 4, 1, lit ? "frostRim" : "g2"],
      [0, 1, 6, 4, lit ? "ice" : "g2"],
      [1, 1, 4, 3, lit ? "snow" : "frostRim"],
      [2, 2, 2, 2, lit ? "glint" : "pine"],
      [1, 5, 4, 2, lit ? "starGold" : "reins"],
    ]);
  }
  if (kind === "robin") {
    const wingY = sway !== 0 ? 1 : 2;
    return rects([
      [3, 0, 3, 2, lit ? "holly" : "brick"],
      [6, 1, 1, 1, "starGold"], // tiny beak
      [4, 1, 1, 1, lit ? "glint" : "eye"],
      [1, 2, 5, 3, lit ? "gingerbreadHi" : "gingerbread"],
      [3, 2, 3, 2, lit ? "hollyHi" : "holly"], // red robin breast
      [0, 3, 2, 1, "wood3"], // tail
      [2, wingY, 2, 2, lit ? "filament" : "reins"], // wing
      [3, 5, 2, 1, "starGold"],
    ]);
  }
  if (kind === "bell") {
    const clapper = 2 + sway;
    return rects([
      [2, 0, 2, 1, "reins"],
      [1, 1, 4, 3, lit ? "starGold" : "goldShade"],
      [0, 4, 6, 1, lit ? "starGold" : "goldShade"],
      [1, 1, 1, 3, lit ? "filament" : "starGold"],
      [clapper, 5, 2, 1, lit ? "hollyHi" : "holly"],
    ]);
  }
  if (kind === "ginger") {
    return rects([
      [1, 0, 1, 1, "gingerbread"],
      [4, 0, 1, 1, "gingerbread"],
      [1, 1, 4, 4, "gingerbread"],
      [0, 2, 6, 2, "gingerbread"],
      [1, 1, 2, 1, "gingerbreadHi"],
      [2, 2, 1, 1, lit ? "filament" : "snow"],
      [4, 2, 1, 1, lit ? "filament" : "snow"],
      [2, 4, 2, 1, "holly"],
    ]);
  }
  if (kind === "prism") {
    return rects([
      [2, 0, 2, 1, "starGold"],
      [2, 1, 2, 6, lit ? "lamp" : "g2"],
      [1, 2, 4, 3, lit ? "violet" : "g3"],
      [2, 2, 2, 2, lit ? "glint" : "frostRim"],
      [2, 7, 2, 1, lit ? "filament" : "lamp"],
    ]);
  }
  if (kind === "lantern") {
    return rects([
      [2, 0, 2, 1, "wood3"],
      [1, 1, 4, 1, "wood2"],
      [1, 2, 4, 4, lit ? "starGold" : "goldShade"],
      [2, 2, 2, 3, lit ? "filament" : "starGold"],
      [1, 6, 4, 1, "wood2"],
    ]);
  }
  if (kind === "bow") {
    return rects([
      [0, 0, 2, 3, lit ? "holly" : "hollyDark"],
      [4, 0, 2, 3, lit ? "holly" : "hollyDark"],
      [0, 0, 1, 1, lit ? "hollyHi" : "holly"],
      [2, 1, 2, 2, lit ? "starGold" : "goldShade"],
      [1, 3, 1, 2, lit ? "holly" : "hollyDark"],
      [4, 3, 1, 2, lit ? "holly" : "hollyDark"],
    ]);
  }
  if (kind === "horse") {
    return rects([
      [1, 0, 2, 2, lit ? "snow" : "frostRim"],
      [0, 1, 1, 1, lit ? "starGold" : "reins"],
      [1, 2, 4, 2, lit ? "snow" : "frostRim"],
      [2, 2, 2, 1, lit ? "hollyHi" : "holly"], // saddle
      [1, 4, 1, 2, lit ? "snow" : "frostRim"],
      [4, 4, 1, 2, lit ? "snow" : "frostRim"],
      [0, 6, 6, 1, lit ? "starGold" : "reins"], // curved rocker
    ]);
  }
  return rects([
    [2, 0, 2, 1, "snow"],
    [1, 1, 4, 2, lit ? "starGold" : "reins"],
    [0, 2, 6, 2, lit ? "reins" : "wood2"],
    [1, 4, 4, 2, lit ? "starGold" : "reins"],
    [2, 6, 2, 1, lit ? "filament" : "wood3"],
    ...(lit ? [[2, 2, 2, 1, "filament"], [1, 4, 2, 1, "filament"]] : []),
  ]);
}

export function wishSlipSprite(sway = 0, highlighted = false) {
  return rects([
    [2, 0, 1, 2, "starGold"],
    [1 + sway, 2, 3, 5, highlighted ? "hollyHi" : "holly"],
    [1 + sway, 2, 3, 1, "starGold"],
    [2 + sway, 4, 1, 2, "filament"],
    [2 + sway, 7, 1, 2, "starGold"],
  ]);
}

export function skyLanternSprite(flicker = 0, size = "lg") {
  if (size === "sm") {
    return rects([
      [1, 0, 2, 3, "lanternPaper"],
      [0, 1, 4, 1, "lanternPaper"],
      [1, 1, 2, 1, "lanternCore"],
      [1, 3, 2, 1, "holly"],
    ]);
  }
  if (size === "md") {
    return rects([
      [1, 0, 3, 1, "lanternRib"],
      [0, 1, 5, 3, "lanternPaper"],
      [1, 1, 3, 2, "lanternCore"],
      [2, 1 + flicker, 1, 1, "glint"],
      [1, 4, 3, 1, "lanternRib"],
      [2, 5, 1, 1, "holly"],
    ]);
  }
  return rects([
    [2, 0, 3, 1, "lanternRib"],
    [1, 1, 5, 5, "lanternPaper"],
    [0, 2, 7, 3, "lanternPaper"],
    [2, 2, 3, 3, "lanternCore"],
    [3, 2 + flicker, 1, 2, "glint"],
    [2, 6, 3, 1, "lanternRib"],
    [3, 7, 1, 2, "holly"],
  ]);
}

// Precompute continuous catenary garland nodes across the 5 sweeping swags
export function computeGarlandNodes(l, tierSway = [0, 0, 0, 0, 0, 0, 0]) {
  const nodes = [];
  let globalIdx = 0;
  GARLAND_SWAGS.forEach((g, sIdx) => {
    const dx = g.x1 - g.x0;
    const dy = g.y1 - g.y0;
    const steps = Math.max(18, Math.round(Math.sqrt(dx * dx + dy * dy)));
    const dir = sIdx % 2 === 0 ? 1 : -1;
    const tierIdx = Math.min(FIR_TIERS.length - 1, sIdx + 1);
    const sway = Math.round(tierSway[tierIdx] || 0);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = (sIdx + t) / GARLAND_SWAGS.length;
      const lx = dir === 1 ? g.x0 + dx * t : g.x1 - dx * t;
      const ly = dir === 1 ? g.y0 + dy * t : g.y1 - dy * t;
      const sag = Math.sin(t * Math.PI) * g.sag;
      nodes.push({
        x: Math.round(l.treeCx + sway + lx),
        y: Math.round(l.ground - ly + sag),
        u,
        sIdx,
        localIdx: i,
        idx: globalIdx++,
      });
    }
  });
  return nodes;
}

const PINE_RAMP = ["pineShadow", "pineDark", "pine", "pineHi", "pineTip", "filament"];

const SKY_HALO_BG = new Set([
  "auroraHi",
  "auroraMid",
  "auroraDeep",
  "auroraBlue",
  "auroraViolet",
  "star",
  "star2",
  "star3",
  "starGold",
]);

function isSkyHaloTarget(cur) {
  return !cur || SKY_HALO_BG.has(cur);
}

export function renderGardenFrame(l: any, state: any = {}, outKeys: Array<string | null> | null = null): Array<string | null> {
  const {
    night = true,
    time = 0,
    still = false,
    litOrnaments = [true, false, false, true, true, false, false, true, false, false, true, false],
    tierSway: rawTierSway = [0, 0, 0, 0, 0, 0, 0],
    giftsOpen = [false, false, false, false],
    stockingLit = false,
    houseWarm = true,
    streetlampOn = true,
    postboxOpenUntil = 0,
    snowmanHat = 0,
    snowmanJump = 0,
    robinHopUntil = 0,
    wreathRingUntil = 0,
    towerLit = true,
    constellationGlow = 0,
    auroraPlucks = [],
    milkWarmUntil = 0,
    auroraBoost = 0,
    ripples = [],
    wishLanterns = [],
    flyingLetters = [],
    meteors = [],
    smokeHearts = [],
    skyDrops = [],
    fireworks = [],
    trails = [],
    sleigh = null,
    sparks = [],
    snowFlakesExtra = [],
    yarn = { x: 129, rolling: false },
    cat = { x: 138, dir: -1, pose: "idle", petUntil: 0, jumpY: 0 },
    prints = [130, 138, 146],
    hoveredWish = -1,
  } = state;

  const tierSway = rawTierSway.map((v) => Math.round(v || 0));
  const { w, h, ground: G, treeCx } = l;
  const totalCells = w * h;
  const totalOrnaments = ORNAMENT_SPECS.length;
  const keys = outKeys && outKeys.length === totalCells ? outKeys.fill(null) : new Array(totalCells).fill(null);

  const set = (x, y, key) => {
    const xi = Math.round(x);
    const yi = Math.round(y);
    if (xi >= 0 && xi < w && yi >= 0 && yi < h && key) keys[yi * w + xi] = key;
  };
  const get = (x, y) => {
    const xi = Math.round(x);
    const yi = Math.round(y);
    if (xi < 0 || xi >= w || yi < 0 || yi >= h) return null;
    return keys[yi * w + xi];
  };
  const rect = (x, y, rw, rh, key) => {
    for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) set(x + i, y + j, key);
  };
  const putSprite = (dots, ox, oy, mirror = false, spanW = 14) => {
    for (const [dx, dy, key] of dots) {
      set(ox + (mirror ? spanW - 1 - dx : dx), oy + dy, key);
    }
  };

  const litCount = litOrnaments.filter(Boolean).length;
  const fullBloom = litCount >= totalOrnaments;
  const litRatio = litCount / totalOrnaments;
  const streamStrength = 0.38 + litRatio * 0.62;

  // 1. DUAL-CURTAIN BAYER BOREALIS + INTERACTIVE AURORA HARP PILLARS + CONSTELLATION + STARFIELD
  if (night) {
    const auroraAmp = Math.min(0.64, (fullBloom ? 0.54 : litRatio >= 0.4 ? 0.28 : 0.16) + auroraBoost * 0.35);
    for (let x = 4; x < w - 4; x++) {
      const archY =
        34 +
        Math.sin(x * 0.034 + (still ? 0.8 : time * 0.38)) * 13 +
        Math.cos(x * 0.079 - (still ? 0 : time * 0.24)) * 5;
      let pluckLift = 0;
      for (const pl of auroraPlucks) {
        const distX = Math.abs(x - pl.x);
        if (distX < 9) pluckLift += (1 - distX / 9) * pl.strength;
      }
      const bandHalfH = 12 + Math.sin(x * 0.09 + 1.1) * 4 + pluckLift * 9;
      const harpRay = (x + (still ? 0 : Math.floor(time * 2.5))) % 3 === 0 ? 1.18 : 0.76;

      for (
        let y = Math.max(3, Math.floor(archY - bandHalfH));
        y <= Math.min(G - 98, Math.ceil(archY + bandHalfH));
        y++
      ) {
        if (Math.hypot(x - l.moon.x, y - l.moon.y) < 12) continue;
        const dyNorm = Math.abs(y - archY) / Math.max(1, bandHalfH);
        const val = (1 - dyNorm) ** 1.42 * (auroraAmp + pluckLift * 0.45) * harpRay;
        const thresh = (BAYER4[y & 3][x & 3] + 0.5) / 16;
        if (val > thresh) {
          const phase = Math.sin(x * 0.042 + (still ? 0 : time * 0.2));
          if (pluckLift > 0.35 && val > 0.52) {
            set(x, y, val > 0.74 ? "filament" : "lamp");
          } else if (phase > 0.32) {
            set(x, y, val > 0.44 ? "g2" : val > 0.25 ? "auroraBlue" : "auroraViolet");
          } else {
            set(x, y, val > 0.42 ? "auroraHi" : val > 0.23 ? "auroraMid" : "auroraDeep");
          }
        }
      }
    }

    // Crisp Starfield
    for (let i = 0; i < Math.round(w * 0.48); i++) {
      const sx = Math.floor(hash(i, 1) * w);
      const sy = Math.floor(hash(i, 2) * (G - 42));
      if (Math.hypot(sx - l.moon.x, sy - l.moon.y) < 11) continue;
      const tw = !still && Math.sin(time * 2.2 + i * 1.7) > 0.86;
      set(sx, sy, tw ? "star3" : hash(i, 3) > 0.74 ? "star2" : "star");
    }

    // Scattered 5-px Cross Stars
    for (const [cx, cy] of [
      [88, 16],
      [118, 22],
      [148, 44],
      [204, 54],
      [28, 78],
      [126, 76],
      [172, 84],
    ]) {
      const glintNow = (fullBloom || !still) && Math.sin(time * 2.8 + cx) > 0.55;
      set(cx, cy, glintNow ? "glint" : "star3");
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        set(cx + dx, cy + dy, glintNow ? "lamp" : "star2");
      }
    }

    // Cat-Crown Constellation in upper-left sky (illuminates dotted star-lines when hovered/clicked or in fullBloom!)
    const cGlow = Math.max(constellationGlow, fullBloom ? 0.55 : 0);
    if (cGlow > 0.05) {
      for (const [aIdx, bIdx] of CONSTELLATION_EDGES) {
        const [x0, y0] = CONSTELLATION_STARS[aIdx];
        const [x1, y1] = CONSTELLATION_STARS[bIdx];
        const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        for (let s = 2; s < steps - 1; s += 2) {
          const px = Math.round(x0 + ((x1 - x0) * s) / steps);
          const py = Math.round(y0 + ((y1 - y0) * s) / steps);
          set(px, py, cGlow > 0.7 && s % 4 === 0 ? "starGold" : "iceHaloMid");
        }
      }
    }
    CONSTELLATION_STARS.forEach(([sx, sy], idx) => {
      const bright = cGlow > 0.2 || (!still && Math.sin(time * 2.6 + idx) > 0.6);
      set(sx, sy, cGlow > 0.5 ? "glint" : bright ? "filament" : "star3");
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        set(sx + dx, sy + dy, cGlow > 0.5 ? (idx === 3 || idx === 7 ? "starGold" : "lamp") : "star2");
      }
    });
  }

  // 2. CELESTIAL BODY (Crescent Moon with soft Bayer halo at night / Solstice Sun by day)
  const moonArt = night ? CRESCENT_MOON : FULL_DISC;
  const moonCy = night ? l.moon.y : l.moon.y + 6;
  if (night) {
    for (let oy = -9; oy <= 9; oy++) {
      for (let ox = -9; ox <= 9; ox++) {
        const d = Math.hypot(ox, oy);
        if (d > 9 || d < 5) continue;
        const v = (1 - (d - 5) / 4.5) * 0.35;
        if (v > (BAYER4[(moonCy + oy) & 3][(l.moon.x + ox) & 3] + 0.5) / 16) {
          set(l.moon.x + ox, moonCy + oy, "iceHalo");
        }
      }
    }
  }
  const MOON_MAP = night ? { "#": "moon", "+": "moon2" } : { "#": "sunGold", "+": "sunEdge" };
  moonArt.forEach((row, j) => {
    [...row].forEach((ch, i) => {
      if (MOON_MAP[ch]) set(l.moon.x - 5 + i, moonCy - 5 + j, MOON_MAP[ch]);
    });
  });

  // 3. MULTI-LAYER ALPINE SNOW PEAKS, DISTANT SPRUCE RIDGE & HILLTOP WATCHTOWER LANTERN
  for (let x = 0; x < w; x++) {
    // Far snow-crested mountain range framing left & right valley
    const farTop =
      G -
      36 -
      Math.max(0, Math.sin((x - 95) / 26) * 14) -
      Math.max(0, Math.cos(x / 19) * 8) +
      Math.sin(x / 7) * 1.5;
    for (let y = Math.floor(farTop); y < G; y++) {
      const d = y - farTop;
      if (d < 2.4 && (x + y) % 2 === 0) set(x, y, "farSnow");
      else set(x, y, "farPeak");
    }
  }

  // Tiny distant hilltop chapel / watchtower silhouette on the right alpine crest (clickable!)
  if (l.hillTower) {
    const tx = l.hillTower.x;
    const ty = l.hillTower.y;
    rect(tx + 2, ty, 3, 2, "farSnow");
    set(tx + 3, ty - 1, "farSnow");
    rect(tx + 1, ty + 2, 5, 9, "midRidge");
    if (night && towerLit) {
      const tw = !still && Math.sin(time * 3.2) > 0.7 ? "glint" : "starGold";
      rect(tx + 3, ty + 4, 2, 2, tw);
      set(tx + 3, ty + 3, "amberHaloMid");
    }
  }

  // Midground ridge + miniature distant spruce silhouettes
  for (let x = 0; x < w; x++) {
    const midTop = G - 24 + 5 * Math.sin(x / 21 + 0.6) + 2.5 * Math.cos(x / 11);
    for (let y = Math.floor(midTop); y < G; y++) {
      if (y > midTop + 2 || (x + y) % 2 === 0) set(x, y, "midRidge");
    }
  }
  for (const sx of [8, 17, 26, 38, 114, 123, 131, 148, 156, 168, 214]) {
    const base = Math.floor(G - 22 + 4 * Math.sin(sx / 21 + 0.6));
    const sh = 6 + (sx % 4);
    for (let r = 0; r < sh; r++) {
      const hw = Math.floor((r + 1) * 0.45);
      rect(sx - hw, base - sh + r, hw * 2 + 1, 1, r === 0 ? "farSnow" : "farPine");
    }
  }

  // Foreground rolling hill (exact scene.ts checkerboard dither)
  for (let x = 0; x < w; x++) {
    const top = G - 16 + 4 * Math.sin(x / 23) + 2.5 * Math.sin(x / 9 + 1.3);
    for (let y = Math.floor(top); y < G; y++) {
      if (y > top + 3 || (x + y) % 2 === 0) set(x, y, "hill");
    }
  }

  // 4. SOIL, PEBBLES & SNOWY GARDEN FLOOR
  for (let y = G; y < h; y++) {
    for (let x = 0; x < w; x++) {
      set(x, y, (x + y) % 2 === 0 && hash(x, y, 1) > 0.55 ? "soil2" : "soil");
    }
  }
  rect(0, G, w, 1, "soilTop");
  for (let i = 0; i < Math.round(w / 5); i++) {
    set(Math.floor(hash(i, 9) * w), G + 2 + Math.floor(hash(i, 8) * 8), "pebble");
  }

  // Bayer-dithered golden snow reflection pool beneath the Christmas tree & streetlamp at night!
  if (night) {
    const treeGlow = 0.25 + litRatio * 0.55;
    for (let x = treeCx - 38; x <= treeCx + 38; x++) {
      const norm = 1 - Math.abs(x - treeCx) / 38;
      for (let dy = 0; dy <= 4; dy++) {
        const v = norm * (1 - dy / 5) * treeGlow;
        if (v > (BAYER4[(G + dy) & 3][x & 3] + 0.5) / 16) {
          set(x, G + dy, dy === 0 ? "warmGlassShade" : "amberHaloMid");
        }
      }
    }
  }

  // 5. FROSTED PICKET FENCE + CRIMSON WISH POSTBOX
  {
    const { x: fx, w: fw } = l.fence;
    for (let x = fx; x < fx + fw - 2; x += 6) {
      rect(x, G - 9, 3, 9, "wood2");
      set(x + 1, G - 10, "wood2");
      rect(x, G - 9, 1, 9, "wood3");
      rect(x, G - 10, 3, 1, "snow");
    }
    rect(fx, G - 7, fw, 1, "wood");
    rect(fx, G - 3, fw, 1, "wood");
    for (let x = fx + 1; x < fx + fw - 2; x++) {
      if (x >= l.stocking.x - 1 && x <= l.stocking.x + 8) continue;
      set(x, G - 7, (x + fx) % 5 === 0 ? "pineHi" : "pine");
      if ((x - fx) % 7 === 3) set(x, G - 7, "holly");
    }
    if (l.postbox) {
      putSprite(postboxSprite(time < postboxOpenUntil), l.postbox.x, l.postbox.y);
    }
  }

  // 6. VINTAGE WROUGHT-IRON STREETLAMP + TYNDALL BAYER GOLDEN LIGHT CONE
  if (l.streetlamp) {
    const { postX, topY } = l.streetlamp;
    const lx = postX - 6; // hanging lantern x = 156..160
    const ly = topY + 3;  // y = G - 41

    // Soft Bayer-dithered golden cone illuminating falling snow & path below
    if (night && streetlampOn) {
      for (let y = ly + 6; y < G + 2; y++) {
        const p = (y - (ly + 6)) / (G - (ly + 4));
        const halfW = 3 + p * 12;
        const cx = lx + 2.5 + p * 1.5;
        for (let x = Math.floor(cx - halfW); x <= Math.ceil(cx + halfW); x++) {
          const dxNorm = Math.abs(x - cx) / halfW;
          const v = (1 - dxNorm) ** 1.35 * (1 - p * 0.42) * 0.58;
          if (v > (BAYER4[y & 3][x & 3] + 0.5) / 16) {
            set(x, y, v > 0.36 ? "amberHaloMid" : "amberHalo");
          }
        }
      }
      // Dancing golden firefly / snow-dust motes inside the warm beam!
      for (let m = 0; m < 4; m++) {
        const mx = Math.round(lx + 1 + Math.sin(time * 1.8 + m * 1.9) * (3 + m));
        const my = Math.round(ly + 10 + ((m * 7 + (still ? 0 : time * 4)) % 22));
        set(mx, my, m % 2 === 0 ? "filament" : "starGold");
      }
    }

    // Cast-iron plinth & fluted post
    rect(postX - 2, G - 3, 5, 3, "iron");
    rect(postX - 1, G - 7, 3, 4, "iron");
    rect(postX, topY + 1, 2, G - topY - 8, "iron");
    rect(postX, topY + 2, 1, G - topY - 9, "ironHi");
    rect(postX - 1, topY, 4, 1, "snow");
    // Decorative scroll bracket arm
    rect(lx + 2, topY + 1, postX - (lx + 2) + 1, 1, "ironHi");
    set(lx + 1, topY + 2, "ironHi");
    set(postX - 1, topY + 3, "iron");
    // Hanging 4-pane brass & glass gaslight lantern
    rect(lx + 1, ly, 3, 1, "snow");
    rect(lx, ly + 1, 5, 1, "ironHi");
    rect(lx, ly + 2, 5, 4, streetlampOn && night ? "warmGlassShade" : "lampOff");
    if (streetlampOn && night) {
      rect(lx + 1, ly + 2, 3, 3, "filament");
      set(lx + 2, ly + 3, "glint");
    } else if (!night) {
      rect(lx + 1, ly + 2, 3, 3, "frostRim");
    }
    rect(lx + 1, ly + 6, 3, 1, "iron");
    set(lx + 2, ly + 7, "starGold");
  }

  // 7. ICONIC 39-CELL CAT-EAR COTTAGE + FROSTED CHIMNEY + DOOR WREATH
  {
    const peak = l.house.x + PEAK;
    const top = G - WALL;
    rect(peak - 16, top, 33, WALL, "wall");
    rect(peak - 16, top, 1, WALL, "wallEdge");
    rect(peak + 16, top, 1, WALL, "wallEdge");
    const rtop = top - ROOF.length;
    ROOF.forEach((hw, i) => {
      for (let x = peak - hw; x <= peak + hw; x++) {
        set(x, rtop + i, i > 1 && i % 3 === 1 ? "roof2" : "roof");
      }
      for (const d of [hw - 1, hw]) {
        set(peak - d, rtop + i, "ridge");
        set(peak + d, rtop + i, "ridge");
      }
    });
    rect(peak - 4, rtop, 9, 1, "ridge");
    for (const side of [-1, 1]) {
      const ex = peak + side * 4;
      rect(ex - 1, rtop - 1, 3, 1, "ridge");
      rect(side < 0 ? ex - 1 : ex, rtop - 2, 2, 1, "ridge");
      set(ex + side, rtop - 3, "ridge");
    }
    rect(peak - 2, G - 12, 5, 1, "door");
    rect(peak - 3, G - 11, 7, 11, "door");
    set(peak + 1, G - 8, "starGold");
    rect(peak - 2, G - 5, 5, 4, "wallEdge");
    rect(peak - 1, G - 4, 3, 3, "door");

    const litHouse = night ? houseWarm : false;
    for (const wx of [peak - 13, peak + 9]) {
      rect(wx, G - 13, 5, 7, "wallEdge");
      rect(wx - 1, G - 6, 7, 1, "wood3");
      rect(wx, G - 7, 5, 1, "snow");
      for (const wy of [G - 12, G - 11, G - 9, G - 8]) {
        for (let i = 0; i < 3; i++) {
          set(
            wx + 1 + i,
            wy,
            litHouse ? (i > 0 && (wy === G - 11 || wy === G - 8) ? "warmGlassShade" : "warmGlass") : "lampOff"
          );
        }
      }
      // Tiny red winter flower-pot / candle on window sill!
      if (litHouse) set(wx + 2, G - 8, "hollyHi");
    }
    // Eave fairy-light garland under cottage roof!
    for (let x = l.house.x + 2; x <= l.house.x + l.house.w - 3; x += 3) {
      set(x, top, night && houseWarm ? ((x + Math.floor(time * 3)) % 2 === 0 ? "starGold" : "hollyHi") : "pine");
    }

    const atticY = rtop + 5;
    for (let y = atticY - 2; y <= atticY + 2; y++) {
      for (let x = peak - 2; x <= peak + 2; x++) {
        if ((x - peak) ** 2 + (y - atticY) ** 2 <= 5) {
          set(x, y, litHouse ? (y > atticY ? "warmGlassShade" : "warmGlass") : "lampOff");
        }
      }
    }
    const cx = peak + 8;
    const cy = rtop + 2;
    rect(cx, cy, 4, 1, "snow");
    rect(cx, cy + 1, 4, 4, "brick");
    rect(cx, cy + 1, 1, 4, "brickLit");
    const drift = still ? 0 : Math.floor(time * 2) % 3;
    set(cx + 2 + (drift % 2), cy - 2 - (drift === 2 ? 1 : 0), "zz");
    set(cx + 3 + (drift === 1 ? 1 : 0), cy - 4 - (drift % 2), "zz");
    if (houseWarm && night) set(cx + 2 + ((drift + 1) % 2), cy - 6, "zz");

    // Rising clickable pixel heart-smoke puffs from chimney!
    for (const sh of smokeHearts) {
      const hx = Math.round(sh.x);
      const hy = Math.round(sh.y);
      const col = sh.pink ? "heart" : "snow";
      for (const [dx, dy] of [[-1, 0], [1, 0], [-2, 1], [0, 1], [2, 1], [-1, 2], [1, 2], [0, 3]]) {
        set(hx + dx, hy + dy, col);
      }
    }

    rect(peak - 6, rtop - 3, 3, 1, "snow");
    rect(peak + 4, rtop - 3, 3, 1, "snow");
    rect(peak - 4, rtop, 9, 1, "snow");
    for (const [dx, dy, sw] of [[-8, 2, 3], [5, 2, 3], [-12, 4, 3], [9, 4, 3], [-16, 7, 3], [13, 7, 3]]) {
      rect(peak + dx, rtop + dy, sw, 1, "snow");
    }
    rect(l.house.x, top - 1, 4, 2, "snow");
    rect(l.house.x + l.house.w - 4, top - 1, 4, 2, "snow");
    rect(l.house.x + 1, top + 1, 1, 2, "frostRim");
    rect(l.house.x + l.house.w - 2, top + 1, 1, 2, "frostRim");

    putSprite(HOLLY_WREATH, l.wreath.x, l.wreath.y);
    if (time < wreathRingUntil) {
      set(l.wreath.x + 4, l.wreath.y + 4, "glint");
      set(l.wreath.x + 1, l.wreath.y + 1, "filament");
      set(l.wreath.x + 7, l.wreath.y + 1, "filament");
    }
  }

  // 8. BLUE GARDEN GRASS TUFTS, WINTER SNOWDRIFTS & FLOWERS
  for (let x = 0; x < w; x++) {
    const underHouse = x >= l.house.x + 3 && x <= l.house.x + 35;
    const tall = underHouse ? 0 : Math.floor(hash(x, 5) ** 2 * 4);
    for (let j = 0; j < tall; j++) {
      set(x, G - 1 - j, j === tall - 1 && hash(x, 6) > 0.6 ? "g3" : "g2");
    }
    if (!underHouse) {
      set(x, G, hash(x, 14) > 0.3 ? "snow" : "g2");
      if (hash(x, 21) > 0.64) set(x, G - 1, "snow");
      if (x % 6 === 2) set(x, G + 1, "frostRim");
    } else {
      set(x, G, (x - l.house.x) % 5 === 0 ? "soilTop" : "g2");
    }
  }
  rect(l.house.x + PEAK - 4, G, 9, 1, "wood3");
  if (!night) {
    rect(l.milk.x - 28, G, 24, 1, "sunPatch");
  }
  for (const [fx, stem, petal] of [
    [41, 4, "g4"],
    [128, 4, "g4"],
    [152, 5, "pink"],
    [217, 4, "ink"],
  ]) {
    for (let j = 1; j <= stem; j++) set(fx, G - j, "g2");
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) set(fx + dx, G - stem - 1 + dy, petal);
    set(fx, G - stem - 1, "petalC");
  }

  // 9. CENTERPIECE: 134-CELL 7-TIER NORDMANN CHRISTMAS FIR + BIDIRECTIONAL FLOWING GARLANDS
  {
    rect(treeCx - 4, G - 10, 8, 10, "wood2");
    rect(treeCx - 4, G - 10, 2, 10, "wood3");
    rect(treeCx - 5, G - 2, 2, 2, "wood2");
    rect(treeCx + 4, G - 2, 2, 2, "wood");

    const garlandNodes = computeGarlandNodes(l, tierSway);
    const waveSpeed = still ? 0.22 : time * (0.42 + litRatio * 0.34);
    const headGold = 1 - (((waveSpeed) % 1 + 1) % 1);
    const headIce = ((waveSpeed * 0.85 + 0.45) % 1 + 1) % 1; // Counter-flowing ascending ice stream!
    const headRuby = 1 - (((waveSpeed + 0.5) % 1 + 1) % 1);

    const lightSources = [];
    const waveGain = !night ? 0 : fullBloom ? 1.05 : 0.3 + litRatio * 0.7;
    for (const [uPos, rad, bst] of [
      [headGold, fullBloom ? 18 : 11, 1.9],
      [headIce, fullBloom ? 16 : 9, 1.65],
      [headRuby, fullBloom ? 14 : 8, 1.35],
    ]) {
      const nd = garlandNodes[Math.min(garlandNodes.length - 1, Math.max(0, Math.round(uPos * (garlandNodes.length - 1))))];
      if (night && nd && (!still || fullBloom)) {
        lightSources.push({ x: nd.x, y: nd.y, r: rad, r2: rad * rad, boost: bst * waveGain });
      }
    }
    ORNAMENT_SPECS.forEach((o, idx) => {
      if (litOrnaments[idx]) {
        const sw = tierSway[o.tier] || 0;
        lightSources.push({ x: treeCx + sw + o.dx, y: G - o.dy, r: 7, r2: 49, boost: 1.0 });
      }
    });

    const rippleBands = ripples.map((rp) => {
      const minR = Math.max(0, rp.r - 4.5);
      const maxR = rp.r + 4.5;
      return { x: rp.x, y: rp.y, r: rp.r, maxR, minR2: minR * minR, maxR2: maxR * maxR };
    });

    for (const tier of FIR_TIERS) {
      const sway = tierSway[tier.id] || 0;
      const topY = G - tier.topDy;
      const botY = G - tier.botDy;
      const spanY = Math.max(1, botY - topY);

      for (let y = topY; y <= botY + 2; y++) {
        const p = Math.min(1, Math.max(0, (y - topY) / spanY));
        const hw = tier.topHW + p * (tier.botHW - tier.topHW);
        const rowCx = treeCx + sway * (0.35 + 0.65 * p);

        for (let dx = -Math.ceil(hw) - 1; dx <= Math.ceil(hw) + 1; dx++) {
          const normX = hw > 0 ? dx / hw : 0;
          if (Math.abs(normX) > 1.03) continue;

          const scallop = Math.cos(normX * Math.PI * tier.lobes) * 1.6 + (hash(dx + 50, y, tier.id) - 0.5) * 0.7;
          const skirtLimit = botY + scallop - Math.abs(normX) * 1.2;
          if (y > skirtLimit) continue;

          const x = Math.round(rowCx + dx);
          const underShadow = tier.id > 0 && p < 0.24 ? -0.62 : 0;
          let light = -normX * 0.44 + (0.44 - p * 0.34) + underShadow + (hash(x, y, 4) - 0.5) * 0.26;

          for (let li = 0; li < lightSources.length; li++) {
            const ls = lightSources[li];
            const ldx = x - ls.x;
            const ldy = y - ls.y;
            if (ldx >= ls.r || ldx <= -ls.r || ldy >= ls.r || ldy <= -ls.r) continue;
            const d2 = ldx * ldx + ldy * ldy;
            if (d2 < ls.r2) light += (1 - Math.sqrt(d2) / ls.r) * ls.boost * 0.58;
          }
          for (let ri = 0; ri < rippleBands.length; ri++) {
            const rb = rippleBands[ri];
            const rdx = x - rb.x;
            const rdy = y - rb.y;
            if (rdx >= rb.maxR || rdx <= -rb.maxR || rdy >= rb.maxR || rdy <= -rb.maxR) continue;
            const d2 = rdx * rdx + rdy * rdy;
            if (d2 > rb.minR2 && d2 < rb.maxR2) {
              const rDist = Math.abs(Math.sqrt(d2) - rb.r);
              if (rDist < 4.5) light += (1 - rDist / 4.5) * 1.45;
            }
          }

          const dither = (x + y) % 2 === 1 ? 0.16 : -0.16;
          const band = Math.max(0, Math.min(PINE_RAMP.length - 2, Math.floor((light + dither + 0.78) * 2.15)));
          set(x, y, PINE_RAMP[band]);
        }
      }

      // Stepped snow caps + delicate glistening frost icicle tips on outer bough shoulders
      const capY = botY - 1;
      const capW = tier.id === 0 ? 3 : 5;
      const leftTipX = Math.round(treeCx + sway - tier.botHW + 1);
      const rightTipX = Math.round(treeCx + sway + tier.botHW - capW);
      rect(leftTipX, capY, capW, 1, "snow");
      set(leftTipX + 1, capY + 1, "frostRim");
      set(leftTipX, capY + 2, night && fullBloom ? "lamp" : "frostRim");
      rect(rightTipX, capY, capW, 1, "snow");
      set(rightTipX + capW - 2, capY + 1, "frostRim");
      set(rightTipX + capW - 1, capY + 2, night && fullBloom ? "lamp" : "frostRim");
    }

    // 10. LUSH DUAL-STREAM FLOWING LIGHT GARLANDS + BAYER HALOS + HANGING CRYSTAL DROPS
    for (const n of garlandNodes) {
      const dGold = Math.min(Math.abs(n.u - headGold), 1 - Math.abs(n.u - headGold));
      const dIce = Math.min(Math.abs(n.u - headIce), 1 - Math.abs(n.u - headIce));
      const dRuby = Math.max(0, Math.min(Math.abs(n.u - headRuby), 1 - Math.abs(n.u - headRuby)));
      const cGold = Math.max(0, 1 - dGold * (fullBloom ? 3.0 : 5.8)) * (still && !fullBloom ? 0.55 : waveGain);
      const cIce = Math.max(0, 1 - dIce * (fullBloom ? 3.4 : 6.4)) * (still && !fullBloom ? 0.5 : waveGain);
      const cRuby = Math.max(0, 1 - dRuby * (fullBloom ? 4.2 : 7.5)) * (still && !fullBloom ? 0.4 : waveGain * 0.85);
      const peak = Math.max(cGold, cIce, cRuby);

      if (peak > 0.2 && night) {
        const rad = fullBloom ? 4 : 3;
        const rad2 = rad * rad;
        for (let oy = -rad; oy <= rad; oy++) {
          for (let ox = -rad; ox <= rad; ox++) {
            const d2 = ox * ox + oy * oy;
            if (d2 > rad2 || d2 < 1) continue;
            const dist = Math.sqrt(d2);
            const falloff = (1 - dist / (rad + 0.5)) * peak * streamStrength;
            if (falloff > (BAYER4[(n.y + oy) & 3][(n.x + ox) & 3] + 0.5) / 16) {
              const cur = get(n.x + ox, n.y + oy);
              if (isSkyHaloTarget(cur) || cur === "hill" || cur === "midRidge" || cur === "farPeak") {
                set(
                  n.x + ox,
                  n.y + oy,
                  cGold >= cIce
                    ? falloff > 0.48
                      ? "amberHaloMid"
                      : "amberHalo"
                    : falloff > 0.48
                      ? "iceHaloMid"
                      : "iceHalo"
                );
              }
            }
          }
        }
      }

      if (peak > 0.58) {
        set(n.x, n.y, peak > 0.82 ? "glint" : "filament");
        set(n.x, n.y - 1, cGold >= cIce ? "filament" : "frostRim");
        if (n.localIdx % 3 === 1) {
          set(n.x, n.y + 1, cGold >= cIce ? "starGold" : "lamp");
          if (fullBloom || litRatio > 0.5) set(n.x, n.y + 2, cGold >= cIce ? "filament" : "ice");
        }
      } else if (n.localIdx % 4 === 2) {
        const twinkle = !still && (n.idx + Math.floor(time * 4.5)) % 5 === 0;
        const bulbColor = n.idx % 3 === 0 ? "starGold" : n.idx % 3 === 1 ? "lamp" : "hollyHi";
        set(n.x, n.y, twinkle || fullBloom ? "filament" : bulbColor);
        if (fullBloom || litCount >= 6) set(n.x, n.y + 1, bulbColor);
      } else {
        set(n.x, n.y, fullBloom ? "starGold" : litCount >= 5 ? "goldShade" : "pineDark");
      }
    }

    // 11. 12 HAND-PIXELATED ORNAMENTS (including hopping Robin!) + 4 WISH SLIPS
    const bellSwing = still ? 0 : Math.round(Math.sin(time * 5) * (fullBloom ? 1 : 0));
    const robinActive = time < robinHopUntil;
    ORNAMENT_SPECS.forEach((o, idx) => {
      const sw = tierSway[o.tier] || 0;
      const hopY = o.kind === "robin" && robinActive ? Math.round(Math.abs(Math.sin(time * 16)) * 2) : 0;
      const ox = treeCx + sw + o.dx - 3;
      const oy = G - o.dy - 3 - hopY;
      const anim = o.kind === "bell" ? bellSwing : o.kind === "robin" && robinActive ? (Math.floor(time * 14) % 2) : 0;
      const spr = ornamentSprite(o.kind, litOrnaments[idx], anim);
      for (const [dx, dy] of spr) {
        for (const [px, py] of [[-1, 0], [1, 0], [0, 1]]) {
          const cur = get(ox + dx + px, oy + dy + py);
          if (cur && cur.startsWith("pine")) set(ox + dx + px, oy + dy + py, "pineShadow");
        }
      }
      putSprite(spr, ox, oy);
      if (o.kind === "robin" && robinActive) {
        // Musical bird-chirp note above the robin!
        const ny = oy - 3 - (Math.floor(time * 6) % 2);
        rect(ox + 6, ny, 2, 2, "filament");
        rect(ox + 7, ny - 2, 1, 2, "starGold");
      }
    });

    const slipSway = still ? 0 : Math.floor(time * 1.6) % 2 === 0 ? 0 : 1;
    WISH_SLIP_SPECS.forEach((ws, idx) => {
      const sw = tierSway[ws.tier] || 0;
      putSprite(wishSlipSprite((idx + slipSway) % 2 === 0 ? 0 : -1, hoveredWish === idx), treeCx + sw + ws.dx - 2, G - ws.dy);
    });

    // 12. GRAND 8-RAY BETHLEHEM COMPASS STAR + DOUBLE CORONA + ORBITING STARLIGHT MOTES
    const starX = l.star.x + (tierSway[0] || 0);
    const starY = l.star.y;
    if (night) {
      const haloR = fullBloom ? 16 : 10;
      const haloR2 = haloR * haloR;
      for (let oy = -haloR; oy <= haloR; oy++) {
        for (let ox = -haloR; ox <= haloR; ox++) {
          const d2 = ox * ox + oy * oy;
          if (d2 > haloR2 || d2 < 4) continue;
          const dist = Math.sqrt(d2);
          const ringBoost = fullBloom && Math.abs(dist - 11) < 1.6 ? 0.35 : 0;
          const v = (1 - dist / haloR) * (fullBloom ? 0.92 : 0.5) + ringBoost;
          if (v > (BAYER4[(starY + oy) & 3][(starX + ox) & 3] + 0.5) / 16) {
            const cur = get(starX + ox, starY + oy);
            if (isSkyHaloTarget(cur)) {
              set(starX + ox, starY + oy, v > 0.52 ? "amberHaloMid" : "amberHalo");
            }
          }
        }
      }
      if (fullBloom || litCount >= 6) {
        for (let m = 0; m < 4; m++) {
          const ang = (still ? 0.4 : time * 1.8) + (m * Math.PI) / 2;
          const mx = Math.round(starX + Math.cos(ang) * 11);
          const my = Math.round(starY + Math.sin(ang) * 6);
          set(mx, my, m % 2 === 0 ? "glint" : "lamp");
        }
      }
    }
    rect(starX - 1, starY + 4, 3, 2, "pine");
    const raySpan = fullBloom ? 9 : 6;
    rect(starX, starY - raySpan, 1, raySpan * 2 + 1, fullBloom ? "filament" : "starGold");
    rect(starX - raySpan, starY, raySpan * 2 + 1, 1, fullBloom ? "filament" : "starGold");
    for (const d of fullBloom ? [-5, -4, -3, -2, 2, 3, 4, 5] : [-3, -2, 2, 3]) {
      set(starX + d, starY + d, Math.abs(d) <= 2 ? "filament" : "starGold");
      set(starX + d, starY - d, Math.abs(d) <= 2 ? "filament" : "starGold");
    }
    rect(starX - 2, starY - 2, 5, 5, "starGold");
    rect(starX - 1, starY - 1, 3, 3, night ? "filament" : "starGold");
    set(starX, starY, night ? "glint" : "filament");
  }

  // 13. STOCKING + 4 INTERACTIVE GIFTS + CAT-EAR SNOWMAN + YARN BALL + MILK PLATE + MEIQIU
  putSprite(
    stockingLit || fullBloom ? STOCKING_GIFT : STOCKING_CLOSED,
    l.stocking.x,
    stockingLit || fullBloom ? G - 11 : G - 9
  );

  GIFT_SPECS.forEach((g, idx) => {
    const gx = treeCx + g.dx;
    const open = giftsOpen[idx];
    const bh = open ? g.h - 2 : g.h;
    const gy = G - bh;
    rect(gx, gy, g.w, bh, g.body);
    rect(gx, gy, 2, bh, g.hi);
    rect(gx + Math.floor(g.w / 2), gy, 1, bh, g.rib);
    if (!open) {
      rect(gx, gy + Math.floor(bh / 2), g.w, 1, g.rib);
      rect(gx + Math.floor(g.w / 2) - 2, gy - 1, 5, 1, g.rib);
      set(gx + Math.floor(g.w / 2), gy - 2, "filament");
    } else {
      const bob = still ? 0 : Math.floor(time * 3 + idx) % 2;
      if (idx === 0) {
        rect(gx + 3, gy - 3 - bob, 3, 2, "heart");
        set(gx + 4, gy - 4 - bob, "filament");
      } else if (idx === 1) {
        rect(gx + 3, gy - 4 - bob, 4, 3, "starGold");
        set(gx + 4, gy - 5 - bob, "glint");
        set(gx + 2, gy - 6 - bob, "lamp");
      } else if (idx === 2) {
        rect(gx + 3, gy - 4 - bob, 2, 2, "lamp");
        rect(gx + 4, gy - 6 - bob, 1, 3, "filament");
        set(gx + 5, gy - 6 - bob, "starGold");
      } else {
        // Golden dried fish (小鱼干!) for Meiqiu!
        rect(gx + 2, gy - 4 - bob, 4, 2, "starGold");
        set(gx + 1, gy - 4 - bob, "filament");
        set(gx + 6, gy - 5 - bob, "hollyHi");
        set(gx + 6, gy - 3 - bob, "hollyHi");
      }
    }
  });

  if (l.snowman) {
    const swWave = still ? 0 : Math.floor(time * 2.4) % 2;
    const jumpOff = Math.round(snowmanJump || 0);
    putSprite(snowmanSprite(snowmanHat, swWave), l.snowman.x, l.snowman.y - jumpOff);
  }

  if (yarn && yarn.x != null) {
    const yx = Math.round(yarn.x);
    const yy = G - 6;
    for (let y = 0; y < 6; y++) {
      for (let x = 0; x < 6; x++) {
        if ((x - 2.5) ** 2 + (y - 2.5) ** 2 <= 8) set(yx + x, yy + y, "holly");
      }
    }
    const turn = Math.floor(yx / 2) % 2;
    const marks = turn ? [[1, 1], [2, 2], [3, 3], [4, 2], [1, 4]] : [[4, 1], [3, 2], [2, 3], [1, 2], [4, 4]];
    for (const [mx, my] of marks) set(yx + mx, yy + my, "hollyHi");
  }

  putSprite(MILK_PLATE, l.milk.x, l.milk.y);
  if (night || time < milkWarmUntil) {
    const sShift = still ? 0 : Math.floor(time * 2.5) % 2;
    set(l.milk.x + 2 + sShift, l.milk.y + 1, time < milkWarmUntil ? "filament" : "zz");
    set(l.milk.x + 3 - sShift, l.milk.y, time < milkWarmUntil ? "heart" : "zz");
  }

  for (const px of prints) {
    set(px, G, "snowShade");
    set(px + 2, G, "snowShade");
  }
  {
    const rawPose = cat.pose || "idle";
    const pose = POSES[rawPose] ? rawPose : rawPose === "walkA" ? "walk1" : rawPose === "walkB" ? "walk2" : "idle";
    const lift = (pose === "sleep" ? 2 : 0) + Math.round(cat.jumpY || 0);
    const cx = Math.round(cat.x);
    const cy = G - FEET[pose] - lift;
    if (pose === "sleep") {
      rect(cx, G - 2, 15, 1, "pink");
      rect(cx - 1, G - 1, 17, 1, "cushion");
      putSprite(ZED_BIG, cx - 5, cy - 5);
      putSprite(ZED_SMALL, cx + 1, cy - 1);
    }
    putSprite(POSES[pose], cx, cy, cat.dir === 1, 14);
    putSprite(SANTA_CAP, cx + (cat.dir === 1 ? 0 : 2), cy + SANTA_CAP_TOP[pose], cat.dir === 1, 12);

    if (cat.petUntil > time) {
      const progress = 1 - Math.min(1, (cat.petUntil - time) / 1.1);
      const floatDy = Math.round(progress * 6);
      putSprite(CANDY_CANE_CHARM, cx + 3, cy - 11 - floatDy);
    }
  }

  // 14. SKY SPECTACLE: MULTI-DEPTH KONGMING LANTERNS, FLYING LETTERS, SLEIGH, SKY-DROPS, METEORS & DOUBLE-RING FIREWORKS
  for (const fl of flyingLetters) {
    const fx = Math.round(fl.x);
    const fy = Math.round(fl.y);
    const flap = Math.floor(time * 12) % 2;
    rect(fx, fy, 5, 3, "filament");
    rect(fx + 1, fy + 1, 3, 1, "starGold");
    set(fx + 2, fy + 1, "holly");
    // Tiny pixel wings!
    set(fx - 1, fy - flap, "glint");
    set(fx + 5, fy - flap, "glint");
  }

  for (const wl of wishLanterns) {
    const sz = wl.size || "lg";
    const swayAmp = sz === "sm" ? 1 : 2;
    const lx = Math.round(wl.x + (still ? 0 : Math.sin(time * 1.4 + wl.seed) * swayAmp));
    const ly = Math.round(wl.y);
    if (ly < -10 || ly > G - 8) continue;
    if (night) {
      const hRad = sz === "sm" ? 3 : sz === "md" ? 5 : 6;
      const hRad2 = hRad * hRad;
      const cxOff = sz === "sm" ? 1 : sz === "md" ? 2 : 3;
      for (let oy = -hRad; oy <= hRad; oy++) {
        for (let ox = -hRad; ox <= hRad; ox++) {
          const d2 = ox * ox + oy * oy;
          if (d2 > hRad2 || d2 < 2.25) continue;
          const dist = Math.sqrt(d2);
          const v = (1 - dist / (hRad + 0.5)) * (sz === "sm" ? 0.45 : 0.68);
          if (v > (BAYER4[(ly + cxOff + oy) & 3][(lx + cxOff + ox) & 3] + 0.5) / 16) {
            const cur = get(lx + cxOff + ox, ly + cxOff + oy);
            if (isSkyHaloTarget(cur)) {
              set(lx + cxOff + ox, ly + cxOff + oy, v > 0.38 ? "amberHaloMid" : "amberHalo");
            }
          }
        }
      }
    }
    putSprite(skyLanternSprite(still ? 0 : Math.floor(time * 6 + wl.seed) % 2, sz), lx, ly);
    if (wl.selected) {
      const wSpan = sz === "sm" ? 4 : sz === "md" ? 5 : 7;
      const hSpan = sz === "sm" ? 4 : sz === "md" ? 6 : 9;
      const pulse = still ? 0 : Math.floor(time * 4) % 2;
      const key = pulse === 0 ? "glint" : "starGold";
      set(lx - 2 - pulse, ly - 1 - pulse, key);
      set(lx + wSpan + 1 + pulse, ly - 1 - pulse, key);
      set(lx - 2 - pulse, ly + hSpan + pulse, key);
      set(lx + wSpan + 1 + pulse, ly + hSpan + pulse, key);
    }
  }

  if (sleigh) {
    const stride = still ? 0 : Math.floor(time * 8) % 2;
    const sx = Math.round(sleigh.x);
    const sy = Math.round(sleigh.y);
    putSprite(sleighSprite(stride), sx, sy);
    for (const [dx, dy, k] of [
      [27, 4, "filament"],
      [31, 3, "starGold"],
      [35, 5, "lamp"],
      [39, 4, "starGold"],
      [43, 5, "auroraHi"],
    ]) {
      set(sx + dx, sy + dy + ((dx + (still ? 0 : Math.floor(time * 6))) % 2), k);
    }
  }

  // Parachuting mini-presents dropped by the sleigh!
  for (const sd of skyDrops) {
    const dx = Math.round(sd.x + Math.sin(time * 3 + sd.seed) * 1.5);
    const dy = Math.round(sd.y);
    rect(dx - 2, dy - 4, 5, 1, "snow");
    rect(dx - 3, dy - 3, 7, 1, "frostRim");
    set(dx - 1, dy - 2, "star3");
    set(dx + 1, dy - 2, "star3");
    rect(dx - 1, dy - 1, 3, 3, sd.color || "holly");
    set(dx, dy - 1, "starGold");
    set(dx, dy, "filament");
  }

  // Streaking pixel shooting stars / meteors!
  for (const mt of meteors) {
    const len = mt.len || 12;
    const mag = Math.max(1, Math.hypot(mt.vx, mt.vy));
    const ux = mt.vx / mag;
    const uy = mt.vy / mag;
    for (let s = 0; s < len; s++) {
      const px = Math.round(mt.x - ux * s);
      const py = Math.round(mt.y - uy * s);
      if (s === 0) {
        set(px, py, "glint");
        for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) set(px + ox, py + oy, "filament");
      } else if (s < 4) {
        set(px, py, "filament");
      } else if (s < 8) {
        if (s % 2 === 0) set(px, py, "lamp");
        else set(px, py, "starGold");
      } else if (s % 2 === 0) {
        set(px, py, "iceHaloMid");
      }
    }
  }

  for (const tr of trails) {
    set(tr.x, tr.y, "glint");
    set(tr.x, tr.y + 2, "filament");
    set(tr.x, tr.y + 4, "starGold");
    set(tr.x, tr.y + 6, "goldShade");
  }

  // Double-ring chrysanthemum & weeping-willow fireworks!
  for (const fw of fireworks) {
    const age = fw.age != null ? fw.age : still ? 0.48 : time - fw.born;
    if (age < 0 || age > 1.75) continue;
    const rad = Math.min(16, age * 21);
    const drop = age > 0.5 ? (age - 0.5) ** 1.6 * 6 : 0;
    if (age < 0.35) {
      set(fw.x, fw.y, "glint");
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) set(fw.x + dx, fw.y + dy, "filament");
    }
    const rays = 16;
    for (let k = 0; k < rays; k++) {
      const ang = (Math.PI * 2 * k) / rays;
      const rx = Math.round(fw.x + Math.cos(ang) * rad);
      const ry = Math.round(fw.y + Math.sin(ang) * rad + drop);
      const key = k % 4 === 0 ? "redLit" : k % 4 === 1 ? "starGold" : k % 4 === 2 ? "lamp" : "violet";
      set(rx, ry, age < 0.32 ? "filament" : key);
      if (age > 0.45 && age < 1.55) {
        // Weeping-willow golden ember tail
        set(rx, ry - 1, "starGold");
      }
      if (age > 0.18 && age < 1.25) {
        const mx = Math.round(fw.x + Math.cos(ang + 0.2) * rad * 0.54);
        const my = Math.round(fw.y + Math.sin(ang + 0.2) * rad * 0.54 + drop * 0.45);
        set(mx, my, k % 2 === 0 ? "filament" : "starGold");
      }
    }
  }

  for (const rp of ripples) {
    const rpAlpha =
      typeof rp.alpha === "number" && Number.isFinite(rp.alpha)
        ? rp.alpha
        : rp.maxR > 0
          ? Math.max(0, (1 - rp.r / rp.maxR) * 0.95)
          : 0.9;
    if (rpAlpha <= 0) continue;
    const minX = Math.max(0, Math.floor(rp.x - rp.r - 3));
    const maxX = Math.min(w - 1, Math.ceil(rp.x + rp.r + 3));
    const minY = Math.max(0, Math.floor(rp.y - rp.r - 3));
    const maxY = Math.min(G - 1, Math.ceil(rp.y + rp.r + 3));
    const innerR = Math.max(0, rp.r - 2.2);
    const outerR = rp.r + 2.2;
    const innerR2 = innerR * innerR;
    const outerR2 = outerR * outerR;
    for (let y = minY; y <= maxY; y++) {
      const dy = y - rp.y;
      const dy2 = dy * dy;
      for (let x = minX; x <= maxX; x++) {
        const dx = x - rp.x;
        const d2 = dx * dx + dy2;
        if (d2 <= innerR2 || d2 >= outerR2) continue;
        const d = Math.abs(Math.sqrt(d2) - rp.r);
        if (d < 2.2) {
          const v = (1 - d / 2.2) * rpAlpha;
          if (v > (BAYER4[y & 3][x & 3] + 0.5) / 16) {
            set(x, y, v > 0.6 ? "filament" : "starGold");
          }
        }
      }
    }
  }

  // 15. GENTLE WINTER SNOWFALL + SHAKEN CRYSTALS + POINTER STARDUST
  const snowCount = 32;
  for (let i = 0; i < snowCount; i++) {
    const fall = G - 4;
    const speed = 2.1 + hash(i, 71) * 1.6;
    const sy = 4 + Math.floor((hash(i, 72) * fall + (still ? 0 : time * speed)) % fall);
    const sx = Math.floor(hash(i, 73) * (w - 4)) + 2 + (still ? 0 : Math.sin(time * 1.2 + i) > 0 ? 1 : 0);
    if (Math.hypot(sx - l.moon.x, sy - moonCy) < 9) continue;
    if (i % 6 === 0) {
      set(sx, sy, "snow");
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        set(sx + dx, sy + dy, night ? "lamp" : "frostRim");
      }
    } else {
      set(sx, sy, i % 2 === 0 ? "snow" : "frostRim");
    }
  }

  for (const sf of snowFlakesExtra) {
    set(sf.x, sf.y, sf.cross ? "glint" : "snow");
    if (sf.cross) {
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) set(sf.x + dx, sf.y + dy, "lamp");
    }
  }

  for (const sp of sparks) {
    set(sp.x, sp.y, sp.key);
    if (sp.cross) {
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) set(sp.x + dx, sp.y + dy, sp.haloKey || "starGold");
    }
  }

  return keys;
}

export function keysToSvg(keys, w, h, palette, displayW = w * CELL, displayH = h * CELL) {
  const paths = new Map();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; ) {
      const key = keys[y * w + x];
      const start = x++;
      while (x < w && keys[y * w + x] === key) x++;
      if (key && palette[key]) {
        paths.set(key, (paths.get(key) ?? "") + `M${start} ${y}h${x - start}v1h-${x - start}z`);
      }
    }
  }
  const body =
    `<rect width="${w}" height="${h}" fill="${palette.bg}"/>` +
    [...paths].map(([key, d]) => `<path fill="${palette[key]}" d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${displayW}" height="${displayH}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" style="display:block;image-rendering:pixelated;">${body}</svg>`;
}

export function spriteToSvg(dots, cellW, cellH, palette, scale = 4) {
  const keys = new Array(cellW * cellH).fill(null);
  for (const [x, y, k] of dots) {
    if (x >= 0 && x < cellW && y >= 0 && y < cellH) keys[y * cellW + x] = k;
  }
  const paths = new Map();
  for (let y = 0; y < cellH; y++) {
    for (let x = 0; x < cellW; ) {
      const key = keys[y * cellW + x];
      const start = x++;
      while (x < cellW && keys[y * cellW + x] === key) x++;
      if (key && palette[key]) {
        paths.set(key, (paths.get(key) ?? "") + `M${start} ${y}h${x - start}v1h-${x - start}z`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${cellW * scale}" height="${cellH * scale}" viewBox="0 0 ${cellW} ${cellH}" shape-rendering="crispEdges" style="display:block;image-rendering:pixelated;">${[...paths].map(([k, d]) => `<path fill="${palette[k]}" d="${d}"/>`).join("")}</svg>`;
}
