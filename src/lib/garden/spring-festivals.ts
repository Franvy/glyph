import { hash, PEAK, ROOF_TOP, WALL, type Layout } from "./scene";
import type { Key } from "./palette";
import type { Pixel, Pose } from "./sprites";
import type { Box, FallingPetal } from "./winter-terms";

// Paper: "Banner · 煤球的花园" — 元宵节, 惊蛰, 清明 specs.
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
// 元宵节 · Lantern Festival ("lantern" — 正月十五)
// ============================================================================

export const LANTERN_COLLAR_ROW: Record<Pose, number> = {
  idle: 9,
  blink: 9,
  walk1: 9,
  walk2: 9,
  happy: 9,
  alert: 10,
  sleep: 10,
};

/** 12 × 4 花灯领巾: saffron silk collar with coral lantern charm and jade tassel. */
export const LANTERN_COLLAR: Pixel[] = rects([
  [0, 0, 12, 2, "lanternAmber"],
  [1, 1, 2, 1, "lanternRib"],
  [9, 1, 2, 1, "lanternRib"],
  [5, 1, 2, 2, "lanternCoral"],
  [5, 1, 1, 1, "lanternCore"],
  [5, 3, 2, 1, "lanternJade"],
]);

/** 9 × 9 桂花元宵 token: snowy rice ball with golden osmanthus flecks and jade rim. */
export const YUANXIAO_TOKEN: Pixel[] = rects([
  [3, 0, 1, 1, "osmanthus"],
  [6, 1, 1, 1, "osmanthus"],
  [2, 2, 5, 5, "rabbitPaper"],
  [1, 3, 7, 3, "rabbitPaper"],
  [2, 2, 2, 2, "glint"],
  [3, 3, 1, 1, "lanternAmber"],
  [5, 4, 1, 1, "lanternAmber"],
  [4, 5, 1, 1, "lanternAmber"],
  [5, 3, 1, 1, "osmanthus"],
  [1, 6, 7, 1, "lanternAmber"],
  [2, 7, 5, 1, "lanternJade"],
]);

export const KOI_LANTERN_FOR = 6.0;

export interface KoiLantern {
  x: number;
  y: number;
  born: number;
}

/** 11 × 14 走马灯 carousel lantern hanging from the tree bough (null on narrow screens). */
export function carouselLanternBox(l: Layout): Box | null {
  return l.tree ? { x: l.tree.x + 24, y: l.ground - 18, w: 11, h: 14 } : null;
}

/** 10 × 11 灯谜彩灯 standing lantern beside the fence (falls back left of house on narrow screens). */
export function riddleLanternBox(l: Layout): Box {
  const x = l.fence ? l.fence.x + 32 : Math.max(2, l.house.x - 36);
  return { x, y: l.ground - 11, w: 10, h: 11 };
}

/** 12 × 9 兔子花灯 wheeled paper rabbit lantern; rolls 16 cells left when pulled. */
export function rabbitLanternBox(l: Layout, pulled: boolean): Box {
  const baseX = l.fence ? Math.min(l.house.x - 44, l.fence.x + l.fence.w + 37) : Math.max(2, l.house.x - 24);
  return { x: pulled ? Math.max(2, baseX - 16) : baseX, y: l.ground - 9, w: 12, h: 9 };
}

/** 10 × 7 莲花灯盏 lotus-petal candle bowl replacing the kibble bowl at the doorstep. */
export function lotusCandleBox(l: Layout): Box {
  return { x: Math.max(2, l.bowl - 2), y: l.ground - 7, w: 10, h: 7 };
}

/** Launch at most 1 paper koi lantern gliding toward the full moon. */
export function launchKoiLantern(
  current: KoiLantern | null,
  l: Layout,
  x: number,
  y: number,
  t: number,
): KoiLantern {
  if (current && t - current.born < KOI_LANTERN_FOR) return current;
  return {
    x: Math.max(8, Math.min(l.w - 30, Math.round(x))),
    y: Math.max(10, Math.min(l.ground - 32, Math.round(y))),
    born: t,
  };
}

function eaveRiddleLantern(night: boolean): Pixel[] {
  return rects([
    [2, 0, 1, 1, "wood3"],
    [1, 1, 3, 1, "lanternRib"],
    [0, 2, 5, 4, night ? "lanternAmber" : "lanternCore"],
    [1, 3, 3, 2, night ? "lanternCore" : "rabbitPaper"],
    [0, 2, 1, 1, "lanternCoral"],
    [4, 2, 1, 1, "lanternCoral"],
    [0, 5, 1, 1, "lanternCoral"],
    [4, 5, 1, 1, "lanternCoral"],
    [1, 6, 3, 1, "lanternRib"],
    [2, 7, 1, 3, night ? "lanternCore" : "rabbitPaper"],
    [2, 8, 1, 1, "lanternRib"],
    [2, 10, 1, 2, "lanternJade"],
  ]);
}

