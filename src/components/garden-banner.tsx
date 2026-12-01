import { useEffect, useRef } from "react";
import {
  CANDY_CANE_CHARM,
  christmasDecor,
  christmasSnow,
  launchSleigh,
  milkPlateBox,
  SANTA_CAP,
  SANTA_CAP_TOP,
  SLEIGH_FOR,
  type StarlightSleigh,
  stockingBox,
  treeStarBox,
  wreathBox,
} from "@/lib/garden/christmas";
import { CANDY, decorations, ghostFrame, HAT_TOP, pumpkinBoxes, summonGhost, WITCH_HAT, type Ghost } from "@/lib/garden/halloween";
import {
  calendarBox,
  launchSparkler,
  newYearDecor,
  PAGE_TEAR_FOR,
  PARTY_HAT,
  PARTY_HAT_TOP,
  SPARKLER_FOR,
  STARBURST_CHARM,
  type Sparkler,
} from "@/lib/garden/new-year";
import {
  bambooRackBox,
  brazierBox,
  BREATH_PUFF,
  broomBox,
  CAP_TOP,
  CAPELET_ROW,
  COLD_GUST_FOR,
  type ColdGust,
  DIAMOND_STAR_FOR,
  type DiamondStar,
  EARMUFF_TOP,
  eavesBox,
  type FallingFeather,
  type FallingPersimmon,
  type FallingPetal,
  FLEECE_CAPELET,
  FLURRY_FOR,
  HAWTHORN_SKEWER_TOKEN,
  type HawthornCount,
  hawthornPostBox,
  ICE_GLIDE_FOR,
  ICE_STREAK_FOR,
  iceMirrorBox,
  ICICLE_GLINT_FOR,
  isWinterTerm,
  KNIT_CAP,
  launchColdGust,
  launchDiamondStar,
  launchMeteor,
  magpieNestBox,
  majorColdDecor,
  majorSnowDecor,
  majorSnowFlakes,
  MAX_SNOW_PRINTS,
  METEOR_FOR,
  minorColdDecor,
  minorSnowDecor,
  minorSnowGraupel,
  narcissusBox,
  type NestStage,
  nextNestStage,
  nextSnowCatStage,
  openWintersweet,
  PERSIMMON_CAKE_TOKEN,
  persimmonBoughBox,
  PLAID_SCARF,
  PLAID_SCARF_ROW,
  pluckHawthorn,
  PLUSH_EARMUFFS,
  potatoPotBox,
  QUILTED_VEST,
  ROASTED_CHESTNUT_TOKEN,
  shakePersimmon,
  SNOW_PRINT_FOR,
  snowCatBox,
  type SnowCatStage,
  type SnowPrint,
  type SolsticeMeteor,
  steamerBox,
  SWEEP_DUST_FOR,
  SWEET_POTATO_TOKEN,
  TANGYUAN_SPOON_TOKEN,
  tangyuanBowlBox,
  VEST_ROW,
  winterSolsticeDecor,
  wintersweetBox,
} from "@/lib/garden/winter-terms";
import {
  APRICOT_BLOSSOM_TOKEN,
  bambooShootsBox,
  dumplingPlatterBox,
  EAST_BREEZE_FOR,
  type EastBreeze,
  EVE_CRACKERS,
  EVE_SCARF,
  EVE_SCARF_ROW,
  eveCrackerAt,
  eveCrackerBox,
  FUDAI_TOKEN,
  GEESE_FOR,
  kumquatPotBox,
  launchEastBreeze,
  launchSkyLantern,
  launchWildGeese,
  LION_COLLAR,
  LION_COLLAR_ROW,
  LION_HOOD,
  LION_HOOD_TOP,
  LOTUS_CAPE,
  LOTUS_CAPE_ROW,
  lunarNewYearDecor,
  MAX_SKY_LANTERNS,
  newYearsEveDecor,
  paperUmbrellaBox,
  rainBasinBox,
  rainWaterDecor,
  rainWaterMist,
  SKY_LANTERN_FOR,
  type SkyLantern,
  SPRING_COLLAR,
  SPRING_COLLAR_ROW,
  SPRING_ROLL_TOKEN,
  springOxBox,
  springPlateBox,
  startOfSpringDecor,
  swallowKiteBox,
  UMBRELLA_TWIRL_FOR,
  type WildGeese,
  YASUI_HONGBAO_TOKEN,
} from "@/lib/garden/spring-terms";
import {
  awakeningDecor,
  burrowBox,
  carouselLanternBox,
  KOI_LANTERN_FOR,
  type KoiLantern,
  LANTERN_COLLAR,
  LANTERN_COLLAR_ROW,
  lanternDecor,
  launchKoiLantern,
  launchSpringBolt,
  launchSwallows,
  lotusCandleBox,
  orioleBox,
  PEACH_COLLAR,
  PEACH_COLLAR_ROW,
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
  type SpringBolt,
  type SpringSwallows,
  SWALLOWS_FOR,
  SWING_FOR,
  thunderCloudBox,
  treeSwingBox,
  WILLOW_COLLAR,
  WILLOW_COLLAR_ROW,
  YUANXIAO_TOKEN,
} from "@/lib/garden/spring-festivals";
import { burstSound, dropSound, lampSound, petSound, popSound, skySound, yarnSound } from "@/components/garden-sound";
import { getCatZone, registerCatPosition, setCatLook, subscribeCatZone } from "@/components/meiqiu-bus";
import { type Cat, newCat, poseOf, rainWalk, step } from "@/lib/garden/meiqiu";
import { tonightsPhase } from "@/lib/garden/moon";
import { type Key, PALETTES } from "@/lib/garden/palette";
import { type Layout, CELL, gridSize, layout, paintStatic, PEAK, windows } from "@/lib/garden/scene";
import { panAt, petCue, skyCue } from "@/lib/garden/sounds";
import { BUTTERFLY, FEET, HEART, POSES, RAIN_UMBRELLA, type Pixel, type Pose, ZED_BIG, ZED_SMALL } from "@/lib/garden/sprites";
import { gardenRituals, RITUAL_HEIGHT, RITUAL_WIDTH, ritualArt, ritualFrame, type GardenRitual } from "@/lib/meiqiu-rituals";
import {
  BURST_FOR,
  burst,
  type Firework,
  type SceneName,
  sceneSpots,
  weather,
} from "@/lib/garden/themes";

type Theme = "dark" | "light";

const MAX_FIREFLIES = 12;
const MAX_PRINTS = 40;
/** Two bursts at most at one time. */
const MAX_BURSTS = 2;
/** A new scene comes in through an ordered dither: 8 steps, 50 ms each. */
const FADE_STEPS = 8;
const FADE_STEP = 0.05;
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

interface Firefly {
  x: number;
  y: number;
  phase: number;
}
interface Heart {
  x: number;
  y: number;
  age: number;
}
interface Yarn {
  x: number;
  from: number;
  to: number;
  t: number;
}
/** A firework on its way up: it bursts at `toY`. */
interface Trail {
  x: number;
  y: number;
  toY: number;
  color: Firework["color"];
  /** Launched by a click: only these whistle and boom. */
  heard: boolean;
}
/** Something that falls and maybe stays: red paper, or a raindrop dropped by a click. */
interface Bit {
  x: number;
  y: number;
  rest: number;
  key: Key;
}
/** A short-lived puff: sparks and smoke from the 鞭炮. */
interface Puff {
  x: number;
  y: number;
  age: number;
  smoke: boolean;
}

type GardenActivity = { id: GardenRitual; image: HTMLImageElement; at: number; frame: number };

const FOOTING: Record<GardenRitual, { bodyX: number; groundY: number }> = {
  hike: { bodyX: 11, groundY: 20 },
  water: { bodyX: 5, groundY: 22 },
  fish: { bodyX: 5, groundY: 21 },
  nap: { bodyX: 8, groundY: 21 },
  kite: { bodyX: 8, groundY: 21 },
  stars: { bodyX: 8, groundY: 21 },
  snow: { bodyX: 8, groundY: 21 },
};

function drawActivity(ctx: CanvasRenderingContext2D, activity: GardenActivity, cat: Cat, l: Layout) {
  const { id, image, frame } = activity;
  const { bodyX, groundY } = FOOTING[id];
  const flip = id === "hike" && cat.dir === 1;
  const anchor = flip ? RITUAL_WIDTH - bodyX - 12 : bodyX;
  const x = Math.round(cat.x) + 1 - anchor;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (id === "stars") {
    // The second strip keeps the stars and meteor in the existing sky, clear of the cat.
    const skyX = Math.round(l.w * 0.48) - RITUAL_WIDTH / 2;
    ctx.drawImage(image, frame * RITUAL_WIDTH, RITUAL_HEIGHT, RITUAL_WIDTH, RITUAL_HEIGHT, skyX, 6, RITUAL_WIDTH, RITUAL_HEIGHT);
  }
  ctx.translate(x + (flip ? RITUAL_WIDTH : 0), l.ground - groundY);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(image, frame * RITUAL_WIDTH, 0, RITUAL_WIDTH, RITUAL_HEIGHT, 0, 0, RITUAL_WIDTH, RITUAL_HEIGHT);
  ctx.restore();
}

/** Everything the loop mutates. Kept out of React state: it changes 60 times a second. */
interface Garden {
  l: Layout;
  scene: SceneName;
  bg: HTMLCanvasElement;
  flashBg: HTMLCanvasElement | null;
  cat: Cat;
  rainWalkAt: number | null;
  rainWalkDone: boolean;
  activity: GardenActivity | null;
  seenActivities: Set<GardenRitual>;
  nextActivityAt: number;
  yarn: Yarn;
  fireflies: Firefly[];
  hearts: Heart[];
  sway: Map<number, number>;
  pointer: { x: number; y: number } | null;
  overCat: boolean;
  overHouse: boolean;
  houseWarm: boolean;
  pounce: number | null;
  pets: number;
  time: number;
  prints: number[];
  lastPrint: number;
  fireworks: Firework[];
  trails: Trail[];
  nextLaunch: number;
  popped: number;
  nextPop: number | null;
  puffs: Puff[];
  bits: Bit[];
  fade: { from: ImageData; age: number } | null;
  pumpkinLit: boolean;
  ghost: Ghost | null;
  lastTreat: number;
  petUntil: number;
  blinkUntil: number;
  targetSize: number;
  // Minor Snow
  brazierFanned: boolean;
  persimmonsDropped: number;
  boughSwayUntil: number;
  fallingPersimmons: FallingPersimmon[];
  // Major Snow
  snowCatStage: SnowCatStage;
  snowPrints: SnowPrint[];
  snowPrintParity: 0 | 1;
  icicleGlintAt: number | null;
  snowFlurryUntil: number;
  snowPuffUntil: number;
  // Winter Solstice
  hearthStoked: boolean;
  wintersweetBlooms: number;
  meteor: SolsticeMeteor | null;
  petals: FallingPetal[];
  nextBreathAt: number;
  breathUntil: number;
  // New Year's Day
  calendarTurned: boolean;
  tearBorn: number | null;
  sparklers: Sparkler[];
  // Minor Cold
  nestStage: NestStage;
  iceStreakBorn: number | null;
  iceGlideUntil: number;
  diamondStar: DiamondStar | null;
  feathers: FallingFeather[];
  // Major Cold
  frostSwept: boolean;
  sweepBorn: number | null;
  hawthorns: HawthornCount;
  pluckGlintUntil: number;
  coldGust: ColdGust | null;
  // Start of Spring
  kiteLofted: boolean;
  kiteBorn: number | null;
  oxSprouted: boolean;
  oxNodUntil: number;
  eastBreeze: EastBreeze | null;
  // New Year's Eve
  platterWarm: boolean;
  // Lunar New Year (正月初一)
  skyLanterns: SkyLantern[];
  potSwayUntil: number;
  // Rain Water
  shootsSprouted: boolean;
  umbrellaTwirlBorn: number | null;
  wildGeese: WildGeese | null;
  // Lantern Festival (正月十五)
  rabbitPulled: boolean;
  koiLantern: KoiLantern | null;
  // Awakening of Insects (惊蛰)
  bugsAwake: boolean;
  orioleChirpUntil: number;
  springBolt: SpringBolt | null;
  peachPetals: FallingPetal[];
  // Qingming (清明)
  lanternWarm: boolean;
  swingBorn: number | null;
  springSwallows: SpringSwallows | null;
  paulowniaPetals: FallingPetal[];
  // Christmas (圣诞节 · Dec 25)
  christmasLit: boolean;
  sleigh: StarlightSleigh | null;
}

const nightOf = (theme: Theme) => theme === "dark";

function isCustomTokenScene(scene: SceneName) {
  return (
    isWinterTerm(scene) ||
    scene === "new-year" ||
    scene === "start-of-spring" ||
    scene === "new-years-eve" ||
    scene === "spring" ||
    scene === "rain-water" ||
    scene === "lantern" ||
    scene === "awakening-of-insects" ||
    scene === "qingming" ||
    scene === "christmas"
  );
}