function smallTreeLantern(night: boolean, coral: boolean): Pixel[] {
  return rects([
    [1, 0, 1, 1, "wood3"],
    [1, 1, 1, 1, "lanternRib"],
    [0, 2, 3, 3, coral ? "lanternCoral" : night ? "lanternAmber" : "lanternCore"],
    [1, 3, 1, 1, night ? "lanternCore" : "rabbitPaper"],
    [1, 5, 1, 2, "lanternJade"],
  ]);
}

const KOI_LANTERN: Pixel[] = rects([
  // Coral fins & forked tail
  [7, 1, 4, 1, "lanternCoral"],
  [1, 1, 2, 2, "lanternCoral"],
  [1, 6, 2, 2, "lanternCoral"],
  [3, 2, 2, 5, "lanternCoral"],
  [8, 7, 2, 1, "lanternCoral"],
  [11, 2, 2, 1, "lanternCoral"],
  // Saffron silk body & fin tips
  [5, 2, 8, 5, "lanternAmber"],
  [13, 3, 1, 3, "lanternAmber"],
  [0, 2, 1, 1, "lanternAmber"],
  [0, 6, 1, 1, "lanternAmber"],
  [14, 5, 1, 1, "lanternAmber"],
  // Lit core
  [6, 3, 5, 3, "lanternCore"],
  [11, 4, 2, 1, "lanternCore"],
  // Bamboo scale ribs
  [7, 3, 1, 1, "lanternRib"],
  [9, 4, 1, 1, "lanternRib"],
  [7, 7, 1, 1, "lanternRib"],
  [11, 7, 1, 1, "lanternRib"],
  // Ink eye & jade streamer
  [12, 3, 1, 1, "orioleBlack"],
  [0, 4, 2, 1, "lanternJade"],
]);

export function lanternDecor(
  l: Layout,
  night: boolean,
  t: number,
  state: { pulled: boolean; koi: KoiLantern | null },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };
  const G = l.ground;
  const peak = l.house.x + PEAK;
  const sway = (i: number) => (still ? 0 : Math.sin(t * 1.5 + i * 1.4) > 0.65 ? 1 : 0);

  // 1. Eave riddle lanterns (5 × 12) swaying gently under both gables.
  const eaveArt = eaveRiddleLantern(night);
  [peak - 18, peak + 14].forEach((x, i) => {
    const dx = sway(i);
    for (const [px, py, k] of eaveArt) out.push([x + px + (py > 1 ? dx : 0), G - 17 + py, k]);
  });

  // 2. Small tree lanterns & 走马灯 carousel lantern when roomy.
  if (l.tree) {
    [
      { x: l.tree.x + 9, y: G - 21, coral: true },
      { x: l.tree.x + 38, y: G - 20, coral: false },
    ].forEach((item, i) => {
      const dx = sway(i + 2);
      for (const [px, py, k] of smallTreeLantern(night, item.coral)) {
        out.push([item.x + px + (py > 1 ? dx : 0), item.y + py, k]);
      }
    });

    const car = carouselLanternBox(l)!;
    const step = still ? 1 : Math.floor(t / 0.8) % 3;
    const sd = step - 1;
    put(
      rects([
        [5, 0, 1, 1, "wood3"],
        [3, 1, 5, 1, "lanternRib"],
        [2, 3, 1, 6, "lanternRib"],
        [8, 3, 1, 6, "lanternRib"],
        [3, 10, 5, 1, "lanternRib"],
        [0, 1, 1, 1, "lanternAmber"],
        [10, 1, 1, 1, "lanternAmber"],
        [3, 3, 5, 6, night ? "lanternAmber" : "lanternCore"],
        [5, 11, 1, 1, "lanternAmber"],
        [1, 2, 9, 1, "lanternCoral"],
        [1, 9, 9, 1, "lanternCoral"],
        [3, 4, 5, 4, night ? "lanternCore" : "rabbitPaper"],
        [2, 10, 1, 3, "lanternCore"],
        // Revolving inner horse-rider shadow (3 steps every 800 ms)
        [5 + sd, 4, 1, 1, "lanternRib"],
        [4 + sd, 5, 3, 1, "lanternRib"],
        [4 + sd, 6, 1, 1, "lanternRib"],
        [6 + sd, 6, 1, 1, "lanternRib"],
        [2, 11, 1, 1, "lanternRib"],
        [4, 12, 3, 1, "lanternJade"],
        [5, 12, 1, 2, "lanternJade"],
      ]),
      car.x,
      car.y,
    );
  }

  // 3. Standing 灯谜彩灯 riddle lantern (slip flips gold when pulled).
  const riddle = riddleLanternBox(l);
  put(
    rects([
      [1, 0, 1, 11, "lanternRib"],
      [1, 0, 7, 1, "lanternRib"],
      [2, 0, 5, 1, "bamboo"],
      [6, 1, 1, 1, "bamboo"],
      [4, 2, 5, 4, "lanternCoral"],
      [5, 1, 3, 1, "lanternCoral"],
      [5, 3, 3, 2, night ? "lanternCore" : "rabbitPaper"],
      [4, 4, 1, 1, "lanternAmber"],
      [8, 4, 1, 1, "lanternAmber"],
      [5, 6, 3, 1, "lanternAmber"],
      [5, 7, 3, 3, state.pulled ? "lanternAmber" : "lanternCore"],
      [6, 8, 1, 1, "lanternRib"],
      [6, 10, 1, 1, "lanternJade"],
    ]),
    riddle.x,
    riddle.y,
  );
  if (state.pulled) {
    const sparkKey: Key = night ? "lanternCore" : "osmanthus";
    out.push([riddle.x + 3, riddle.y + 7, sparkKey], [riddle.x + 9, riddle.y + 8, sparkKey]);
  }

  // 4. Wheeled 兔子花灯 rabbit lantern (edges paper in daylight so silhouette stays crisp).
  const rab = rabbitLanternBox(l, state.pulled);
  const wheelShift = state.pulled ? 1 : 0;
  const earBob = !still && state.pulled && Math.sin(t * 5) > 0.3 ? -1 : 0;
  const paperEdge: Key = night ? "rabbitPaper" : "rabbitEdge";
  put(
    rects([
      // Ears
      [3, earBob, 1, 3, paperEdge],
      [6, earBob, 1, 3, paperEdge],
      [4, 1 + earBob, 1, 2, "lanternCoral"],
      [7, 1 + earBob, 1, 2, "lanternCoral"],
      // Paper body (with crisp daylight rim)
      [2, 3, 7, 4, paperEdge],
      [1, 4, 9, 2, paperEdge],
      [10, 4, 1, 2, paperEdge],
      [3, 3, 5, 4, "rabbitPaper"],
      [2, 4, 8, 2, "rabbitPaper"],
      // Warm inner silk glow
      [4, 4, 4, 2, night ? "lanternCore" : "lanternCore"],
      [11, 4, 1, 1, night ? "lanternCore" : "rabbitEdge"],
      [5, 4, 2, 1, night ? "lanternAmber" : "lanternCore"],
      [3, 5, 1, 1, night ? "lanternAmber" : "rabbitPaper"],
      [8, 5, 1, 1, night ? "lanternAmber" : "rabbitPaper"],
      // Pink eye & nose
      [2, 4, 1, 1, "lanternCoral"],
      [1, 5, 1, 1, "lanternCoral"],
      // Wooden wheelbase & turning wheel hubs
      [2, 7, 8, 1, "lanternRib"],
      [2, 8, 2, 1, "lanternRib"],
      [8, 8, 2, 1, "lanternRib"],
      [2 + wheelShift, 8, 1, 1, "lanternAmber"],
      [8 + wheelShift, 8, 1, 1, "lanternAmber"],
    ]),
    rab.x,
    rab.y,
  );

  // 5. Doorstep 莲花灯盏 lotus candle bowl.
  const lotus = lotusCandleBox(l);
  const flameFlicker = !still && Math.floor(t * 6) % 3 === 1 ? 1 : 0;
  put(
    rects([
      ...(night
        ? ([
            [4 + flameFlicker, 0, 1, 1, "lanternCore"],
            [4, 0, 2, 2, "lanternCore"],
            [4, 1, 2, 1, "lanternAmber"],
          ] as [number, number, number, number, Key][])
        : ([[4, 1, 1, 1, "wood3"]] as [number, number, number, number, Key][])),
      [1, 2, 2, 2, "lanternCoral"],
      [7, 2, 2, 2, "lanternCoral"],
      [3, 1, 1, 3, "lanternCoral"],
      [6, 1, 1, 3, "lanternCoral"],
      [2, 3, 6, 2, "lanternCoral"],
      [2, 2, 1, 1, "lanternBlush"],
      [7, 2, 1, 1, "lanternBlush"],
      [4, 2, 2, 2, "lanternBlush"],
      [0, 5, 10, 1, "lanternJade"],
      [2, 6, 6, 1, "lanternJadeDark"],
    ]),
    lotus.x,
    lotus.y,
  );

  // 6. Gliding 锦鲤鱼灯 paper koi sky lantern (at most 1 at a time, night glide).
  if (state.koi) {
    const age = still ? 1.0 : t - state.koi.born;
    if (still || (age >= 0 && age < KOI_LANTERN_FOR)) {
      const kx = Math.round(state.koi.x + age * 10);
      const ky = Math.round(state.koi.y - age * 1.2 + Math.sin(age * 2.2) * 1.4);
      const swish = still ? 0 : Math.floor(age * 4) % 2;
      for (const [dx, dy, k] of KOI_LANTERN) {
        out.push([kx + dx, ky + dy + (dx <= 2 ? swish : 0), k]);
      }
      // Trailing warm paper-lantern embers behind the koi tail.
      out.push(
        [kx - 2, ky + 4 + swish, "lanternAmber"],
        [kx - 5, ky + 5, "lanternCoral"],
        [kx - 4, ky + 2, "lanternCore"],
      );
    }
  }

  return out;
}