function hits(g: Garden, night = false, catPresent = true) {
  const p = g.pointer;
  const { l, cat } = g;
  if (!p) {
    return {
      cat: false,
      pumpkin: false,
      bough: false,
      brazier: false,
      rack: false,
      snowCat: false,
      eaves: false,
      potatoPot: false,
      wintersweet: false,
      tangyuanBowl: false,
      calendar: false,
      magpieNest: false,
      iceMirror: false,
      narcissus: false,
      hawthornPost: false,
      broom: false,
      steamer: false,
      kite: false,
      springOx: false,
      springPlate: false,
      dumplingPlatter: false,
      kumquatPot: false,
      paperUmbrella: false,
      rainBasin: false,
      bambooShoots: false,
      rabbitLantern: false,
      riddleLantern: false,
      carouselLantern: false,
      lotusCandle: false,
      oriole: false,
      burrow: false,
      pearDish: false,
      thunderCloud: false,
      quietLantern: false,
      treeSwing: false,
      qingtuanDish: false,
      christmasProp: false,
      house: false,
      grass: false,
      sky: false,
      crackers: false,
    };
  }
  const inside = (x: number, y: number, w: number, h: number) => {
    const px = Math.max(0, (g.targetSize - w) / 2);
    const py = Math.max(0, (g.targetSize - h) / 2);
    return p.x >= x - px && p.x <= x + w + px && p.y >= y - py && p.y <= y + h + py;
  };
  const inBox = (b: { x: number; y: number; w: number; h: number }) => inside(b.x, b.y, b.w, b.h);
  const onCat = catPresent && g.scene !== "storm" && inside(cat.x, l.ground - 14, 16, 14);
  const onPumpkin = g.scene === "halloween" && !onCat && pumpkinBoxes(l).some(inBox);
  const onBough = g.scene === "minor-snow" && !onCat && inBox(persimmonBoughBox(l));
  const onBrazier = g.scene === "minor-snow" && !onCat && !onBough && inBox(brazierBox(l));
  const onRack = !night && g.scene === "minor-snow" && !onCat && !onBough && !onBrazier && inBox(bambooRackBox(l));
  const onSnowCat = g.scene === "major-snow" && !onCat && inBox(snowCatBox(l));
  const onEaves = g.scene === "major-snow" && !onCat && !onSnowCat && inBox(eavesBox(l));
  const onPotatoPot = g.scene === "major-snow" && !onCat && !onSnowCat && !onEaves && inBox(potatoPotBox(l));
  const onWintersweet = g.scene === "winter-solstice" && !onCat && inBox(wintersweetBox(l));
  const onTangyuanBowl = g.scene === "winter-solstice" && !onCat && !onWintersweet && inBox(tangyuanBowlBox(l));
  const onCalendar = g.scene === "new-year" && !onCat && inBox(calendarBox(l));
  const onMagpieNest = g.scene === "minor-cold" && !onCat && inBox(magpieNestBox(l));
  const onIceMirror = g.scene === "minor-cold" && !onCat && !onMagpieNest && inBox(iceMirrorBox(l));
  const onNarcissus = g.scene === "minor-cold" && !onCat && !onMagpieNest && !onIceMirror && inBox(narcissusBox(l));
  const onHawthornPost = g.scene === "major-cold" && !onCat && inBox(hawthornPostBox(l));
  const onBroom = g.scene === "major-cold" && !onCat && !onHawthornPost && inBox(broomBox(l));
  const onSteamer = g.scene === "major-cold" && !onCat && !onHawthornPost && !onBroom && inBox(steamerBox(l));
  const onKite = g.scene === "start-of-spring" && !onCat && inBox(swallowKiteBox(l, g.kiteLofted));
  const onSpringOx = g.scene === "start-of-spring" && !onCat && !onKite && inBox(springOxBox(l));
  const onSpringPlate = g.scene === "start-of-spring" && !onCat && !onKite && !onSpringOx && inBox(springPlateBox(l));
  const onCrackers = g.scene === "new-years-eve" && !onCat && g.popped < EVE_CRACKERS && inBox(eveCrackerBox(l));
  const onDumplingPlatter = g.scene === "new-years-eve" && !onCat && !onCrackers && inBox(dumplingPlatterBox(l));
  const onKumquatPot = g.scene === "spring" && !onCat && inBox(kumquatPotBox(l));
  const onPaperUmbrella = g.scene === "rain-water" && !onCat && inBox(paperUmbrellaBox(l));
  const onRainBasin = g.scene === "rain-water" && !onCat && !onPaperUmbrella && inBox(rainBasinBox(l));
  const onBambooShoots = g.scene === "rain-water" && !onCat && !onPaperUmbrella && !onRainBasin && inBox(bambooShootsBox(l));
  const onRabbitLantern = g.scene === "lantern" && !onCat && inBox(rabbitLanternBox(l, g.rabbitPulled));
  const onRiddleLantern = g.scene === "lantern" && !onCat && !onRabbitLantern && inBox(riddleLanternBox(l));
  const carBox = g.scene === "lantern" ? carouselLanternBox(l) : null;
  const onCarouselLantern =
    g.scene === "lantern" && !onCat && !onRabbitLantern && !onRiddleLantern && carBox !== null && inBox(carBox);
  const onLotusCandle =
    g.scene === "lantern" && !onCat && !onRabbitLantern && !onRiddleLantern && !onCarouselLantern && inBox(lotusCandleBox(l));
  const onOriole = g.scene === "awakening-of-insects" && !onCat && inBox(orioleBox(l));
  const onBurrow = g.scene === "awakening-of-insects" && !onCat && !onOriole && inBox(burrowBox(l));
  const onPearDish = g.scene === "awakening-of-insects" && !onCat && !onOriole && !onBurrow && inBox(pearDishBox(l));
  const onQuietLantern = g.scene === "qingming" && !onCat && inBox(quietLanternBox(l));
  const swingBox = g.scene === "qingming" ? treeSwingBox(l) : null;
  const onTreeSwing = g.scene === "qingming" && !onCat && !onQuietLantern && swingBox !== null && inBox(swingBox);
  const onQingtuanDish = g.scene === "qingming" && !onCat && !onQuietLantern && !onTreeSwing && inBox(qingtuanDishBox(l));
  const onChristmasProp =
    g.scene === "christmas" &&
    !onCat &&
    (inBox(treeStarBox(l)) || inBox(stockingBox(l, g.christmasLit)) || inBox(wreathBox(l)) || inBox(milkPlateBox(l)));
  const blocked =
    onCat ||
    onPumpkin ||
    onBough ||
    onBrazier ||
    onSnowCat ||
    onEaves ||
    onPotatoPot ||
    onWintersweet ||
    onTangyuanBowl ||
    onCalendar ||
    onMagpieNest ||
    onIceMirror ||
    onNarcissus ||
    onHawthornPost ||
    onBroom ||
    onSteamer ||
    onKite ||
    onSpringOx ||
    onSpringPlate ||
    onCrackers ||
    onDumplingPlatter ||
    onKumquatPot ||
    onPaperUmbrella ||
    onRainBasin ||
    onBambooShoots ||
    onRabbitLantern ||
    onRiddleLantern ||
    onCarouselLantern ||
    onLotusCandle ||
    onOriole ||
    onBurrow ||
    onPearDish ||
    onQuietLantern ||
    onTreeSwing ||
    onQingtuanDish ||
    onChristmasProp;
  const onHouse = !blocked && inside(l.house.x, l.house.top, l.house.w, l.ground - l.house.top);
  const onThunderCloud = !blocked && !onHouse && g.scene === "awakening-of-insects" && inBox(thunderCloudBox(l));
  return {
    cat: onCat,
    pumpkin: onPumpkin,
    bough: onBough,
    brazier: onBrazier,
    rack: onRack,
    snowCat: onSnowCat,
    eaves: onEaves,
    potatoPot: onPotatoPot,
    wintersweet: onWintersweet,
    tangyuanBowl: onTangyuanBowl,
    calendar: onCalendar,
    magpieNest: onMagpieNest,
    iceMirror: onIceMirror,
    narcissus: onNarcissus,
    hawthornPost: onHawthornPost,
    broom: onBroom,
    steamer: onSteamer,
    kite: onKite,
    springOx: onSpringOx,
    springPlate: onSpringPlate,
    dumplingPlatter: onDumplingPlatter,
    kumquatPot: onKumquatPot,
    paperUmbrella: onPaperUmbrella,
    rainBasin: onRainBasin,
    bambooShoots: onBambooShoots,
    rabbitLantern: onRabbitLantern,
    riddleLantern: onRiddleLantern,
    carouselLantern: onCarouselLantern,
    lotusCandle: onLotusCandle,
    oriole: onOriole,
    burrow: onBurrow,
    pearDish: onPearDish,
    thunderCloud: onThunderCloud,
    quietLantern: onQuietLantern,
    treeSwing: onTreeSwing,
    qingtuanDish: onQingtuanDish,
    christmasProp: onChristmasProp,
    house: onHouse,
    grass: !blocked && !onHouse && !onRack && p.y >= l.ground - 8,
    sky: !blocked && !onHouse && p.y < l.ground - 18,
    crackers: onCrackers,
  };
}