// ============================================================================
// 惊蛰 · Awakening of Insects ("awakening-of-insects")
// ============================================================================

export const PEACH_COLLAR_ROW: Record<Pose, number> = {
  idle: 9,
  blink: 9,
  walk1: 9,
  walk2: 9,
  happy: 9,
  alert: 10,
  sleep: 10,
};

/** 12 × 4 桃花结领巾: leaf-green collar with pink peach blossom clasp and golden stamen. */
export const PEACH_COLLAR: Pixel[] = rects([
  [0, 0, 12, 2, "springShoot"],
  [1, 1, 2, 1, "springShootDark"],
  [9, 1, 2, 1, "springShootDark"],
  [5, 0, 2, 1, "peachPetal"],
  [4, 1, 4, 2, "peachPetal"],
  [5, 3, 2, 1, "peachPetal"],
  [5, 1, 2, 1, "orioleGold"],
]);

/** 9 × 9 惊蛰香梨 token: crisp golden-green pear with stem, leaf, and gold glints. */
export const PEAR_TOKEN: Pixel[] = rects([
  [1, 2, 1, 1, "orioleGold"],
  [7, 1, 1, 1, "orioleGold"],
  [4, 0, 1, 2, "pole"],
  [5, 1, 1, 1, "springShoot"],
  [6, 0, 1, 1, "springShoot"],
  [3, 2, 3, 2, "pearSkin"],
  [2, 4, 5, 3, "pearSkin"],
  [3, 7, 3, 1, "pearSkin"],
  [3, 3, 1, 2, "glint"],
  [6, 5, 1, 2, "pearShade"],
  [4, 7, 2, 1, "pearShade"],
]);

export const SPRING_BOLT_FOR = 0.24;
export const SPRING_BOLT_COOLDOWN = 3.0;

export interface SpringBolt {
  born: number;
}

/** 17 × 13 春雷远云 compact asymmetric thunderhead tucked clear of the moon and sun. */
export function thunderCloudBox(l: Layout): Box {
  const x = Math.min(Math.max(12, Math.round(l.w * 0.29)), l.moon.x - 24);
  return { x: Math.max(2, x), y: 7, w: 17, h: 13 };
}

/** 14 × 11 仓庚黄鹂 golden oriole perched on the peach bough (left eave on narrow screens). */
export function orioleBox(l: Layout): Box {
  if (l.tree) return { x: l.tree.x + 26, y: l.ground - 28, w: 14, h: 11 };
  return { x: Math.max(2, l.house.x - 6), y: l.ground - WALL - 10, w: 14, h: 11 };
}

/** 13 × 7 破土蛰虫 earthen burrow mound with awakening crimson ladybug. */
export function burrowBox(l: Layout): Box {
  const x = l.fence ? l.fence.x + 34 : Math.max(2, l.house.x - 24);
  return { x, y: l.ground - 7, w: 13, h: 7 };
}

/** 10 × 8 惊蛰雪梨碟 porcelain dish of sliced spring pears by the doorstep. */
export function pearDishBox(l: Layout): Box {
  return { x: Math.max(2, l.bowl - 2), y: l.ground - 8, w: 10, h: 8 };
}

/** Fire at most 1 forked spring thunderbolt per 3 s cooldown. */
export function launchSpringBolt(current: SpringBolt | null, t: number): SpringBolt {
  if (current && t - current.born < SPRING_BOLT_COOLDOWN) return current;
  return { born: t };
}

export function awakeningDecor(
  l: Layout,
  _night: boolean,
  t: number,
  state: {
    bugsAwake: boolean;
    chirpUntil: number;
    bolt: SpringBolt | null;
    petals: readonly FallingPetal[];
  },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };

  // 1. Compact asymmetric 春雷远云 thunderhead + local rim glow & forked bolt (no sky flash).
  const cloud = thunderCloudBox(l);
  const boltAge = state.bolt ? t - state.bolt.born : -1;
  const boltActive = state.bolt !== null && !still && boltAge >= 0 && boltAge < SPRING_BOLT_FOR;
  const rimLit = boltActive || (still && state.bolt !== null);
  put(
    rects([
      [4, 0, 4, 1, "thunderCloudHi"],
      [3, 1, 6, 1, "thunderCloudHi"],
      [10, 2, 4, 1, "thunderCloudHi"],
      [2, 2, 8, 2, "thunderCloud"],
      [9, 3, 6, 2, "thunderCloud"],
      [1, 4, 15, 2, "thunderCloud"],
      [0, 5, 17, 1, "thunderCloud"],
      ...(rimLit
        ? ([[2, 5, 13, 1, "thunderRimLit"]] as [number, number, number, number, Key][])
        : ([
            [5, 5, 2, 1, "thunderRim"],
            [11, 5, 2, 1, "thunderRim"],
          ] as [number, number, number, number, Key][])),
    ]),
    cloud.x,
    cloud.y,
  );
  if (boltActive) {
    put(
      rects([
        // Violet halo
        [7, 6, 1, 2, "thunderRim"],
        [9, 7, 1, 1, "thunderRim"],
        [6, 9, 1, 2, "thunderRim"],
        [8, 10, 1, 1, "thunderRim"],
        [11, 10, 1, 1, "thunderRim"],
        // Warm cream-gold bolt core
        [8, 6, 1, 2, "thunderCore"],
        [7, 8, 2, 1, "thunderCore"],
        [7, 9, 1, 2, "thunderCore"],
        [6, 11, 1, 2, "thunderCore"],
        [9, 9, 1, 1, "thunderCore"],
        [10, 10, 1, 2, "thunderCore"],
      ]),
      cloud.x,
      cloud.y,
    );
  }

  // 2. 仓庚黄鹂 golden oriole perched on the peach bough (or left eave on narrow screens).
  const oriole = orioleBox(l);
  const chirping = !still && t < state.chirpUntil;
  const tailBob = !still && Math.sin(t * 2.4) > 0.6 ? 1 : 0;
  put(
    rects([
      ...(l.tree
        ? ([
            [0, 8, 11, 1, "wood3"],
            [9, 9, 4, 1, "wood3"],
            [1, 6, 2, 2, "peachPetal"],
            [11, 7, 2, 2, "peachPetal"],
            [1, 6, 1, 1, "peachHi"],
            [11, 7, 1, 1, "peachHi"],
          ] as [number, number, number, number, Key][])
        : []),
      [5, 1, 3, 2, "orioleGold"],
      [4, 3, 6, 3, "orioleGold"],
      [5, 6, 4, 2, "orioleGold"],
      [6, 1, 2, 1, "orioleHi"],
      [5, 3, 2, 1, "orioleHi"],
      [7, 2, 1, 1, "orioleBlack"],
      [3, 4, 4, 2, "orioleBlack"],
      [1, 5 + tailBob, 3, 2, "orioleBlack"],
      [0, 6 + tailBob, 2, 1, "orioleBlack"],
      [8, chirping ? 1 : 2, 2, 1, "orioleBeak"],
      [6, 7, 1, 1, "wood3"],
      [8, 7, 1, 1, "wood3"],
    ]),
    oriole.x,
    oriole.y,
  );
  if (chirping) {
    out.push([oriole.x + 11, oriole.y, "orioleGold"], [oriole.x + 13, oriole.y + 1, "thunderCore"]);
  }

  // 3. 破土蛰虫 earthen burrow mound + peeking or scuttling ladybug & golden beetle.
  const bur = burrowBox(l);
  put(
    rects([
      [2, 1, 1, 2, "springShoot"],
      [1, 2, 1, 1, "springShoot"],
      [3, 2, 1, 1, "springShoot"],
      [2, 3, 5, 1, "burrowEarth"],
      [1, 4, 7, 3, "burrowEarth"],
      [2, 3, 3, 1, "burrowHi"],
      [1, 5, 2, 1, "burrowHi"],
      [4, 5, 3, 2, "burrowHole"],
      ...(state.bugsAwake
        ? ([
            [5, 5, 2, 1, "orioleGold"],
            [10, 4, 1, 1, "orioleGold"],
            [9, 5, 3, 2, "ladybug"],
            [9, 5, 1, 1, "orioleBlack"],
            [11, 6, 1, 1, "orioleBlack"],
            [12, 5, 1, 2, "orioleBlack"],
            [10, 5, 1, 1, "ladybugHi"],
          ] as [number, number, number, number, Key][])
        : ([
            [5, 5, 2, 2, "ladybug"],
            [6, 5, 1, 1, "ladybugHi"],
            [5, 6, 1, 1, "orioleBlack"],
          ] as [number, number, number, number, Key][])),
    ]),
    bur.x,
    bur.y,
  );

  // 4. Doorstep 惊蛰雪梨碟 porcelain dish of spring pear & slice.
  const dish = pearDishBox(l);
  put(
    rects([
      [3, 0, 1, 1, "pole"],
      [4, 0, 1, 2, "springShoot"],
      [5, 0, 1, 1, "springShoot"],
      [2, 1, 3, 2, "pearSkin"],
      [1, 3, 5, 3, "pearSkin"],
      [2, 2, 1, 2, "pearHi"],
      [7, 4, 2, 2, "pearHi"],
      [5, 4, 1, 2, "pearShade"],
      [2, 5, 4, 1, "pearShade"],
      [8, 5, 1, 1, "pearShade"],
      [0, 6, 10, 1, "snow"],
      [2, 7, 6, 1, "wood3"],
    ]),
    dish.x,
    dish.y,
  );

  // 5. Drifting 桃始华 peach petals shaken loose when the oriole chirps.
  for (const p of state.petals) {
    const age = still ? 0.3 : t - p.born;
    const py = Math.round(p.y + age * 5);
    if (py >= l.ground) continue;
    const px = Math.round(p.x + Math.sin(age * 3.5 + p.x) * 2);
    out.push([px, py, "peachPetal"], [px + 1, py, "peachHi"]);
  }

  return out;
}