function paintBackground(l: Layout, theme: Theme, scene: SceneName, flash = false) {
  const pixels = paintStatic(l, nightOf(theme), scene, tonightsPhase(new Date()));
  const canvas = document.createElement("canvas");
  canvas.width = l.w;
  canvas.height = l.h;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(l.w, l.h);
  const palette = PALETTES[theme];
  const sky: Key = flash ? "flash" : "bg";
  pixels.keys.forEach((key, i) => {
    const n = Number.parseInt(palette[key ?? sky].slice(1), 16);
    image.data.set([(n >> 16) & 255, (n >> 8) & 255, n & 255, 255], i * 4);
  });
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function draw(ctx: CanvasRenderingContext2D, g: Garden, theme: Theme, pose: Pose, lit: boolean, still: boolean, catPresent = true) {
  const { l, cat, time, scene } = g;
  const palette = PALETTES[theme];
  const night = nightOf(theme);
  const G = l.ground;
  const put = (x: number, y: number, key: Key) => {
    ctx.fillStyle = palette[key];
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  };
  const sprite = (pixels: readonly (Pixel | readonly [number, number, Key])[], ox: number, oy: number, flip = false, width = 16) => {
    for (const [x, y, key] of pixels) put(ox + (flip ? width - 1 - x : x), oy + y, key);
  };
  // Drops and flakes stand still for visitors who asked for less motion.
  const sky = weather(l, scene, night, still ? 2 : time, still);

  ctx.drawImage(sky.flash && g.flashBg ? g.flashBg : g.bg, 0, 0);

  // Rain lights the lamps, by day too. In a storm 煤球 hides indoors: two eyes in the dark left window.
  const peak = l.house.x + PEAK;
  const windowLights = () => {
    let warm: "amber" | "cream" | undefined;
    let windowOn = lit || scene === "rain" || scene === "storm";
    if (scene === "minor-snow") {
      windowOn = night || lit || g.brazierFanned;
      warm = g.brazierFanned ? "cream" : "amber";
    } else if (scene === "major-snow") {
      windowOn = night || lit;
      warm = "amber";
    } else if (scene === "winter-solstice") {
      windowOn = night || lit || g.hearthStoked;
      warm = g.hearthStoked ? "cream" : "amber";
    } else if (scene === "new-year") {
      windowOn = night || lit || g.calendarTurned;
      warm = g.calendarTurned ? "cream" : "amber";
    } else if (scene === "minor-cold") {
      windowOn = night || lit;
      warm = "amber";
    } else if (scene === "major-cold") {
      windowOn = night || lit || g.frostSwept;
      warm = g.frostSwept ? "cream" : "amber";
    } else if (scene === "start-of-spring") {
      windowOn = night || lit;
      warm = "amber";
    } else if (scene === "new-years-eve") {
      // 除夕守岁: all-night reunion lamps burn warm cream.
      windowOn = night || lit || g.platterWarm;
      warm = night || g.platterWarm ? "cream" : "amber";
    } else if (scene === "spring" || scene === "rain-water" || scene === "lantern") {
      windowOn = night || lit;
      warm = "amber";
    } else if (scene === "awakening-of-insects") {
      const boltLit = g.springBolt !== null && !still && time - g.springBolt.born < SPRING_BOLT_FOR;
      windowOn = night || lit;
      warm = boltLit ? "cream" : "amber";
    } else if (scene === "qingming") {
      windowOn = night || lit || g.lanternWarm;
      warm = g.lanternWarm ? "cream" : "amber";
    } else if (scene === "christmas") {
      windowOn = night || lit || g.christmasLit;
      warm = g.christmasLit ? "cream" : "amber";
    }
    for (const [x, y, key] of windows(l, windowOn, warm)) put(x, y, key);
    if (scene === "storm") {
      const wx = peak - 13;
      for (const y of [G - 12, G - 11, G - 9, G - 8]) for (let i = 1; i <= 3; i++) put(wx + i, y, "door");
      if (time % 4 < 3.85) for (const x of [wx + 1, wx + 3]) put(x, G - 11, "eye");
    }
  };
  windowLights();

  sprite(sky.back, 0, 0, false, 0);
  if (scene === "halloween") sprite(decorations(l, night, time, g.pumpkinLit, still), 0, 0);
  if (scene === "minor-snow") {
    sprite(
      minorSnowDecor(
        l,
        night,
        time,
        { fanned: g.brazierFanned, dropped: g.persimmonsDropped, swayUntil: g.boughSwayUntil, falling: g.fallingPersimmons },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "major-snow") {
    sprite(
      majorSnowDecor(
        l,
        time,
        { stage: g.snowCatStage, glintAt: g.icicleGlintAt, prints: g.snowPrints },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "winter-solstice") {
    sprite(
      winterSolsticeDecor(
        l,
        time,
        { stoked: g.hearthStoked, blooms: g.wintersweetBlooms, meteor: g.meteor, petals: g.petals },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "new-year") {
    sprite(
      newYearDecor(
        l,
        night,
        time,
        { turned: g.calendarTurned, tearBorn: g.tearBorn, sparklers: g.sparklers },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "minor-cold") {
    sprite(
      minorColdDecor(
        l,
        night,
        time,
        { nestStage: g.nestStage, streakBorn: g.iceStreakBorn, star: g.diamondStar, feathers: g.feathers },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "major-cold") {
    sprite(
      majorColdDecor(
        l,
        night,
        time,
        { swept: g.frostSwept, sweepBorn: g.sweepBorn, hawthorns: g.hawthorns, pluckGlintUntil: g.pluckGlintUntil, gust: g.coldGust },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }

  if (scene === "start-of-spring") {
    sprite(
      startOfSpringDecor(
        l,
        night,
        time,
        { kiteLofted: g.kiteLofted, kiteBorn: g.kiteBorn, oxSprouted: g.oxSprouted, oxNodUntil: g.oxNodUntil, breeze: g.eastBreeze },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "new-years-eve") {
    sprite(newYearsEveDecor(l, night, time, { popped: g.popped, platterWarm: g.platterWarm }, still), 0, 0, false, 0);
    for (const t of g.trails) {
      put(t.x, t.y, "spark");
      for (let i = 1; i <= 3; i++) put(t.x, t.y + i * 2, i === 1 ? "gold" : "brass");
    }
    for (const fw of g.fireworks) sprite(burst(fw, time), 0, 0, false, 0);
    // Reduced motion at night: one celebratory Eve burst at its full stage.
    if (still && night && g.fireworks.length === 0) {
      sprite(burst({ x: Math.round(l.w * 0.42), y: 14, born: 0, color: "red" }, 0.6), 0, 0, false, 0);
    }
  }
  if (scene === "spring") {
    sprite(lunarNewYearDecor(l, night, time, { lanterns: g.skyLanterns, potSwayUntil: g.potSwayUntil }, still), 0, 0, false, 0);
  }
  if (scene === "rain-water") {
    sprite(
      rainWaterDecor(
        l,
        night,
        time,
        { sprouted: g.shootsSprouted, twirlBorn: g.umbrellaTwirlBorn, geese: g.wildGeese },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "lantern") {
    sprite(lanternDecor(l, night, time, { pulled: g.rabbitPulled, koi: g.koiLantern }, still), 0, 0, false, 0);
  }
  if (scene === "awakening-of-insects") {
    sprite(
      awakeningDecor(
        l,
        night,
        time,
        { bugsAwake: g.bugsAwake, chirpUntil: g.orioleChirpUntil, bolt: g.springBolt, petals: g.peachPetals },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "qingming") {
    sprite(
      qingmingDecor(
        l,
        night,
        time,
        { lanternWarm: g.lanternWarm, swingBorn: g.swingBorn, swallows: g.springSwallows, petals: g.paulowniaPetals },
        still,
      ),
      0,
      0,
      false,
      0,
    );
  }
  if (scene === "christmas") {
    sprite(christmasDecor(l, night, time, { lit: g.christmasLit, sleigh: g.sleigh }, still), 0, 0, false, 0);
  }

  // Flowers lean one cell while something brushes past them.
  for (const f of l.flowers) {
    const lean = (g.sway.get(f.x) ?? 0) > 0 ? (Math.floor(time * 6) % 2 === 0 ? 1 : -1) : 0;
    const top = G - 1 - f.stem;
    for (let j = 1; j <= f.stem; j++) put(f.x + (j < 3 ? lean : 0), top + j, "g2");
    put(f.x + 1, top + Math.floor(f.stem / 2) + 1, "g3");
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) put(f.x + lean + dx, top + dy, f.petal);
    put(f.x + lean, top, "petalC");
  }

  // Yarn (snowball in Major Snow; lucky golden kumquat in Lunar New Year): a 6-cell ball whose marks turn as it rolls.
  const yx = Math.round(g.yarn.x);
  const yy = G - 6;
  const ballMain: Key = scene === "major-snow" ? "snow" : scene === "spring" ? "kumquat" : "g3";
  const ballMark: Key = scene === "major-snow" ? "ice" : scene === "spring" ? "kumquatShade" : "g4";
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if ((x - 2.5) ** 2 + (y - 2.5) ** 2 <= 8) put(yx + x, yy + y, ballMain);
  const turn = Math.floor(g.yarn.x / 2) % 2;
  for (const [x, y] of turn ? [[1, 1], [2, 2], [3, 3], [4, 2], [1, 4]] : [[4, 1], [3, 2], [2, 3], [1, 2], [4, 4]]) put(yx + x, yy + y, ballMark);
  if (scene === "spring") {
    put(yx + 2, yy - 1, "kumquatLeafHi");
    put(yx + 3, yy - 1, "kumquatLeaf");
  } else if (scene !== "major-snow") {
    const away = g.yarn.to >= g.yarn.from ? -1 : 1;
    for (let i = 0; i < 10; i++) put(yx + (away < 0 ? -1 - i : 6 + i), G - 1 - (i % 4 === 1 || i % 4 === 2 ? 1 : 0), "g4");
  }

  if ((night && (scene === "clear" || scene === "cloudy")) || scene === "halloween") {
    for (const f of g.fireflies) {
      if (Math.sin(time * 2 + f.phase) < -0.3) continue;
      const x = f.x + Math.sin(time * 0.5 + f.phase) * 4;
      const y = f.y + Math.cos(time * 0.7 + f.phase) * 3;
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) put(x + dx, y + dy, "halo");
      put(x, y, "g4");
    }
  }

  if (scene === "clear" || scene === "cloudy" || scene === "fog") {
    const bx = l.spots.butterfly;
    const by = Math.max(6, G - 30 + Math.sin(time * 1.3) * 6);
    sprite(BUTTERFLY[Math.floor(time * 5) % 2], bx, by, false, 5);
  }

  for (const x of g.prints) {
    put(x, G, "snowShade");
    put(x + 2, G, "snowShade");
  }

  const lift = cat.mode === "sleep" ? 2 : 0;
  const oy = G - FEET[pose] - lift;
  if (catPresent && g.activity) drawActivity(ctx, g.activity, cat, l);
  else if (catPresent && scene !== "storm") {
    if (cat.mode === "sleep") {
      const cx = Math.round(cat.x);
      ctx.fillStyle = palette.pink;
      ctx.fillRect(cx, G - 2, 17, 1);
      ctx.fillRect(cx - 1, G - 1, 19, 1);
      ctx.fillStyle = palette.cushion;
      ctx.fillRect(cx, G - 1, 17, 1);
    }
    const walk = !still && scene === "rain" && g.rainWalkAt !== null
      ? rainWalk(time - g.rainWalkAt, Math.max(l.spots.minX, sceneSpots(l, scene).minX), l.spots.minX, l.spots.maxX)
      : null;
    if (walk) {
      const x = Math.round(walk.puddleX);
      ctx.fillStyle = palette.puddle;
      ctx.fillRect(x - 7, G, 15, 2);
      ctx.fillStyle = palette.puddleLit;
      ctx.fillRect(x - 4, G, 8, 1);
      if (walk.splash) {
        for (const dx of [-8, -6, 6, 8]) put(x + dx, G - (Math.abs(dx) === 8 ? 2 : 4), "drop");
        put(x + 8, G - 3, "gold");
        put(x + 9, G - 3, "brass");
        for (let dx = 5; dx < 10; dx++) put(x + dx, G - 2, "gold");
      }
    }
    sprite(POSES[pose], Math.round(cat.x), oy, cat.dir === 1);
    if (walk) sprite(RAIN_UMBRELLA, Math.round(cat.x), G - 21, cat.dir === 1);
    if (scene === "start-of-spring") {
      sprite(SPRING_COLLAR, Math.round(cat.x) + 1, oy + SPRING_COLLAR_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "new-years-eve") {
      sprite(EVE_SCARF, Math.round(cat.x) + 1, oy + EVE_SCARF_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "spring") {
      sprite(LION_HOOD, Math.round(cat.x), oy + LION_HOOD_TOP[pose], cat.dir === 1, 14);
      sprite(LION_COLLAR, Math.round(cat.x) + 1, oy + LION_COLLAR_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "rain-water") {
      sprite(LOTUS_CAPE, Math.round(cat.x), oy + LOTUS_CAPE_ROW[pose], cat.dir === 1, 14);
    }
    if (scene === "lantern") {
      sprite(LANTERN_COLLAR, Math.round(cat.x) + 1, oy + LANTERN_COLLAR_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "awakening-of-insects") {
      sprite(PEACH_COLLAR, Math.round(cat.x) + 1, oy + PEACH_COLLAR_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "qingming") {
      sprite(WILLOW_COLLAR, Math.round(cat.x) + 1, oy + WILLOW_COLLAR_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "halloween") sprite(WITCH_HAT, Math.round(cat.x) + 2, oy + HAT_TOP[pose], cat.dir === 1, 12);
    if (scene === "minor-snow") {
      sprite(PLAID_SCARF, Math.round(cat.x) + 1, oy + PLAID_SCARF_ROW[pose], cat.dir === 1, 12);
    }
    if (scene === "major-snow") {
      sprite(PLUSH_EARMUFFS, Math.round(cat.x), oy + EARMUFF_TOP[pose], cat.dir === 1, 14);
    }
    if (scene === "winter-solstice") {
      sprite(KNIT_CAP, Math.round(cat.x) + 1, oy + CAP_TOP[pose], cat.dir === 1, 12);
      if (night && !still && time < g.breathUntil && cat.mode !== "sleep") {
        const bx = cat.dir === 1 ? Math.round(cat.x) + 14 : Math.round(cat.x) - 4;
        sprite(BREATH_PUFF, bx, oy + 6, cat.dir === 1, 4);
      }
    }
    if (scene === "new-year") {
      sprite(PARTY_HAT, Math.round(cat.x) + 2, oy + PARTY_HAT_TOP[pose], cat.dir === 1, 10);
    }
    if (scene === "christmas") {
      sprite(SANTA_CAP, Math.round(cat.x) + 2, oy + SANTA_CAP_TOP[pose], cat.dir === 1, 12);
    }
    if (scene === "minor-cold") {
      sprite(FLEECE_CAPELET, Math.round(cat.x), oy + CAPELET_ROW[pose], cat.dir === 1, 14);
      if (night && !still && time < g.breathUntil && cat.mode !== "sleep") {
        const bx = cat.dir === 1 ? Math.round(cat.x) + 14 : Math.round(cat.x) - 4;
        sprite(BREATH_PUFF, bx, oy + 6, cat.dir === 1, 4);
      }
    }
    if (scene === "major-cold") {
      sprite(QUILTED_VEST, Math.round(cat.x) + 1, oy + VEST_ROW[pose], cat.dir === 1, 12);
    }
    if (cat.mode === "sleep") {
      const rise = (time * 2) % 6;
      sprite(ZED_BIG, cat.x + 13, oy - 2 - Math.floor(rise / 2), false, 3);
      if (rise > 2) sprite(ZED_SMALL, cat.x + 17, oy - 6 - Math.floor(rise / 3), false, 2);
    }
  }
  for (const h of g.hearts) {
    if (scene === "halloween") {
      ctx.globalAlpha = still ? 1 : Math.min(1, (0.8 - h.age) / 0.3);
      sprite(CANDY, h.x - 2, h.y - (still ? 0 : Math.floor(h.age / 0.8 * 6)), false, 9);
      ctx.globalAlpha = 1;
      continue;
    }
    if (isCustomTokenScene(scene)) {
      ctx.globalAlpha = still ? 1 : Math.min(1, (0.9 - h.age) / 0.25);
      const liftY = still ? 0 : Math.floor((h.age / 0.9) * 5);
      if (scene === "minor-snow") sprite(PERSIMMON_CAKE_TOKEN, h.x - 1, h.y - liftY, false, 8);
      else if (scene === "major-snow") sprite(SWEET_POTATO_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "winter-solstice") sprite(TANGYUAN_SPOON_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "new-year") sprite(STARBURST_CHARM, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "minor-cold") sprite(ROASTED_CHESTNUT_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "major-cold") sprite(HAWTHORN_SKEWER_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "start-of-spring") sprite(SPRING_ROLL_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "new-years-eve") sprite(YASUI_HONGBAO_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "spring") sprite(FUDAI_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "rain-water") sprite(APRICOT_BLOSSOM_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "lantern") sprite(YUANXIAO_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "awakening-of-insects") sprite(PEAR_TOKEN, h.x - 2, h.y - liftY, false, 9);
      else if (scene === "christmas") sprite(CANDY_CANE_CHARM, h.x - 2, h.y - liftY, false, 9);
      else sprite(QINGTUAN_TOKEN, h.x - 2, h.y - liftY, false, 9);
      ctx.globalAlpha = 1;
      continue;
    }
    if (h.age > 0.9 && Math.floor(h.age * 10) % 2 === 0) continue;
    const y = h.y - h.age * 5;
    sprite(HEART, h.x, y, false, 5);
  }

  if (scene === "halloween" && g.ghost) {
    const frame = ghostFrame(g.ghost, time, still);
    ctx.globalAlpha = frame.opacity;
    sprite(frame.dots, 0, 0);
    ctx.globalAlpha = 1;
  }

  for (const p of g.puffs) {
    if (p.smoke) {
      const r = 1 + Math.floor(p.age * 6);
      for (const [dx, dy] of [[-r, 0], [r, 0], [0, -r], [-1, -r - 1], [1, -r]]) put(p.x + dx, p.y + dy - p.age * 6, "smoke");
    } else {
      for (const [dx, dy] of [[-1, -1], [1, -1], [-2, 1], [2, 0], [0, -2]]) put(p.x + dx * (1 + p.age * 8), p.y + dy, p.age < 0.08 ? "spark" : "gold");
    }
  }
  for (const b of g.bits) {
    put(b.x, b.y, b.key);
    if (b.key === "drop") {
      put(b.x, b.y + 1, "drop");
      put(b.x - 1, b.y + 2, "drop");
    }
  }

  sprite(sky.front, 0, 0, false, 0);
  if (scene === "minor-snow") sprite(minorSnowGraupel(l, night, time, still), 0, 0, false, 0);
  if (scene === "rain-water") sprite(rainWaterMist(l, time, still), 0, 0, false, 0);
  if (scene === "qingming") sprite(qingmingMist(l, time, still), 0, 0, false, 0);
  if (scene === "christmas") sprite(christmasSnow(l, night, time, still), 0, 0, false, 0);
  if (scene === "major-snow") {
    sprite(majorSnowFlakes(l, time, g.snowFlurryUntil, still), 0, 0, false, 0);
    if (!still && time < g.snowPuffUntil) {
      const sb = snowCatBox(l);
      const spread = Math.round((1 - (g.snowPuffUntil - time) / 0.28) * 3);
      for (const [dx, dy] of [[-1, 2], [sb.w, 2], [2, -1], [sb.w - 3, -1]]) {
        put(sb.x + dx + (dx < 2 ? -spread : spread), sb.y + dy - spread, "snow");
      }
    }
  }

  // At night only the windows and 煤球's eyes come through the fog.
  if (scene === "fog" && night) {
    windowLights();
    sprite(POSES[pose].filter(([, , k]) => k === "eye"), Math.round(cat.x), oy, cat.dir === 1);
  } else if (scene === "fog") {
    // By day 煤球 stays visible, only its feet in the fog.
    sprite(POSES[pose].filter(([, y]) => y < FEET[pose] - 2), Math.round(cat.x), oy, cat.dir === 1);
  }
}

/** Overlays the old scene where the dither has not reached yet. */
function dither(ctx: CanvasRenderingContext2D, from: ImageData, step: number) {
  const { width: w, height: h } = ctx.canvas;
  if (from.width !== w || from.height !== h) return;
  const now = ctx.getImageData(0, 0, w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (BAYER[y & 3][x & 3] < step * 2) continue;
      const i = (y * w + x) * 4;
      now.data.set(from.data.subarray(i, i + 4), i);
    }
  }
  ctx.putImageData(now, 0, 0);
}

/** 煤球's garden: a pixel scene in the site's blues that 煤球 wanders around, in one of eight themes. */
export function GardenBanner({ theme, still, scene = "clear", windy = false }: {
  theme: Theme;
  still: boolean;
  scene?: SceneName;
  windy?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Survives a theme or scene switch, so 煤球 keeps walking where it was.
  const gardenRef = useRef<Garden | null>(null);

  useEffect(() => {
    setCatLook({ scene, theme });
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    let g: Garden | null = gardenRef.current;
    const night = nightOf(theme);
    const activities = still ? [] : gardenRituals(scene, night, windy);
    const activityImages = new Map(activities.map((id) => {
      const image = new Image();
      image.src = ritualArt(id);
      return [id, image];
    }));

    const build = () => {
      const { w, h } = gridSize(wrap.clientWidth, wrap.clientHeight);
      if (!w || !h) return;
      const l = layout(w, h);
      const sameScene = g?.scene === scene ? g : null;
      const sameWidth = sameScene?.l.w === w ? sameScene : null;
      const fade =
        g && g.scene !== scene && !still && canvas.width === w && canvas.height === h
          ? { from: ctx.getImageData(0, 0, w, h), age: 0 }
          : null;
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${w * CELL}px`;
      canvas.style.height = `${h * CELL}px`;
      const startX = still ? l.spots.cushion : Math.round((l.spots.minX + l.spots.maxX) / 2);
      g = {
        l,
        scene,
        bg: paintBackground(l, theme, scene),
        flashBg: scene === "storm" ? paintBackground(l, theme, scene, true) : null,
        cat: still ? { ...newCat(startX), mode: "sleep", timer: Infinity } : (g?.cat ?? newCat(startX)),
        rainWalkAt: still ? null : (sameWidth?.rainWalkAt ?? null),
        rainWalkDone: sameScene?.rainWalkDone ?? false,
        activity: sameWidth?.activity && activities.includes(sameWidth.activity.id) ? sameWidth.activity : null,
        seenActivities: sameScene?.seenActivities ?? new Set(),
        nextActivityAt: sameScene?.nextActivityAt ?? (g?.time ?? 0) + 1.5,
        yarn: g?.yarn ?? { x: l.bowl - 34, from: l.bowl - 34, to: l.bowl - 34, t: 1 },
        fireflies:
          (scene === "halloween" && !night ? [] : sameScene?.fireflies) ??
          [0.27, 0.68, 0.16, 0.45, 0.94].map((fx, i) => ({ x: Math.round(w * fx), y: l.ground - [23, 25, 29, 41, 43][i], phase: i * 1.7 })),
        hearts: [],
        sway: new Map(),
        pointer: null,
        overCat: false,
        overHouse: false,
        houseWarm: sameScene?.houseWarm ?? false,
        pounce: null,
        pets: g?.pets ?? 0,
        time: g?.time ?? 0,
        // Keep ground marks when redrawing the same scene at the same width.
        prints: sameWidth?.prints ?? [],
        lastPrint: sameWidth?.lastPrint ?? -1,
        fireworks: [],
        trails: [],
        nextLaunch: (g?.time ?? 0) + 1.5,
        popped: sameScene?.popped ?? 0,
        nextPop: null,
        puffs: [],
        bits: sameWidth?.bits.filter((b) => b.key !== "drop") ?? [],
        fade: still ? null : (fade ?? sameScene?.fade ?? null),
        pumpkinLit: night,
        ghost: null,
        lastTreat: -Infinity,
        petUntil: 0,
        blinkUntil: 0,
        targetSize: 0,
        // Minor Snow (transient falling fruit clears on scene change)
        brazierFanned: sameScene?.brazierFanned ?? false,
        persimmonsDropped: sameScene?.persimmonsDropped ?? 0,
        boughSwayUntil: 0,
        fallingPersimmons: sameWidth?.fallingPersimmons ?? [],
        // Major Snow (transient flurries, glints, paw prints clear on scene change)
        snowCatStage: sameScene?.snowCatStage ?? (still ? 3 : 1),
        snowPrints: sameWidth?.snowPrints ?? [],
        snowPrintParity: sameWidth?.snowPrintParity ?? 0,
        icicleGlintAt: null,
        snowFlurryUntil: 0,
        snowPuffUntil: 0,
        // Winter Solstice (transient meteor, breath puffs, petals clear on scene change)
        hearthStoked: sameScene?.hearthStoked ?? false,
        wintersweetBlooms: sameScene?.wintersweetBlooms ?? (still ? 5 : 4),
        meteor: null,
        petals: [],
        nextBreathAt: (g?.time ?? 0) + 5,
        breathUntil: 0,
        // New Year's Day (transient sparklers & torn page clear on scene change)
        calendarTurned: sameScene?.calendarTurned ?? (!night || still),
        tearBorn: null,
        sparklers: [],
        // Minor Cold (transient streaks, diamond star & feathers clear on scene change)
        nestStage: sameScene?.nestStage ?? (still ? 2 : 1),
        iceStreakBorn: null,
        iceGlideUntil: 0,
        diamondStar: null,
        feathers: [],
        // Major Cold (transient dust motes, wind gust & glints clear on scene change)
        frostSwept: sameScene?.frostSwept ?? false,
        sweepBorn: null,
        hawthorns: sameScene?.hawthorns ?? 3,
        pluckGlintUntil: 0,
        coldGust: null,
        // Start of Spring
        kiteLofted: sameScene?.kiteLofted ?? false,
        kiteBorn: null,
        oxSprouted: sameScene?.oxSprouted ?? false,
        oxNodUntil: 0,
        eastBreeze: null,
        // New Year's Eve
        platterWarm: sameScene?.platterWarm ?? false,
        // Lunar New Year (正月初一)
        skyLanterns: [],
        potSwayUntil: 0,
        // Rain Water
        shootsSprouted: sameScene?.shootsSprouted ?? false,
        umbrellaTwirlBorn: null,
        wildGeese: null,
        // Lantern Festival (正月十五)
        rabbitPulled: sameScene?.rabbitPulled ?? false,
        koiLantern: null,
        // Awakening of Insects (惊蛰)
        bugsAwake: sameScene?.bugsAwake ?? false,
        orioleChirpUntil: 0,
        springBolt: null,
        peachPetals: [],
        // Qingming (清明)
        lanternWarm: sameScene?.lanternWarm ?? false,
        swingBorn: null,
        springSwallows: null,
        paulowniaPetals: [],
        // Christmas (transient sleigh clears on scene change)
        christmasLit: sameScene?.christmasLit ?? still,
        sleigh: null,
      };
      g.cat = { ...g.cat, x: Math.min(g.cat.x, l.spots.maxX) };
      gardenRef.current = g;
      g.yarn.x = Math.min(g.yarn.x, l.spots.maxX);
    };

    const setData = (key: string, value: string | null) => {
      if (value === null) {
        if (key in canvas.dataset) delete canvas.dataset[key];
      } else if (canvas.dataset[key] !== value) {
        canvas.dataset[key] = value;
      }
    };
    const pressedButtons = {
      house: wrap.querySelector<HTMLElement>('[data-garden-action="house"]'),
      pumpkin: wrap.querySelector<HTMLElement>('[data-garden-action="pumpkin"]'),
      brazier: wrap.querySelector<HTMLElement>('[data-garden-action="brazier"]'),
      hearth: wrap.querySelector<HTMLElement>('[data-garden-action="hearth"]'),
      calendar: wrap.querySelector<HTMLElement>('[data-garden-action="calendar"]'),
      sweep: wrap.querySelector<HTMLElement>('[data-garden-action="sweep"]'),
      kite: wrap.querySelector<HTMLElement>('[data-garden-action="kite"]'),
      platter: wrap.querySelector<HTMLElement>('[data-garden-action="platter"]'),
      rabbit: wrap.querySelector<HTMLElement>('[data-garden-action="rabbit"]'),
      quietLantern: wrap.querySelector<HTMLElement>('[data-garden-action="quiet-lantern"]'),
      christmasTree: wrap.querySelector<HTMLElement>('[data-garden-action="christmas-tree"]'),
    };
    const setPressed = (btn: HTMLElement | null, pressed: boolean) => {
      if (!btn) return;
      const value = String(pressed);
      if (btn.getAttribute("aria-pressed") !== value) btn.setAttribute("aria-pressed", value);
    };

    const render = (cachedHit?: ReturnType<typeof hits>) => {
      if (!g) return;
      const catPresent = getCatZone() === "garden";
      const hit = cachedHit ?? hits(g, night, catPresent);
      let cat = g.cat;
      if (still) cat = { ...cat, mode: hit.cat ? "happy" : cat.mode };
      if (g.time < g.petUntil) cat = { ...cat, mode: "happy" };
      let pose = poseOf(cat, g.time);
      if (scene === "snow" && (pose === "idle" || pose === "blink")) pose = "happy"; // 煤球 loves snow
      if (scene === "halloween" && g.time < g.blinkUntil) pose = "blink";
      draw(ctx, { ...g, cat }, theme, pose, hit.house || g.houseWarm, still, catPresent);
      if (g.fade) {
        const stepNo = Math.floor(g.fade.age / FADE_STEP) + 1;
        if (stepNo >= FADE_STEPS) g.fade = null;
        else dither(ctx, g.fade.from, stepNo);
      }
      setData("houseWarm", String(g.houseWarm));
      setPressed(pressedButtons.house, g.houseWarm);
      setData("crackersPopped", String(g.popped));
      setData("fireworks", String(g.fireworks.length + g.trails.length));
      setData("yarnX", String(Math.round(g.yarn.x)));
      setData("pumpkinLit", String(g.pumpkinLit));
      setData("ghost", String(!!g.ghost && (still || g.time - g.ghost.born < 1.6)));
      setPressed(pressedButtons.pumpkin, g.pumpkinLit);
      setData("brazierFanned", String(g.brazierFanned));
      setData("persimmonsDropped", String(g.persimmonsDropped));
      setPressed(pressedButtons.brazier, g.brazierFanned);
      setData("snowCatStage", String(g.snowCatStage));
      setData("icicleGlint", String(g.icicleGlintAt !== null && (still || g.time - g.icicleGlintAt < ICICLE_GLINT_FOR)));
      setData("hearthStoked", String(g.hearthStoked));
      setData("wintersweetBlooms", String(g.wintersweetBlooms));
      setPressed(pressedButtons.hearth, g.hearthStoked);
      setData("calendarPage", g.calendarTurned ? "01" : "31");
      setData("sparklers", String(g.sparklers.length));
      setPressed(pressedButtons.calendar, g.calendarTurned);
      setData("nestStage", String(g.nestStage));
      setData("iceGlide", String(g.iceStreakBorn !== null && (still || g.time - g.iceStreakBorn < ICE_STREAK_FOR)));
      setData("frostSwept", String(g.frostSwept));
      setData("hawthorns", String(g.hawthorns));
      setPressed(pressedButtons.sweep, g.frostSwept);
      setData("kiteLofted", String(g.kiteLofted));
      setData("oxSprouted", String(g.oxSprouted));
      setPressed(pressedButtons.kite, g.kiteLofted);
      setData("platterWarm", String(g.platterWarm));
      setPressed(pressedButtons.platter, g.platterWarm);
      setData("skyLanterns", String(g.skyLanterns.length));
      setData("shootsSprouted", String(g.shootsSprouted));
      setData("umbrellaTwirl", String(g.umbrellaTwirlBorn !== null && (still || g.time - g.umbrellaTwirlBorn < UMBRELLA_TWIRL_FOR)));
      setData("wildGeese", String(!!g.wildGeese && (still || g.time - g.wildGeese.born < GEESE_FOR)));
      setData("rabbitPulled", String(g.rabbitPulled));
      setPressed(pressedButtons.rabbit, g.rabbitPulled);
      setData("koiLantern", String(!!g.koiLantern && (still || g.time - g.koiLantern.born < KOI_LANTERN_FOR)));
      setData("bugsAwake", String(g.bugsAwake));
      setData("springBolt", String(!!g.springBolt && (still || g.time - g.springBolt.born < SPRING_BOLT_FOR)));
      setData("lanternWarm", String(g.lanternWarm));
      setPressed(pressedButtons.quietLantern, g.lanternWarm);
      setData("springSwallows", String(!!g.springSwallows && (still || g.time - g.springSwallows.born < SWALLOWS_FOR)));
      setData("christmasLit", String(g.christmasLit));
      setPressed(pressedButtons.christmasTree, g.christmasLit);
      setData("sleigh", String(!!g.sleigh && (still || g.time - g.sleigh.born < SLEIGH_FOR)));
      setData("catX", String(Math.round((g.cat.x + 8) * CELL)));
      setData("catY", String(Math.round((g.l.ground - 6) * CELL)));
      if (g.activity) {
        setData("activity", g.activity.id);
        setData("activityFrame", String(g.activity.frame));
      } else {
        setData("activity", null);
        setData("activityFrame", null);
      }
      setData("catPresent", String(catPresent));
      setData("catMode", !catPresent || scene === "storm" ? "hidden" : cat.mode);
    };

    /** False when two bursts are already up. */
    const launch = (x: number, toY: number, heard = false) => {
      if (!g || g.fireworks.length + g.trails.length >= MAX_BURSTS) return false;
      const colors: Firework["color"][] = ["red", "gold", "g4"];
      g.trails.push({ x: Math.round(x), y: g.l.ground - 2, toY: Math.round(toY), color: colors[Math.floor(Math.random() * 3)], heard });
      return true;
    };

    const updateActivity = (g: Garden, dt: number, interrupted: boolean) => {
      if (g.activity) {
        const frame = ritualFrame(g.activity.id, g.time - g.activity.at);
        if (interrupted || frame === null) {
          g.activity = null;
          g.nextActivityAt = g.time + 6;
          g.cat = { ...g.cat, mode: "sit", timer: 1.5 };
        } else {
          g.activity.frame = frame;
          if (g.activity.id === "hike") {
            const { minX, maxX } = g.l.spots;
            const x = Math.max(minX, Math.min(maxX, g.cat.x + g.cat.dir * 7 * dt));
            g.cat = { ...g.cat, x };
          }
        }
      }
      if (interrupted || g.activity || g.time < g.nextActivityAt || g.cat.mode !== "sit" || g.cat.goal === "yarn") return;
      const id = activities.find((id) => {
        const image = activityImages.get(id);
        return !g.seenActivities.has(id) && !!image?.naturalWidth;
      });
      if (!id) return;
      const image = activityImages.get(id)!;
      g.activity = { id, image, at: g.time, frame: 0 };
      g.seenActivities.add(id);
      if (id === "hike") {
        const { minX, maxX } = g.l.spots;
        g.cat = { ...g.cat, dir: maxX - g.cat.x > g.cat.x - minX ? 1 : -1 };
      }
    };

    const tick = (dt: number) => {
      if (!g) return;
      g.time += dt;
      if (g.fade) g.fade.age += dt;
      const catPresent = getCatZone() === "garden";
      const hit = hits(g, night, catPresent);
      const { l } = g;
      const w = l.w;
      const pan = (x: number) => panAt(x, w);
      if (hit.cat && !g.overCat) pet();
      g.overCat = hit.cat;
      // The lamps click on, unless rain has lit them already.
      if (hit.house && !g.overHouse && scene !== "rain" && scene !== "storm") lampSound(pan(l.house.x + l.house.w / 2));
      g.overHouse = hit.house;
      l.spots.butterfly = Math.round(w / 2 + Math.sin(g.time * 0.4) * w * 0.3);

      // In rain, take one short walk after reaching shelter. A pet or yarn throw interrupts it.
      const rainy = scene === "rain" || scene === "storm";
      const shelterX = Math.max(l.spots.minX, sceneSpots(l, scene).minX);
      const sheltered = rainy && Math.abs(g.cat.x - shelterX) < 1 && g.cat.goal !== "yarn";
      const hoverCat = hit.cat || g.time < g.petUntil;
      updateActivity(g, dt, hoverCat || hit.house || g.pounce !== null);
      if (scene === "rain" && sheltered && g.cat.mode === "sit" && !hoverCat && g.pounce === null && !g.rainWalkDone) {
        g.rainWalkAt = g.time;
        g.rainWalkDone = true;
      }
      const walk = g.rainWalkAt !== null && !hoverCat && g.pounce === null
        ? rainWalk(g.time - g.rainWalkAt, shelterX, l.spots.minX, l.spots.maxX)
        : null;
      if (walk) {
        g.cat = {
          ...g.cat,
          x: walk.x,
          dir: walk.dir,
          mode: walk.paused ? "sit" : "walk",
          target: shelterX,
          clock: g.cat.clock + dt,
        };
      } else if (!g.activity) {
        g.rainWalkAt = null;
        if (rainy && g.cat.goal === "yarn" && g.cat.mode === "sit") g.cat = { ...g.cat, goal: "wander" };
        const spots = sheltered && g.pounce === null ? { ...l.spots, minX: shelterX, maxX: shelterX } : l.spots;
        if (rainy && !sheltered && g.cat.goal !== "yarn" &&
          (g.cat.mode === "sit" || g.cat.mode === "sleep" || (g.cat.mode === "walk" && g.cat.target !== shelterX))) {
          g.cat = { ...g.cat, mode: "walk", goal: "wander", target: shelterX };
        }
        g.cat = step(g.cat, dt, { hoverCat, hoverHouse: hit.house && !rainy, pounce: g.pounce, spots }, Math.random);
      }
      g.pounce = null;

      if (catPresent && scene === "snow" && (g.cat.mode === "walk" || g.cat.mode === "chase")) {
        const x = Math.round(g.cat.x) + (g.cat.dir === 1 ? 3 : 10);
        if (Math.abs(x - g.lastPrint) >= 4) {
          g.prints = [...g.prints, x].slice(-MAX_PRINTS);
          g.lastPrint = x;
        }
      }
      if (scene === "major-snow") {
        if (catPresent && (g.cat.mode === "walk" || g.cat.mode === "chase")) {
          const x = Math.round(g.cat.x) + (g.cat.dir === 1 ? 3 : 10);
          if (Math.abs(x - g.lastPrint) >= 5) {
            g.snowPrints = [...g.snowPrints, { x, row: g.snowPrintParity, born: g.time }].slice(-MAX_SNOW_PRINTS);
            g.snowPrintParity = g.snowPrintParity === 0 ? 1 : 0;
            g.lastPrint = x;
          }
        }
        g.snowPrints = g.snowPrints.filter((p) => g!.time - p.born < SNOW_PRINT_FOR);
        if (g.icicleGlintAt !== null && g.time - g.icicleGlintAt >= ICICLE_GLINT_FOR) g.icicleGlintAt = null;
      }
      if (scene === "winter-solstice") {
        if (g.meteor && g.time - g.meteor.born >= METEOR_FOR) g.meteor = null;
        g.petals = g.petals.filter((p) => p.y + (g!.time - p.born) * 6 < l.ground);
        if (night && g.time >= g.nextBreathAt) {
          g.breathUntil = g.time + 0.6;
          g.nextBreathAt = g.time + 5 + Math.random() * 2;
        }
      }
      if (scene === "new-year") {
        g.sparklers = g.sparklers.filter((s) => g!.time - s.born < SPARKLER_FOR);
        if (g.tearBorn !== null && g.time - g.tearBorn >= PAGE_TEAR_FOR) g.tearBorn = null;
      }
      if (scene === "minor-cold") {
        if (g.iceStreakBorn !== null && g.time - g.iceStreakBorn >= ICE_STREAK_FOR) g.iceStreakBorn = null;
        if (g.diamondStar && g.time - g.diamondStar.born >= DIAMOND_STAR_FOR) g.diamondStar = null;
        g.feathers = g.feathers.filter((f) => f.y + (g!.time - f.born) * 5 < l.ground);
        if (night && g.time >= g.nextBreathAt) {
          g.breathUntil = g.time + 0.6;
          g.nextBreathAt = g.time + 5 + Math.random() * 2;
        }
      }
      if (scene === "major-cold") {
        if (g.sweepBorn !== null && g.time - g.sweepBorn >= SWEEP_DUST_FOR) g.sweepBorn = null;
        if (g.coldGust && g.time - g.coldGust.born >= COLD_GUST_FOR) g.coldGust = null;
      }
      if (scene === "start-of-spring") {
        if (g.kiteBorn !== null && g.time - g.kiteBorn >= 0.8) g.kiteBorn = null;
        if (g.eastBreeze && g.time - g.eastBreeze.born >= EAST_BREEZE_FOR) g.eastBreeze = null;
      }
      if (scene === "new-years-eve") {
        // 鞭炮: one cracker every 2 frames, from the bottom up. 煤球 runs to the house side.
        if (hit.crackers && g.nextPop === null && g.popped < EVE_CRACKERS) {
          g.nextPop = g.time;
          g.cat = { ...g.cat, mode: "chase", goal: "wander", target: l.spots.maxX, dir: 1 };
        }
        while (g.nextPop !== null && g.time >= g.nextPop) {
          const at = eveCrackerAt(l, g.popped);
          g.puffs.push({ ...at, age: 0, smoke: false }, { ...at, age: 0, smoke: true });
          popSound(pan(at.x));
          for (let i = 0; i < 3; i++) {
            g.bits.push({ x: at.x + Math.round((Math.random() - 0.5) * 10), y: at.y, rest: l.ground + Math.floor(Math.random() * 3), key: i ? "red" : "redDark" });
          }
          g.popped++;
          g.nextPop = g.popped < EVE_CRACKERS ? g.nextPop + 2 / 30 : null;
        }
        if (night && g.time >= g.nextLaunch) {
          launch(w * (0.12 + Math.random() * 0.5), 8 + Math.random() * (l.ground - 48));
          g.nextLaunch = g.time + 4 + Math.random() * 3;
        }
        for (const t of g.trails) t.y -= dt * 60; // 2 cells a frame
        for (const t of g.trails.filter((t) => t.y <= t.toY)) {
          g.fireworks.push({ x: t.x, y: t.toY, born: g.time, color: t.color });
          if (t.heard) burstSound(pan(t.x));
        }
        g.trails = g.trails.filter((t) => t.y > t.toY);
        g.fireworks = g.fireworks.filter((f) => g!.time - f.born < BURST_FOR);
      }
      if (scene === "spring") {
        g.skyLanterns = g.skyLanterns.filter((item) => g!.time - item.born < SKY_LANTERN_FOR);
        if (night && g.skyLanterns.length === 0 && g.time >= g.nextLaunch) {
          g.skyLanterns = launchSkyLantern(
            g.skyLanterns,
            l,
            Math.round(w * (0.24 + Math.random() * 0.42)),
            l.ground - 26,
            g.time,
          );
          g.nextLaunch = g.time + 9 + Math.random() * 3;
        }
      }
      if (scene === "rain-water") {
        if (g.umbrellaTwirlBorn !== null && g.time - g.umbrellaTwirlBorn >= UMBRELLA_TWIRL_FOR) g.umbrellaTwirlBorn = null;
        if (g.wildGeese && g.time - g.wildGeese.born >= GEESE_FOR) g.wildGeese = null;
      }
      if (scene === "lantern") {
        if (g.koiLantern && g.time - g.koiLantern.born >= KOI_LANTERN_FOR) g.koiLantern = null;
      }
      if (scene === "awakening-of-insects") {
        if (g.springBolt && g.time - g.springBolt.born >= SPRING_BOLT_COOLDOWN) g.springBolt = null;
        g.peachPetals = g.peachPetals.filter((p) => p.y + (g!.time - p.born) * 5 < l.ground);
      }
      if (scene === "qingming") {
        if (g.swingBorn !== null && g.time - g.swingBorn >= SWING_FOR) g.swingBorn = null;
        if (g.springSwallows && g.time - g.springSwallows.born >= SWALLOWS_FOR) g.springSwallows = null;
        g.paulowniaPetals = g.paulowniaPetals.filter((p) => p.y + (g!.time - p.born) * 4.5 < l.ground);
      }
      if (scene === "christmas") {
        if (g.sleigh && g.time - g.sleigh.born >= SLEIGH_FOR) g.sleigh = null;
      }
      g.puffs = g.puffs.map((p) => ({ ...p, age: p.age + dt })).filter((p) => p.age < (p.smoke ? 0.5 : 0.15));
      for (const b of g.bits) if (b.y < b.rest) b.y = Math.min(b.rest, b.y + dt * (b.key === "drop" ? 30 : 14));
      for (const b of g.bits) if (b.key === "drop" && b.y >= b.rest) dropSound(pan(b.x));
      g.bits = g.bits.filter((b) => b.key !== "drop" || b.y < b.rest);

      const y = g.yarn;
      if (y.t < 1) {
        y.t = Math.min(1, y.t + dt / 0.8);
        y.x = y.from + (y.to - y.from) * (1 - (1 - y.t) ** 3);
      }
      g.hearts = g.hearts
        .map((h) => ({ ...h, age: h.age + dt }))
        .filter((h) => h.age < (scene === "halloween" ? 0.8 : isCustomTokenScene(scene) ? 0.9 : 1.2));
      for (const f of l.flowers) {
        const near = Math.abs(g.cat.x + 8 - f.x) < 4 && g.cat.mode !== "sit";
        const left = Math.max(0, (g.sway.get(f.x) ?? 0) - dt);
        g.sway.set(f.x, near ? 0.4 : left);
      }
    };

    const pet = () => {
      if (!g) return;
      const now = performance.now() / 1000;
      if (!still && (scene === "halloween" || isCustomTokenScene(scene)) && now - g.lastTreat < 1) return;
      g.lastTreat = now;
      g.pets++;
      const dur = scene === "halloween" ? 0.8 : isCustomTokenScene(scene) ? 0.9 : 0.6;
      g.petUntil = g.time + dur;
      g.blinkUntil = 0;
      g.cat = { ...g.cat, mode: "happy", timer: dur };
      g.hearts = [
        ...g.hearts,
        { x: g.cat.x + 6, y: g.l.ground - (scene === "halloween" ? 31 : isCustomTokenScene(scene) ? 24 : 18), age: 0 },
      ].slice(-12);
      petSound(petCue(scene), panAt(g.cat.x + 8, g.l.w));
    };
    const warmHouse = () => {
      if (!g) return;
      g.houseWarm = !g.houseWarm;
      if (scene !== "rain" && scene !== "storm") lampSound(panAt(g.l.house.x + g.l.house.w / 2, g.l.w));
      if (g.houseWarm) {
        if (still) {
          g.petUntil = 0;
          g.cat = { ...g.cat, x: g.l.spots.cushion, mode: "sleep", goal: "cushion", target: g.l.spots.cushion };
        } else if (scene !== "rain" && scene !== "storm") {
          g.cat = { ...g.cat, mode: "walk", goal: "cushion", target: g.l.spots.cushion, dir: g.l.spots.cushion >= g.cat.x ? 1 : -1 };
        }
      }
    };
    const rollYarn = (targetX?: number) => {
      if (!g) return;
      const { l } = g;
      const raw = targetX ?? Math.round(l.spots.minX + (l.spots.maxX - l.spots.minX) * 0.45);
      const to = Math.max(l.spots.minX, Math.min(l.spots.maxX + 10, raw));
      if (still) {
        g.yarn = { x: to, from: to, to, t: 1 };
        g.petUntil = 0;
        g.cat = { ...g.cat, mode: "alert", goal: "yarn", target: Math.max(l.spots.minX, Math.min(l.spots.maxX, to - 5)), dir: to >= g.cat.x ? 1 : -1 };
      } else {
        g.yarn = { x: g.yarn.x, from: g.yarn.x, to, t: 0 };
        g.pounce = to + 3;
      }
      yarnSound(panAt(to, l.w));
    };
    const lightCrackers = () => {
      if (!g || scene !== "new-years-eve" || g.popped >= EVE_CRACKERS) return;
      const { l } = g;
      if (still) {
        for (let i = g.popped; i < EVE_CRACKERS; i++) {
          const at = eveCrackerAt(l, i);
          g.bits.push({ x: at.x, y: l.ground + (i % 3), rest: l.ground + (i % 3), key: i % 2 ? "red" : "redDark" });
        }
        g.popped = EVE_CRACKERS;
        g.petUntil = 0;
        g.cat = { ...g.cat, x: l.spots.maxX, mode: "alert", dir: 1 };
        popSound(panAt(eveCrackerBox(l).x, l.w));
        return;
      }
      if (g.nextPop === null) {
        g.nextPop = g.time;
        g.cat = { ...g.cat, mode: "chase", goal: "wander", target: l.spots.maxX, dir: 1 };
      }
    };
    const warmPlatter = () => {
      if (!g) return;
      g.platterWarm = !g.platterWarm;
      const platter = dumplingPlatterBox(g.l);
      if (!still && g.platterWarm) {
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, platter.x - 16));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
      lampSound(panAt(platter.x, g.l.w));
    };
    const launchFirework = (x?: number, y?: number) => {
      if (!g || scene !== "new-years-eve" || !night) return;
      const { l } = g;
      const tx = Math.round(x ?? l.w * 0.44);
      const ty = Math.round(y ?? Math.max(10, l.ground - 52));
      const pan = panAt(tx, l.w);
      if (still) {
        if (g.fireworks.length >= MAX_BURSTS) g.fireworks = [];
        else g.fireworks = [...g.fireworks, { x: tx, y: ty, born: g.time - 0.5, color: g.fireworks.length % 2 ? "gold" : "red" }];
        g.petUntil = 0;
        g.cat = { ...g.cat, mode: "alert", dir: tx > g.cat.x + 8 ? 1 : -1 };
        burstSound(pan);
        return;
      }
      if (launch(tx, ty, true)) skySound("firework", pan, (l.ground - 2 - ty) / 60);
      g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
    };
    const rollKumquat = () => {
      if (!g) return;
      g.potSwayUntil = still ? 0 : g.time + 0.5;
      rollYarn(Math.round(g.l.spots.minX + (g.l.spots.maxX - g.l.spots.minX) * 0.35));
    };
    const releaseSkyLantern = (x?: number, y?: number) => {
      if (!g || scene !== "spring") return;
      const { l } = g;
      const tx = Math.round(x ?? l.w * 0.44);
      const ty = Math.round(y ?? Math.max(12, l.ground - 34));
      const pan = panAt(tx, l.w);
      if (!night) {
        g.bits.push({ x: tx, y: still ? l.ground + 1 : ty, rest: l.ground + Math.floor(Math.random() * 3), key: "red" });
        if (tx + 3 < l.w - 1) {
          g.bits.push({ x: tx + 3, y: still ? l.ground + 2 : ty + 1, rest: l.ground + 1, key: "gold" });
        }
        skySound("paper", pan);
        return;
      }
      if (still) {
        g.skyLanterns = g.skyLanterns.length >= MAX_SKY_LANTERNS ? [] : launchSkyLantern(g.skyLanterns, l, tx, ty, g.time);
        g.petUntil = 0;
        g.cat = { ...g.cat, mode: "alert", dir: tx > g.cat.x + 8 ? 1 : -1 };
        skySound("firefly", pan);
        return;
      }
      const next = launchSkyLantern(g.skyLanterns, l, tx, ty, g.time);
      if (next.length === g.skyLanterns.length) return;
      g.skyLanterns = next;
      g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", pan);
    };
    const loftKite = () => {
      if (!g) return;
      g.kiteLofted = !g.kiteLofted;
      g.kiteBorn = still ? null : g.time;
      const kite = swallowKiteBox(g.l, g.kiteLofted);
      if (!still) {
        g.cat = { ...g.cat, mode: "alert", timer: 0.9, goal: "wander", target: g.cat.x, dir: kite.x > g.cat.x + 8 ? 1 : -1 };
      }
      skySound("paper", panAt(kite.x, g.l.w));
    };
    const patSpringOx = () => {
      if (!g) return;
      g.oxSprouted = true;
      g.oxNodUntil = still ? 0 : g.time + 0.45;
      const ox = springOxBox(g.l);
      if (!still) {
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, ox.x - 15));
        g.cat = { ...g.cat, mode: "walk", goal: "wander", target, timer: 1.5, dir: target >= g.cat.x ? 1 : -1 };
      }
      popSound(panAt(ox.x, g.l.w));
    };
    const sendEastBreeze = (x: number, y: number) => {
      if (!g) return;
      const next = launchEastBreeze(g.eastBreeze, g.l, x, y, g.time);
      if (next === g.eastBreeze && !still) return;
      g.eastBreeze = still ? (g.eastBreeze ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 0.9, goal: "wander", target: g.cat.x, dir: x > g.cat.x + 8 ? 1 : -1 };
      skySound("paper", panAt(x, g.l.w));
    };
    const twirlUmbrella = () => {
      if (!g) return;
      g.shootsSprouted = true;
      g.umbrellaTwirlBorn = still ? 0 : g.time;
      const umb = paperUmbrellaBox(g.l);
      if (!still) {
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, umb.x + umb.w - 4));
        g.cat = { ...g.cat, mode: "walk", goal: "wander", target, timer: 1.4, dir: target >= g.cat.x ? 1 : -1 };
      }
      dropSound(panAt(umb.x, g.l.w));
    };
    const callGeese = (x?: number, y?: number) => {
      if (!g) return;
      const tx = Math.round(x ?? g.l.w * 0.42);
      const ty = Math.round(y ?? 16);
      const next = launchWildGeese(g.wildGeese, g.l, tx, ty, g.time);
      if (next === g.wildGeese && !still) return;
      g.wildGeese = still ? (g.wildGeese ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", panAt(tx, g.l.w));
    };
    const pullRabbit = () => {
      if (!g) return;
      g.rabbitPulled = !g.rabbitPulled;
      const rab = rabbitLanternBox(g.l, g.rabbitPulled);
      if (!still) {
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, rab.x - 15));
        g.cat = { ...g.cat, mode: "walk", goal: "wander", target, timer: 1.5, dir: target >= g.cat.x ? 1 : -1 };
      }
      lampSound(panAt(rab.x, g.l.w));
    };
    const glideKoi = (x?: number, y?: number) => {
      if (!g || scene !== "lantern") return;
      const { l } = g;
      const tx = Math.round(x ?? l.w * 0.34);
      const ty = Math.round(y ?? 16);
      const pan = panAt(tx, l.w);
      if (!night) {
        const keys: Key[] = ["lanternAmber", "lanternCoral", "lanternJade"];
        keys.forEach((key, idx) => {
          const cx = Math.max(2, Math.min(l.w - 2, tx + (idx - 1) * 3));
          g!.bits.push({ x: cx, y: still ? l.ground + (idx % 2) : ty + idx, rest: l.ground + (idx % 3), key });
        });
        skySound("paper", pan);
        return;
      }
      const next = launchKoiLantern(g.koiLantern, l, tx, ty, g.time);
      if (next === g.koiLantern && !still) return;
      g.koiLantern = still ? (g.koiLantern ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", pan);
    };
    const chirpOriole = () => {
      if (!g) return;
      g.bugsAwake = true;
      const ori = orioleBox(g.l);
      if (!still) {
        g.orioleChirpUntil = g.time + 0.9;
        g.peachPetals = [
          ...g.peachPetals,
          { x: ori.x + 2, y: ori.y + 8, born: g.time },
          { x: ori.x + 7, y: ori.y + 7, born: g.time + 0.1 },
          { x: ori.x + 11, y: ori.y + 9, born: g.time + 0.2 },
        ].slice(-8);
        g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: ori.x > g.cat.x + 8 ? 1 : -1 };
      }
      popSound(panAt(ori.x, g.l.w));
    };
    const triggerSpringThunder = (x?: number) => {
      if (!g) return;
      g.bugsAwake = true;
      const cloud = thunderCloudBox(g.l);
      const tx = Math.round(x ?? cloud.x + 8);
      const next = launchSpringBolt(g.springBolt, g.time);
      if (next === g.springBolt && !still) return;
      g.springBolt = still ? (g.springBolt ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1.1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      burstSound(panAt(tx, g.l.w));
    };
    const warmQuietLantern = () => {
      if (!g) return;
      g.lanternWarm = !g.lanternWarm;
      const lan = quietLanternBox(g.l);
      const sw = treeSwingBox(g.l);
      if (!still && g.lanternWarm) {
        if (sw) {
          g.swingBorn = g.time;
          g.paulowniaPetals = [
            ...g.paulowniaPetals,
            { x: sw.x + 3, y: sw.y + 4, born: g.time },
            { x: sw.x + 7, y: sw.y + 3, born: g.time + 0.12 },
            { x: sw.x + 10, y: sw.y + 5, born: g.time + 0.24 },
          ].slice(-8);
        }
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, lan.x - 15));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
      lampSound(panAt(lan.x, g.l.w));
    };
    const swaySwing = () => {
      if (!g) return;
      g.lanternWarm = !g.lanternWarm;
      const sw = treeSwingBox(g.l);
      if (!still && sw) {
        g.swingBorn = g.time;
        g.paulowniaPetals = [
          ...g.paulowniaPetals,
          { x: sw.x + 3, y: sw.y + 4, born: g.time },
          { x: sw.x + 7, y: sw.y + 3, born: g.time + 0.12 },
          { x: sw.x + 10, y: sw.y + 5, born: g.time + 0.24 },
        ].slice(-8);
        g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: sw.x > g.cat.x + 8 ? 1 : -1 };
      }
      skySound("paper", panAt(sw ? sw.x : g.l.w * 0.25, g.l.w));
    };
    const callSwallows = (x?: number, y?: number) => {
      if (!g) return;
      const tx = Math.round(x ?? g.l.w * 0.68);
      const ty = Math.round(y ?? 14);
      const next = launchSwallows(g.springSwallows, g.l, tx, ty, g.time);
      if (next === g.springSwallows && !still) return;
      g.springSwallows = still ? (g.springSwallows ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", panAt(tx, g.l.w));
    };
    const toggleChristmasTree = () => {
      if (!g) return;
      g.christmasLit = !g.christmasLit;
      const stock = stockingBox(g.l, g.christmasLit);
      if (!still && g.christmasLit) {
        const rawTarget = g.l.fence ? stock.x + stock.w + 2 : stock.x - 15;
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, rawTarget));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
      lampSound(panAt(stock.x, g.l.w));
    };
    const spotSleigh = (x?: number, y?: number) => {
      if (!g) return;
      const tx = Math.round(x ?? g.l.moon.x);
      const ty = Math.round(y ?? 12);
      const next = launchSleigh(g.sleigh, g.l, tx, ty, g.time);
      if (next === g.sleigh && !still) return;
      g.sleigh = still ? (g.sleigh ? null : next) : next;
      if (still) {
        g.petUntil = 0;
        g.cat = { ...g.cat, mode: "alert", dir: tx > g.cat.x + 8 ? 1 : -1 };
      } else {
        g.cat = { ...g.cat, mode: "alert", timer: 1.1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      }
      skySound("firefly", panAt(tx, g.l.w));
    };
    const pumpkin = () => {
      if (!g) return;
      g.pumpkinLit = !g.pumpkinLit;
      g.blinkUntil = still ? 0 : g.time + 0.6;
    };
    const ghost = (x: number, y: number) => {
      if (!g) return;
      const next = summonGhost(g.ghost, g.l, x, y, g.time);
      if (next === g.ghost && !still) return;
      g.ghost = still ? (g.ghost ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: x > g.cat.x + 8 ? 1 : -1 };
    };
    const fanBrazier = () => {
      if (!g) return;
      g.brazierFanned = !g.brazierFanned;
      lampSound(panAt(brazierBox(g.l).x, g.l.w));
      if (!still && g.brazierFanned) {
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, brazierBox(g.l).x - 16));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
    };
    const shakeBough = () => {
      if (!g) return;
      g.boughSwayUntil = still ? 0 : g.time + 0.35;
      const { nextDropped, spawned } = shakePersimmon(g.persimmonsDropped);
      g.persimmonsDropped = nextDropped;
      const box = persimmonBoughBox(g.l);
      if (spawned) {
        const dropX = box.x + Math.min(box.w - 4, 2 + (nextDropped - 1) * 4);
        g.fallingPersimmons = [
          ...g.fallingPersimmons,
          { x: dropX, fromY: box.y + 4, toY: g.l.ground - 4, born: still ? -10 : g.time },
        ];
        if (!still) g.cat = { ...g.cat, mode: "alert", timer: 0.9, goal: "wander", target: g.cat.x, dir: dropX > g.cat.x + 8 ? 1 : -1 };
      }
      dropSound(panAt(box.x, g.l.w));
    };
    const buildSnowCat = () => {
      if (!g) return;
      g.snowCatStage = nextSnowCatStage(g.snowCatStage);
      const sb = snowCatBox(g.l);
      if (!still) {
        g.snowPuffUntil = g.time + 0.28;
        if (g.snowCatStage === 3) {
          const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, sb.x - 15));
          g.cat = { ...g.cat, mode: "walk", goal: "wander", target, timer: 1.8, dir: target >= g.cat.x ? 1 : -1 };
        }
      }
      popSound(panAt(sb.x, g.l.w));
    };
    const chimeIcicles = () => {
      if (!g) return;
      g.icicleGlintAt = still ? (g.icicleGlintAt === null ? 0 : null) : g.time;
      lampSound(panAt(g.l.house.x + g.l.house.w / 2, g.l.w));
    };
    const triggerFlurry = (x: number) => {
      if (!g) return;
      g.snowFlurryUntil = g.time + FLURRY_FOR;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: x > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", panAt(x, g.l.w));
    };
    const stokeHearth = () => {
      if (!g) return;
      g.hearthStoked = !g.hearthStoked;
      lampSound(panAt(g.l.house.x + g.l.house.w / 2, g.l.w));
      if (!still && g.hearthStoked) {
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, tangyuanBowlBox(g.l).x - 16));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
    };
    const bloomWintersweet = () => {
      if (!g) return;
      g.wintersweetBlooms = openWintersweet(g.wintersweetBlooms);
      const ws = wintersweetBox(g.l);
      if (!still) {
        g.petals = [...g.petals, { x: ws.x + 4 + (g.wintersweetBlooms % 6), y: ws.y + 4, born: g.time }].slice(-8);
      }
      dropSound(panAt(ws.x, g.l.w));
    };
    const sendMeteor = (x: number, y: number) => {
      if (!g) return;
      const next = launchMeteor(g.meteor, g.l, x, y, g.time);
      if (next === g.meteor && !still) return;
      g.meteor = still ? (g.meteor ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: x > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", panAt(x, g.l.w));
    };
    const turnCalendar = () => {
      if (!g) return;
      g.calendarTurned = !g.calendarTurned;
      const cal = calendarBox(g.l);
      if (!still && g.calendarTurned) {
        g.tearBorn = g.time;
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, cal.x - 16));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      } else if (!g.calendarTurned) {
        g.tearBorn = null;
      }
      lampSound(panAt(cal.x, g.l.w));
    };
    const lightSparkler = (x?: number, y?: number) => {
      if (!g) return;
      const tx = Math.round(x ?? g.l.w * 0.56);
      const ty = Math.round(y ?? Math.max(10, g.l.ground - 52));
      if (still) {
        g.sparklers = g.sparklers.length > 0 ? [] : [{ x: tx, y: ty, born: g.time - 0.25 }];
        g.petUntil = 0;
        g.cat = { ...g.cat, mode: "alert", dir: tx > g.cat.x + 8 ? 1 : -1 };
      } else {
        const next = launchSparkler(g.sparklers, g.l, tx, ty, g.time);
        if (next.length === g.sparklers.length) return;
        g.sparklers = next;
        g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: tx > g.cat.x + 8 ? 1 : -1 };
      }
      skySound("firefly", panAt(tx, g.l.w));
    };
    const glideIce = () => {
      if (!g) return;
      const ice = iceMirrorBox(g.l);
      g.iceStreakBorn = still ? (g.iceStreakBorn === null ? 0 : null) : g.time;
      if (!still) {
        g.iceGlideUntil = g.time + ICE_GLIDE_FOR;
        g.petUntil = g.time + ICE_GLIDE_FOR;
        if (night) g.breathUntil = g.time + 0.6;
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, ice.x + ice.w - 10));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
      yarnSound(panAt(ice.x + ice.w / 2, g.l.w));
    };
    const buildNest = () => {
      if (!g) return;
      g.nestStage = nextNestStage(g.nestStage);
      const nest = magpieNestBox(g.l);
      if (!still) {
        g.feathers = [...g.feathers, { x: nest.x + 6, y: nest.y + 8, born: g.time }].slice(-6);
      }
      popSound(panAt(nest.x, g.l.w));
    };
    const glintDiamond = (x: number, y: number) => {
      if (!g) return;
      const next = launchDiamondStar(g.diamondStar, g.l, x, y, g.time);
      if (next === g.diamondStar && !still) return;
      g.diamondStar = still ? (g.diamondStar ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: x > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", panAt(x, g.l.w));
    };
    const sweepFrost = () => {
      if (!g) return;
      g.frostSwept = !g.frostSwept;
      const broom = broomBox(g.l);
      if (!still && g.frostSwept) {
        g.sweepBorn = g.time;
        const target = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, steamerBox(g.l).x - 16));
        g.cat = { ...g.cat, mode: "walk", goal: "cushion", target, dir: target >= g.cat.x ? 1 : -1 };
      }
      lampSound(panAt(broom.x, g.l.w));
    };
    const pluckSkewer = () => {
      if (!g) return;
      g.hawthorns = pluckHawthorn(g.hawthorns);
      const post = hawthornPostBox(g.l);
      if (!still) {
        g.pluckGlintUntil = g.time + 0.28;
        g.cat = { ...g.cat, mode: "alert", timer: 0.9, goal: "wander", target: g.cat.x, dir: post.x > g.cat.x + 8 ? 1 : -1 };
      }
      popSound(panAt(post.x, g.l.w));
    };
    const sendGust = (x: number, y: number) => {
      if (!g) return;
      const next = launchColdGust(g.coldGust, g.l, x, y, g.time);
      if (next === g.coldGust && !still) return;
      g.coldGust = still ? (g.coldGust ? null : next) : next;
      if (!still) g.cat = { ...g.cat, mode: "alert", timer: 1, goal: "wander", target: g.cat.x, dir: x > g.cat.x + 8 ? 1 : -1 };
      skySound("firefly", panAt(x, g.l.w));
    };

    build();
    const resize = new ResizeObserver(() => {
      build();
      render();
    });
    resize.observe(wrap);

    // Measured from the drawn box, so a preview scaled down in /admin still hits the right cell.
    const toGrid = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      if (g) g.targetSize = e.pointerType === "touch" ? 44 * canvas.width / box.width : 0;
      return { x: ((e.clientX - box.left) / box.width) * canvas.width, y: ((e.clientY - box.top) / box.height) * canvas.height };
    };
    const onMove = (e: PointerEvent) => {
      if (!g) return;
      g.pointer = toGrid(e);
      const hit = hits(g, night, getCatZone() === "garden");
      const interactive =
        hit.cat ||
        hit.pumpkin ||
        hit.bough ||
        hit.brazier ||
        hit.snowCat ||
        hit.eaves ||
        hit.wintersweet ||
        hit.tangyuanBowl ||
        hit.calendar ||
        hit.magpieNest ||
        hit.iceMirror ||
        hit.hawthornPost ||
        hit.broom ||
        hit.steamer ||
        hit.kite ||
        hit.springOx ||
        hit.springPlate ||
        hit.dumplingPlatter ||
        hit.kumquatPot ||
        hit.paperUmbrella ||
        hit.rainBasin ||
        hit.bambooShoots ||
        hit.rabbitLantern ||
        hit.riddleLantern ||
        hit.carouselLantern ||
        hit.lotusCandle ||
        hit.oriole ||
        hit.burrow ||
        hit.pearDish ||
        hit.thunderCloud ||
        hit.quietLantern ||
        hit.treeSwing ||
        hit.qingtuanDish ||
        hit.christmasProp ||
        hit.house ||
        hit.grass ||
        hit.crackers ||
        (hit.sky &&
          (scene === "halloween" ||
            scene === "major-snow" ||
            scene === "new-year" ||
            scene === "start-of-spring" ||
            scene === "spring" ||
            scene === "rain-water" ||
            scene === "lantern" ||
            scene === "awakening-of-insects" ||
            scene === "qingming" ||
            scene === "christmas" ||
            ((scene === "winter-solstice" || scene === "minor-cold" || scene === "major-cold" || scene === "new-years-eve") && night)));
      canvas.style.cursor = interactive ? "pointer" : "default";
      if (still) render();
    };
    const onLeave = () => {
      if (!g) return;
      g.pointer = null;
      if (still) render();
    };
    const onDown = (e: PointerEvent) => {
      if (!g || (e.target as HTMLElement).closest("button")) return;
      g.pointer = toGrid(e);
      const hit = hits(g, night, getCatZone() === "garden");
      const { l } = g;
      if (scene === "halloween") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.pumpkin) { pumpkin(); render(); return; }
        if (hit.sky && night) { ghost(g.pointer.x, g.pointer.y); render(); return; }
        if (hit.sky && !night) {
          g.fireflies = [...g.fireflies, { ...g.pointer, phase: g.time }].slice(-MAX_FIREFLIES);
          render();
          return;
        }
      }
      if (scene === "minor-snow") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.bough) { shakeBough(); render(); return; }
        if (hit.brazier || hit.house) { fanBrazier(); render(); return; }
        if (hit.rack) { render(); return; }
      }
      if (scene === "major-snow") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.snowCat) { buildSnowCat(); render(); return; }
        if (hit.eaves) { chimeIcicles(); render(); return; }
        if (hit.potatoPot) { render(); return; }
        if (hit.sky) { triggerFlurry(g.pointer.x); render(); return; }
      }
      if (scene === "winter-solstice") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.wintersweet) { bloomWintersweet(); render(); return; }
        if (hit.house || hit.tangyuanBowl) { stokeHearth(); render(); return; }
        if (hit.sky && night) { sendMeteor(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "new-year") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.calendar || hit.house) { turnCalendar(); render(); return; }
        if (hit.sky) { lightSparkler(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "minor-cold") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.magpieNest) { buildNest(); render(); return; }
        if (hit.iceMirror) { glideIce(); render(); return; }
        if (hit.narcissus) { render(); return; }
        if (hit.sky && night) { glintDiamond(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "major-cold") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.hawthornPost) { pluckSkewer(); render(); return; }
        if (hit.broom || hit.steamer || hit.house) { sweepFrost(); render(); return; }
        if (hit.sky && night) { sendGust(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "start-of-spring") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.kite) { loftKite(); render(); return; }
        if (hit.springOx) { patSpringOx(); render(); return; }
        if (hit.springPlate) { warmHouse(); render(); return; }
        if (hit.sky) { sendEastBreeze(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "new-years-eve") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.crackers) { lightCrackers(); render(); return; }
        if (hit.dumplingPlatter || hit.house) { warmPlatter(); render(); return; }
        if (hit.sky && night) { launchFirework(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "spring") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.kumquatPot) { rollKumquat(); render(); return; }
        if (hit.sky) { releaseSkyLantern(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "rain-water") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.paperUmbrella) { twirlUmbrella(); render(); return; }
        if (hit.rainBasin || hit.bambooShoots) {
          g.shootsSprouted = true;
          dropSound(panAt(g.pointer.x, l.w));
          render();
          return;
        }
        if (hit.sky) { callGeese(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "lantern") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.rabbitLantern || hit.riddleLantern || hit.carouselLantern) { pullRabbit(); render(); return; }
        if (hit.lotusCandle || hit.house) { warmHouse(); render(); return; }
        if (hit.sky) { glideKoi(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "awakening-of-insects") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.oriole) { chirpOriole(); render(); return; }
        if (hit.burrow) {
          g.bugsAwake = !g.bugsAwake;
          popSound(panAt(g.pointer.x, l.w));
          render();
          return;
        }
        if (hit.pearDish || hit.house) { warmHouse(); render(); return; }
        if (hit.thunderCloud || hit.sky) { triggerSpringThunder(g.pointer.x); render(); return; }
      }
      if (scene === "qingming") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.quietLantern) { warmQuietLantern(); render(); return; }
        if (hit.treeSwing) { swaySwing(); render(); return; }
        if (hit.qingtuanDish || hit.house) { warmHouse(); render(); return; }
        if (hit.sky) { callSwallows(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (scene === "christmas") {
        if (hit.cat) { pet(); g.overCat = true; render(); return; }
        if (hit.christmasProp || hit.house) { toggleChristmasTree(); render(); return; }
        if (hit.sky) { spotSleigh(g.pointer.x, g.pointer.y); render(); return; }
      }
      if (hit.cat) { pet(); g.overCat = true; render(); return; }
      if (still) return;
      if (hit.grass) {
        rollYarn(g.pointer.x - 3);
      } else if (hit.sky) {
        const { x, y } = g.pointer;
        const cue = skyCue(scene, night);
        const pan = panAt(x, l.w);
        if (cue === "firework") {
          launchFirework(x, y);
        } else if (cue === "paper") {
          launchFirework(x, y);
        } else if (cue === "drop") {
          g.bits.push({ x: Math.round(x), y: Math.round(y), rest: l.ground - 2, key: "drop" });
        } else if (cue === "firefly") {
          g.fireflies = [...g.fireflies, { x, y, phase: g.time }].slice(-MAX_FIREFLIES);
          skySound(cue, pan);
        }
      }
    };
    const onAction = (e: Event) => {
      if (!g) return;
      const action = (e.currentTarget as HTMLElement).dataset.gardenAction;
      if (action === "pet" && getCatZone() === "garden") pet();
      if (action === "house") warmHouse();
      if (action === "yarn") rollYarn();
      if (action === "crackers") lightCrackers();
      if (action === "firework") launchFirework();
      if (action === "pumpkin") pumpkin();
      if (action === "ghost") {
        if (night) ghost(Math.round(g.l.w * 0.58), 28);
        else g.fireflies = [...g.fireflies, { x: Math.round(g.l.w * 0.58), y: 28, phase: g.time }].slice(-MAX_FIREFLIES);
      }
      if (action === "brazier") fanBrazier();
      if (action === "persimmon") shakeBough();
      if (action === "snow-cat") buildSnowCat();
      if (action === "icicles") chimeIcicles();
      if (action === "hearth") stokeHearth();
      if (action === "wintersweet") bloomWintersweet();
      if (action === "calendar") turnCalendar();
      if (action === "sparkler") lightSparkler();
      if (action === "ice-glide") glideIce();
      if (action === "magpie-nest") buildNest();
      if (action === "sweep") sweepFrost();
      if (action === "hawthorn") pluckSkewer();
      if (action === "kite") loftKite();
      if (action === "spring-ox") patSpringOx();
      if (action === "platter") warmPlatter();
      if (action === "kumquat") rollKumquat();
      if (action === "sky-lantern") releaseSkyLantern();
      if (action === "umbrella") twirlUmbrella();
      if (action === "geese") callGeese();
      if (action === "rabbit") pullRabbit();
      if (action === "koi") glideKoi();
      if (action === "oriole") chirpOriole();
      if (action === "spring-thunder") triggerSpringThunder();
      if (action === "quiet-lantern") warmQuietLantern();
      if (action === "swallows") callSwallows();
      if (action === "christmas-tree") toggleChristmasTree();
      if (action === "sleigh") spotSleigh();
      render();
    };
    const controls = wrap.querySelectorAll<HTMLButtonElement>("[data-garden-action]");
    controls.forEach((button) => button.addEventListener("click", onAction));
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("pointerdown", onDown);
    const unregPos = registerCatPosition("garden", () => {
      if (!g) return null;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      const sx = r.width / (g.l.w * CELL);
      const sy = r.height / (g.l.h * CELL);
      return {
        pageX: r.left + window.scrollX + (g.cat.x + 8) * CELL * sx,
        pageY: r.top + window.scrollY + g.l.ground * CELL * sy,
        dir: g.cat.dir,
      };
    });
    const unsubZone = subscribeCatZone((zone, handoff) => {
      if (zone === "garden" && g && handoff) {
        const r = canvas.getBoundingClientRect();
        if (r.width > 0) {
          const sx = (g.l.w * CELL) / r.width;
          const cellX = ((handoff.pageX - (r.left + window.scrollX)) * sx) / CELL - 8;
          const x = Math.max(g.l.spots.minX, Math.min(g.l.spots.maxX, cellX));
          g.cat = { ...g.cat, x, dir: handoff.dir, mode: "sit", timer: 1.4 };
        }
      }
      render();
    });
    const cleanup = () => {
      unregPos();
      unsubZone();
      resize.disconnect();
      controls.forEach((button) => button.removeEventListener("click", onAction));
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointerdown", onDown);
    };

    if (still) {
      render();
      canvas.dataset.state = "still";
      return cleanup;
    }

    // Only spend frames while the banner is on screen. Cap the pixel scene at ~30fps so 120Hz displays
    // do not repaint 222x74 cells four times as often as the pixel steps move.
    const FRAME_MS = 1000 / 32;
    let frame = 0;
    let prev = 0;
    const loop = (now: number) => {
      if (!prev || now - prev >= FRAME_MS) {
        tick(prev ? Math.min(now - prev, 100) / 1000 : 0);
        prev = now;
        render();
      }
      frame = requestAnimationFrame(loop);
    };
    let visible = false;
    const resume = () => {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        prev = 0;
      }
    };
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    document.addEventListener("visibilitychange", resume);
    seen.observe(canvas);
    canvas.dataset.state = "running";
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      document.removeEventListener("visibilitychange", resume);
      cleanup();
    };
  }, [theme, still, scene, windy]);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-hidden
        data-scene="garden"
        data-weather={scene}
        className="absolute top-0 left-0 [image-rendering:pixelated]"
      />
      {scene === "halloween" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["pumpkin", "Toggle pumpkin lights"], ["ghost", "Summon a ghost"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "pumpkin" ? nightOf(theme) : undefined}>{action === "ghost" && theme === "light" ? "Add a firefly" : label}</button>
          ))}
        </div>
      )}
      {scene === "minor-snow" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["brazier", "Fan the brazier"], ["persimmon", "Shake persimmon bough"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "brazier" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "major-snow" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["snow-cat", "Build snow-cat"], ["icicles", "Chime eave icicles"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              >{label}</button>
          ))}
        </div>
      )}
      {scene === "winter-solstice" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["hearth", "Stoke the hearth"], ["wintersweet", "Bloom wintersweet"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "hearth" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "new-year" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["calendar", "Turn calendar page"], ["sparkler", "Light a sparkler"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "calendar" ? !nightOf(theme) || still : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "minor-cold" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["ice-glide", "Glide on ice"], ["magpie-nest", "Build magpie nest"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              >{label}</button>
          ))}
        </div>
      )}
      {scene === "major-cold" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["sweep", "Sweep winter frost"], ["hawthorn", "Pluck candied hawthorn"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "sweep" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "start-of-spring" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["kite", "Loft swallow kite"], ["spring-ox", "Pat clay spring ox"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "kite" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "new-years-eve" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {(theme === "light"
            ? ([ ["pet", "Pet Meiqiu"], ["crackers", "Light firecrackers"], ["platter", "Warm reunion dumplings"] ] as const)
            : ([ ["pet", "Pet Meiqiu"], ["crackers", "Light firecrackers"], ["firework", "Launch Eve firework"] ] as const)
          ).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "platter" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "spring" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Greet Meiqiu"], ["kumquat", "Roll lucky kumquat"], ["sky-lantern", "Release sky lantern"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              >{action === "sky-lantern" && theme === "light" ? "Drop blossom confetti" : label}</button>
          ))}
        </div>
      )}
      {scene === "rain-water" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["umbrella", "Twirl oiled-paper umbrella"], ["geese", "Call returning geese"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              >{label}</button>
          ))}
        </div>
      )}
      {scene === "lantern" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["rabbit", "Pull rabbit lantern"], ["koi", "Glide koi lantern"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "rabbit" ? false : undefined}>{action === "koi" && theme === "light" ? "Drop paper confetti" : label}</button>
          ))}
        </div>
      )}
      {scene === "awakening-of-insects" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["oriole", "Chirp golden oriole"], ["spring-thunder", "Trigger spring thunder"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              >{label}</button>
          ))}
        </div>
      )}
      {scene === "qingming" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["quiet-lantern", "Warm paper lantern"], ["swallows", "Call spring swallows"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "quiet-lantern" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene === "christmas" && (
        <div className="absolute top-2 left-2 flex gap-2">
          {([ ["pet", "Pet Meiqiu"], ["christmas-tree", "Light Christmas tree"], ["sleigh", "Spot the sleigh"] ] as const).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "christmas-tree" ? still : undefined}>{label}</button>
          ))}
        </div>
      )}
      {scene !== "halloween" && !isCustomTokenScene(scene) && (
        <div className="absolute top-2 left-2 flex gap-2">
          {(scene === "storm"
            ? ([ ["house", "Warm the house"], ["yarn", "Roll yarn"] ] as const)
            : ([ ["pet", "Pet Meiqiu"], ["house", "Warm the house"], ["yarn", "Roll yarn"] ] as const)
          ).map(([action, label]) => (
            <button key={action} type="button" data-garden-action={action}
              className="sr-only focus:not-sr-only focus:relative focus:min-h-11 focus:bg-bg focus:px-3 focus:text-xs focus:text-body focus:outline-2 focus:outline-accent"
              aria-pressed={action === "house" ? false : undefined}>{label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