// ============================================================================
// 清明 · Qingming ("qingming")
// ============================================================================

export const WILLOW_COLLAR_ROW: Record<Pose, number> = {
  idle: 9,
  blink: 9,
  walk1: 9,
  walk2: 9,
  happy: 9,
  alert: 10,
  sleep: 10,
};

/** 12 × 4 柳枝雏菊环: braided mugwort-willow collar with white spring daisy clasp. */
export const WILLOW_COLLAR: Pixel[] = rects([
  [0, 0, 12, 2, "mugwort"],
  [1, 1, 2, 1, "mugwortDark"],
  [9, 1, 2, 1, "mugwortDark"],
  [0, 0, 1, 1, "mugwortHi"],
  [11, 0, 1, 1, "mugwortHi"],
  [5, 0, 2, 1, "snow"],
  [4, 1, 4, 2, "snow"],
  [5, 3, 2, 1, "snow"],
  [5, 1, 2, 1, "orioleGold"],
]);

/** 9 × 9 艾草青团 token: glossy mugwort-jade rice cake on bamboo leaf with paulownia glint. */
export const QINGTUAN_TOKEN: Pixel[] = rects([
  [7, 1, 2, 1, "paulownia"],
  [8, 0, 1, 2, "paulownia"],
  [3, 1, 3, 1, "mugwort"],
  [2, 2, 5, 4, "mugwort"],
  [3, 2, 2, 1, "mugwortHi"],
  [2, 3, 1, 1, "mugwortHi"],
  [3, 2, 1, 1, "glint"],
  [1, 6, 7, 1, "mugwortDark"],
  [2, 7, 5, 1, "mugwortDark"],
  [5, 5, 2, 1, "mugwortDark"],
]);

export const SWING_FOR = 1.8;
export const SWALLOWS_FOR = 4.5;

export interface SpringSwallows {
  x: number;
  y: number;
  born: number;
}

/** 13 × 16 踏青木秋千 cedar swing hanging from the tree bough (null on narrow screens). */
export function treeSwingBox(l: Layout): Box | null {
  return l.tree ? { x: l.tree.x + 27, y: l.ground - 19, w: 13, h: 16 } : null;
}

/** 9 × 11 清明素纸灯 quiet celadon-framed ivory paper lantern. */
export function quietLanternBox(l: Layout): Box {
  const x = l.fence ? Math.min(l.house.x - 44, l.fence.x + l.fence.w + 37) : Math.max(2, l.house.x - 24);
  return { x, y: l.ground - 11, w: 9, h: 11 };
}

/** 11 × 7 艾草青团碟 doorstep porcelain dish of three glossy mugwort qingtuan. */
export function qingtuanDishBox(l: Layout): Box {
  return { x: Math.max(2, l.bowl - 3), y: l.ground - 7, w: 11, h: 7 };
}

/** Launch at most 1 pair of forked-tail spring swallows gliding east-to-west. */
export function launchSwallows(
  current: SpringSwallows | null,
  l: Layout,
  x: number,
  y: number,
  t: number,
): SpringSwallows {
  if (current && t - current.born < SWALLOWS_FOR) return current;
  return {
    x: Math.max(24, Math.min(l.w - 16, Math.round(x))),
    y: Math.max(8, Math.min(l.ground - 32, Math.round(y))),
    born: t,
  };
}

/** Whisper-light Qingming mist specks (气清景明) — at most 12 pixels, leaving moon & house open. */
export function qingmingMist(l: Layout, t: number, still = false): Pixel[] {
  const out: Pixel[] = [];
  const G = l.ground;
  const roofTop = G - ROOF_TOP;
  const span = Math.max(20, l.w - 8);
  for (let i = 0; i < 6; i++) {
    const x = 3 + (Math.floor(hash(i, 111) * span + (still ? 0 : t * 2.2)) % span);
    const y = 10 + Math.floor(hash(i, 112) * Math.max(12, G - 24));
    if (x >= l.house.x - 2 && x <= l.house.x + l.house.w && y >= roofTop - 1) continue;
    if (Math.abs(x - l.moon.x) <= 7 && Math.abs(y - l.moon.y) <= 7) continue;
    out.push([x, y, "qmMist"], [x + 1, y, "qmMist"]);
  }
  return out;
}

const SWALLOWS_UP: Pixel[] = rects([
  // Lead swallow (lower left) & trailing swallow (upper right)
  [0, 4, 5, 1, "swallowWing"],
  [2, 3, 2, 1, "swallowWing"],
  [5, 3, 2, 1, "swallowWing"],
  [5, 5, 2, 1, "swallowWing"],
  [8, 2, 5, 1, "swallowWing"],
  [10, 1, 2, 1, "swallowWing"],
  [13, 1, 2, 1, "swallowWing"],
  [13, 3, 2, 1, "swallowWing"],
  // Back & wing sheen
  [3, 2, 1, 1, "swallowHi"],
  [2, 3, 1, 1, "swallowHi"],
  [6, 3, 1, 1, "swallowHi"],
  [11, 0, 1, 1, "swallowHi"],
  [10, 1, 1, 1, "swallowHi"],
  [14, 1, 1, 1, "swallowHi"],
  // Pale belly & rufous throat
  [2, 5, 2, 1, "snow"],
  [10, 3, 2, 1, "snow"],
  [1, 5, 1, 1, "swallowThroat"],
  [9, 3, 1, 1, "swallowThroat"],
]);

const SWALLOWS_DOWN: Pixel[] = rects([
  [0, 4, 5, 1, "swallowWing"],
  [2, 5, 2, 1, "swallowWing"],
  [5, 3, 2, 1, "swallowWing"],
  [5, 5, 2, 1, "swallowWing"],
  [8, 2, 5, 1, "swallowWing"],
  [10, 3, 2, 1, "swallowWing"],
  [13, 1, 2, 1, "swallowWing"],
  [13, 3, 2, 1, "swallowWing"],
  [3, 4, 1, 1, "swallowHi"],
  [6, 3, 1, 1, "swallowHi"],
  [11, 2, 1, 1, "swallowHi"],
  [14, 1, 1, 1, "swallowHi"],
  [2, 6, 2, 1, "snow"],
  [10, 4, 2, 1, "snow"],
  [1, 5, 1, 1, "swallowThroat"],
  [9, 3, 1, 1, "swallowThroat"],
]);

export function qingmingDecor(
  l: Layout,
  night: boolean,
  t: number,
  state: {
    lanternWarm: boolean;
    swingBorn: number | null;
    swallows: SpringSwallows | null;
    petals: readonly FallingPetal[];
  },
  still = false,
): Pixel[] {
  const out: Pixel[] = [];
  const put = (dots: readonly Pixel[], ox: number, oy: number) => {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  };

  // 1. 踏青木秋千 cedar swing hanging from the tree bough (plumb at rest; leans ±2 cells on push).
  const swing = treeSwingBox(l);
  if (swing) {
    const ox = swing.x + 1;
    const oy = swing.y;
    const age = !still && state.swingBorn !== null ? t - state.swingBorn : -1;
    const lean =
      age >= 0 && age < SWING_FOR
        ? Math.round(Math.sin((age / SWING_FOR) * Math.PI * 2) * 2 * (1 - age / SWING_FOR))
        : 0;
    const shear = (y: number) => Math.round((lean * y) / 14);
    for (let y = 0; y < 14; y++) {
      const dx = shear(y);
      out.push([ox + 2 + dx, oy + y, "bamboo"], [ox + 8 + dx, oy + y, "bamboo"]);
    }
    const daisyDx = shear(11);
    put(
      rects([
        [1 + lean, 14, 9, 1, "cedar"],
        [1 + lean, 15, 9, 1, "cedarDark"],
        [1 + daisyDx, 10, 2, 2, "snow"],
        [2 + daisyDx, 11, 1, 1, "orioleGold"],
        [0 + daisyDx, 11, 1, 2, "mugwort"],
      ]),
      ox,
      oy,
    );
  }

  // 2. 清明素纸灯 quiet ivory paper lantern (steady candle; warms and lifts gentle embers when toggled).
  const lan = quietLanternBox(l);
  const candleLit = night || state.lanternWarm;
  put(
    rects([
      [3, 0, 3, 1, "quietFrame"],
      [2, 1, 5, 1, "quietFrame"],
      [1, 9, 7, 1, "quietFrame"],
      [2, 10, 5, 1, "quietFrame"],
      [2, 2, 1, 7, "quietFrameDark"],
      [6, 2, 1, 7, "quietFrameDark"],
      [3, 2, 3, 7, "quietPaper"],
      ...(candleLit
        ? ([
            [3, 3, 3, 5, state.lanternWarm ? "quietCandleLit" : "quietCandle"],
            [4, 5, 1, 2, "orioleGold"],
          ] as [number, number, number, number, Key][])
        : ([[4, 6, 1, 2, "wood3"]] as [number, number, number, number, Key][])),
      // Tiny white daisy at lantern foot
      [0, 9, 1, 1, "snow"],
      [1, 8, 1, 1, "snow"],
      [0, 10, 1, 1, "mugwort"],
    ]),
    lan.x,
    lan.y,
  );
  if (state.lanternWarm && !still) {
    for (let i = 0; i < 3; i++) {
      const rise = Math.floor((t * 2.4 + i * 2.7) % 8);
      const ex = lan.x + 3 + ((i + Math.floor(rise / 3)) % 3);
      out.push([ex, lan.y - 1 - rise, i === 1 ? "paulownia" : "quietCandle"]);
    }
  }

  // 3. Doorstep 艾草青团碟 porcelain dish of three glossy mugwort qingtuan.
  const dish = qingtuanDishBox(l);
  put(
    rects([
      [4, 0, 3, 3, "mugwort"],
      [2, 2, 3, 3, "mugwort"],
      [6, 2, 3, 3, "mugwort"],
      [4, 0, 1, 1, "mugwortHi"],
      [2, 2, 1, 1, "mugwortHi"],
      [6, 2, 1, 1, "mugwortHi"],
      [5, 1, 1, 1, "mugwortGlaze"],
      [3, 3, 1, 1, "mugwortGlaze"],
      [7, 3, 1, 1, "mugwortGlaze"],
      [1, 4, 9, 1, "mugwortDark"],
      [4, 2, 3, 1, "mugwortDark"],
      [0, 5, 11, 1, "snow"],
      [2, 6, 7, 1, "wood3"],
    ]),
    dish.x,
    dish.y,
  );

  // 4. Drifting 桐始华 paulownia lilac petals from the cedar swing.
  for (const p of state.petals) {
    const age = still ? 0.3 : t - p.born;
    const py = Math.round(p.y + age * 4.5);
    if (py >= l.ground) continue;
    const px = Math.round(p.x + Math.sin(age * 3 + p.x) * 2);
    out.push([px, py, "paulownia"], [px + 1, py, "paulowniaHi"]);
  }

  // 5. 春燕双飞 forked-tail spring swallows gliding east-to-west (at most 1 pair).
  if (state.swallows) {
    const age = still ? 0.8 : t - state.swallows.born;
    if (still || (age >= 0 && age < SWALLOWS_FOR)) {
      const sx = Math.round(state.swallows.x - age * 16);
      const sy = Math.round(state.swallows.y + Math.sin(age * 2.6) * 1.5);
      const frame = still || Math.floor(age * 5) % 2 === 0 ? SWALLOWS_UP : SWALLOWS_DOWN;
      put(frame, sx, sy);
    }
  }

  return out;
}
