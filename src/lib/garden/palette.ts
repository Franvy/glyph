// Colours of the garden banner, by role. Canvas can't read CSS variables cheaply on every
// frame, so the site tokens (src/styles/global.css) are mirrored here. The grass is the
// contribution scale; 煤球 keeps the colours of its sprite sheet in both themes. The weather and
// 春节 colours come from the Paper boards "Banner · 煤球的花园 天气 spec" and "… 春节 spec".

export type Key =
  | "bg" | "star" | "star2" | "star3" | "moon" | "moon2" | "moonDark"
  | "hill" | "soil" | "soil2" | "soilTop" | "pebble"
  | "g1" | "g2" | "g3" | "g4"
  | "wood" | "wood2" | "wood3"
  | "roof" | "roof2" | "ridge" | "wall" | "wallEdge" | "door" | "lamp" | "lamp2" | "lampOff"
  | "ink" | "petalC" | "pink" | "cushion" | "halo"
  | "cat" | "eye" | "zz" | "heart"
  | "cloud" | "cloudLit" | "cloudBelly" | "deck" | "deckLit" | "deckBelly" | "flash"
  | "drop" | "dropFar" | "puddle" | "puddleLit" | "bolt" | "boltEdge"
  | "umbrellaGold" | "umbrellaLight" | "umbrellaShade" | "umbrellaHandle"
  | "flake" | "flakeArm" | "snow" | "snowShade" | "fog" | "fogThin"
  | "red" | "redLit" | "redDark" | "gold" | "brass" | "spark" | "smoke"
  | "pumpkin" | "pumpkinShade" | "candle" | "cutout" | "costume" | "ghost" | "web"
  | "persimmon" | "persimmonHi" | "persimmonDeep" | "clay" | "clayLit" | "clayDark" | "clayFoot"
  | "bamboo" | "bambooDark" | "amber" | "cream"
  | "ice" | "rime" | "berry" | "berryHi" | "potato" | "potatoSkin" | "glint"
  | "blush" | "wool" | "plumHeart" | "plumBud" | "brick" | "brickLit"
  | "sunPatch" | "sunGold" | "sunEdge"
  | "champagne" | "filament" | "champagneShade" | "mint" | "dawnCoral" | "dawnBand" | "dawnBandEdge"
  | "cord" | "easel" | "pageFold" | "pageInk"
  | "glacial" | "glacialEdge" | "celadon" | "celadonHi" | "celadonDark"
  | "cape" | "capeDark" | "chestnut" | "chestnutDark" | "chestnutGold" | "magpie" | "twigDark"
  | "frostCrust" | "hawthorn" | "hawthornDark" | "steamerGold" | "straw" | "strawDark" | "pole" | "cakeEdge"
  | "willowStem" | "willowBud" | "willowHi" | "kiteCoral" | "kiteRib" | "radish" | "rollGold" | "rollShade" | "oxClay" | "oxShade" | "thawDrop"
  | "dumplingShade"
  | "lionRed" | "lionFur" | "lionFurEdge" | "kumquat" | "kumquatShade" | "kumquatLeaf" | "kumquatLeafDark" | "kumquatLeafHi"
  | "mistCloud" | "mistCloudHi" | "mistThread" | "mistDrop" | "dewdrop"
  | "paperUmbrella" | "paperUmbrellaHi" | "paperUmbrellaDark"
  | "lotusCape" | "lotusCapeHi" | "lotusCapeDark"
  | "shootTip" | "shootSheath" | "shootDark" | "apricotPetal" | "apricotHi" | "geeseWing" | "geeseTip"
  | "lanternAmber" | "lanternCore" | "lanternRib" | "lanternCoral" | "lanternBlush"
  | "lanternJade" | "lanternJadeDark" | "osmanthus" | "rabbitPaper" | "rabbitEdge"
  | "peachPetal" | "peachHi" | "orioleGold" | "orioleHi" | "orioleBeak" | "orioleBlack"
  | "thunderCloud" | "thunderCloudHi" | "thunderRim" | "thunderRimLit" | "thunderCore"
  | "springShoot" | "springShootDark" | "burrowEarth" | "burrowHi" | "burrowHole"
  | "ladybug" | "ladybugHi" | "pearSkin" | "pearHi" | "pearShade"
  | "mugwort" | "mugwortHi" | "mugwortGlaze" | "mugwortDark" | "paulownia" | "paulowniaHi"
  | "quietCandle" | "quietCandleLit" | "quietFrame" | "quietFrameDark" | "quietPaper"
  | "cedar" | "cedarDark" | "swallowWing" | "swallowHi" | "swallowThroat" | "qmMist"
  | "pine" | "pineHi" | "pineDark" | "holly" | "hollyHi"
  | "starGold" | "reins" | "gingerbread" | "gingerbreadHi" | "frostRim";

export type Palette = Record<Key, string>;

const UMBRELLA = {
  umbrellaGold: "#E7BE68",
  umbrellaLight: "#F6DA99",
  umbrellaShade: "#D2A657",
  umbrellaHandle: "#B28D6E",
};

export const PALETTES: Record<"dark" | "light", Palette> = {
  dark: {
    ...UMBRELLA,
    bg: "#111111", star: "#2a2927", star2: "#6e6b65", star3: "#c2beb5", moon: "#edeae3", moon2: "#c2beb5", moonDark: "#1f1f1e",
    hill: "#141a24", soil: "#161615", soil2: "#1c1c1b", soilTop: "#2a2927", pebble: "#2a2927",
    g1: "#1c2b44", g2: "#24467a", g3: "#3466b0", g4: "#4a8fef",
    wood: "#2a2927", wood2: "#3a3936", wood3: "#6e6b65",
    roof: "#24548f", roof2: "#1b3557", ridge: "#4a8fef", wall: "#1f1f1e", wallEdge: "#3a3936",
    door: "#0a0a0a", lamp: "#8db4f0", lamp2: "#4a8fef", lampOff: "#1b3557",
    ink: "#edeae3", petalC: "#c2beb5", pink: "#f4a0ae", cushion: "#c9808c", halo: "#1b3557",
    cat: "#3c3b42", eye: "#f4f2ee", zz: "#6e6b65", heart: "#f4a0ae",
    cloud: "#2a2927", cloudLit: "#3a3936", cloudBelly: "#1f1f1e", deck: "#2f2e2c", deckLit: "#3f3e3b", deckBelly: "#242423",
    flash: "#171a21", drop: "#3466b0", dropFar: "#24467a", puddle: "#1c2b44", puddleLit: "#3466b0", bolt: "#edeae3",
    boltEdge: "#4a8fef", flake: "#c2beb5", flakeArm: "#6e6b65", snow: "#edeae3", snowShade: "#8f8b83", fog: "#262524",
    fogThin: "#1d1d1c", red: "#c8372a", redLit: "#f0603f", redDark: "#7a1f1a", gold: "#f0b941", brass: "#a8741e",
    spark: "#fff1c9", smoke: "#2b1613",
    pumpkin: "#e99a45", pumpkinShade: "#92552e", candle: "#f6ca78", cutout: "#4c3629", costume: "#48434e", ghost: "#edeae3", web: "#edeae3",
    persimmon: "#e86f3a", persimmonHi: "#f49b56", persimmonDeep: "#b84c22",
    clay: "#8c4a32", clayLit: "#a85d42", clayDark: "#733b28", clayFoot: "#5c3022",
    bamboo: "#c2a378", bambooDark: "#9e7e56", amber: "#f2c478", cream: "#fff3d6",
    ice: "#9bc0f5", rime: "#c9d9f3", berry: "#d94f4f", berryHi: "#f27979",
    potato: "#f2a94e", potatoSkin: "#7a4b47", glint: "#ffffff",
    blush: "#e89aa8", wool: "#c96a76", plumHeart: "#d97b88", plumBud: "#a88444",
    brick: "#5c4438", brickLit: "#7d5b4b",
    sunPatch: "#1c1c1b", sunGold: "#f2c478", sunEdge: "#e3a32a",
    champagne: "#f6d98a", filament: "#fff6d6", champagneShade: "#b89346", mint: "#7fd1b9",
    dawnCoral: "#f0947b", dawnBand: "#2a1f1d", dawnBandEdge: "#3d2824",
    cord: "#57544e", easel: "#7a6856", pageFold: "#c9c4ba", pageInk: "#1a1a19",
    glacial: "#b6e2f5", glacialEdge: "#4a8fef", celadon: "#6bb09b", celadonHi: "#9ad4c2", celadonDark: "#467d6d",
    cape: "#48758a", capeDark: "#3b6073", chestnut: "#7a3e2e", chestnutDark: "#54281d",
    chestnutGold: "#e6b555", magpie: "#2b2b30", twigDark: "#4a4844",
    frostCrust: "#c7dcf7", hawthorn: "#d14949", hawthornDark: "#8f2c2c", steamerGold: "#e6b86a",
    straw: "#c29b56", strawDark: "#9e7e56", pole: "#7a5842", cakeEdge: "#edeae3",
    willowStem: "#4e9448", willowBud: "#7bc96f", willowHi: "#a8e699",
    kiteCoral: "#e87a64", kiteRib: "#edeae3", radish: "#e85d56",
    rollGold: "#ebb85e", rollShade: "#c48e35", oxClay: "#c97a4b", oxShade: "#9c5732", thawDrop: "#88c8f2",
    dumplingShade: "#c2beb5",
    lionRed: "#d93829", lionFur: "#edeae3", lionFurEdge: "#c2beb5",
    kumquat: "#f59e2d", kumquatShade: "#c97318", kumquatLeaf: "#3e9469", kumquatLeafDark: "#286e4b", kumquatLeafHi: "#5ab887",
    mistCloud: "#252b34", mistCloudHi: "#36404f", mistThread: "#5588c4", mistDrop: "#8cc2f2", dewdrop: "#d6eeff",
    paperUmbrella: "#6bc2a8", paperUmbrellaHi: "#99dec8", paperUmbrellaDark: "#478c77",
    lotusCape: "#5eb38a", lotusCapeHi: "#88d6ad", lotusCapeDark: "#3d8262",
    shootTip: "#78c97e", shootSheath: "#b8935a", shootDark: "#8c6b3e",
    apricotPetal: "#f4a0ae", apricotHi: "#ffd6de", geeseWing: "#edeae3", geeseTip: "#8cc2f2",
    lanternAmber: "#f5b841", lanternCore: "#fff4d2", lanternRib: "#b87826", lanternCoral: "#f07285", lanternBlush: "#ffd6df",
    lanternJade: "#5ab89c", lanternJadeDark: "#387d67", osmanthus: "#f7d774", rabbitPaper: "#edeae3", rabbitEdge: "#c2beb5",
    peachPetal: "#f47c98", peachHi: "#ffc2d1", orioleGold: "#f5ca46", orioleHi: "#ffe680", orioleBeak: "#f07254", orioleBlack: "#1f1f1e",
    thunderCloud: "#3a3554", thunderCloudHi: "#5d5385", thunderRim: "#9f8df0", thunderRimLit: "#d8c8ff", thunderCore: "#fff5c0",
    springShoot: "#62c472", springShootDark: "#3b8548", burrowEarth: "#4a3f34", burrowHi: "#6b5b4a", burrowHole: "#1a1817",
    ladybug: "#e8564a", ladybugHi: "#ff9e94", pearSkin: "#dce88a", pearHi: "#f7fad2", pearShade: "#9eba52",
    mugwort: "#45a872", mugwortHi: "#7ce0a3", mugwortGlaze: "#d8f5e3", mugwortDark: "#2c754d", paulownia: "#d8cef0", paulowniaHi: "#efe9fc",
    quietCandle: "#fff0c2", quietCandleLit: "#fff8db", quietFrame: "#7ba895", quietFrameDark: "#5d8775", quietPaper: "#e4ebe5",
    cedar: "#c29b6b", cedarDark: "#8f6d45", swallowWing: "#4e658c", swallowHi: "#8db4f0", swallowThroat: "#e87a64", qmMist: "#2d3b52",
    pine: "#2f8a63", pineHi: "#58b88a", pineDark: "#1e5c42", holly: "#d94848", hollyHi: "#f27474",
    starGold: "#f5c85c", reins: "#a87c28", gingerbread: "#b8733e", gingerbreadHi: "#d9955b", frostRim: "#c9d9f3",
  },
  light: {
    ...UMBRELLA,
    bg: "#fbfaf8", star: "#fbfaf8", star2: "#fbfaf8", star3: "#fbfaf8", moon: "#a9c6f4", moon2: "#d6e4fa", moonDark: "#fbfaf8",
    hill: "#e3ecfa", soil: "#f2f1ee", soil2: "#ecebe7", soilTop: "#d4d1ca", pebble: "#d4d1ca",
    g1: "#a9c6f4", g2: "#6a9ee9", g3: "#3d82e6", g4: "#1f6fe0",
    wood: "#d4d1ca", wood2: "#b9b5ad", wood3: "#8f8b83",
    roof: "#1f6fe0", roof2: "#6a9ee9", ridge: "#1a4fa0", wall: "#ffffff", wallEdge: "#b9b5ad",
    door: "#3a3936", lamp: "#d6e4fa", lamp2: "#8db4f0", lampOff: "#ecebe7",
    ink: "#1a1a19", petalC: "#8f8b83", pink: "#f4a0ae", cushion: "#e8a3ad", halo: "#fbfaf8",
    cat: "#3c3b42", eye: "#f4f2ee", zz: "#8f8b83", heart: "#e86a82",
    cloud: "#e2e0db", cloudLit: "#b9b5ad", cloudBelly: "#d4d1ca", deck: "#b9b5ad", deckLit: "#cfccc5", deckBelly: "#a8a49c",
    flash: "#eef3fc", drop: "#6a9ee9", dropFar: "#a9c6f4", puddle: "#a9c6f4", puddleLit: "#d6e4fa", bolt: "#1f6fe0",
    boltEdge: "#a9c6f4", flake: "#8db4f0", flakeArm: "#c9d9f3", snow: "#ffffff", snowShade: "#c9d9f3", fog: "#e9e7e2",
    fogThin: "#f1f0ec", red: "#e0412f", redLit: "#e0412f", redDark: "#a82a20", gold: "#e3a32a", brass: "#b97a14",
    spark: "#fff1c9", smoke: "#d4d1ca",
    pumpkin: "#e99a45", pumpkinShade: "#92552e", candle: "#f6ca78", cutout: "#4c3629", costume: "#48434e", ghost: "#edeae3", web: "#8f8b83",
    persimmon: "#d95826", persimmonHi: "#f49b56", persimmonDeep: "#a63f1a",
    clay: "#8c4a32", clayLit: "#a85d42", clayDark: "#733b28", clayFoot: "#5c3022",
    bamboo: "#c2a378", bambooDark: "#9e7e56", amber: "#e3a32a", cream: "#fff3d6",
    ice: "#b8d2f7", rime: "#9bc0f5", berry: "#c83e3e", berryHi: "#f27979",
    potato: "#f2a94e", potatoSkin: "#7a4b47", glint: "#ffffff",
    blush: "#e89aa8", wool: "#c96a76", plumHeart: "#d97b88", plumBud: "#a88444",
    brick: "#5c4438", brickLit: "#7d5b4b",
    sunPatch: "#f5ead4", sunGold: "#f6d48a", sunEdge: "#e8b85a",
    champagne: "#e6b245", filament: "#fff3d6", champagneShade: "#b89346", mint: "#4ba88d",
    dawnCoral: "#e0785e", dawnBand: "#fce5d4", dawnBandEdge: "#f5c4b4",
    cord: "#b9b5ad", easel: "#b9b5ad", pageFold: "#d4d1ca", pageInk: "#1a1a19",
    glacial: "#d6e8ff", glacialEdge: "#88bfe6", celadon: "#559985", celadonHi: "#8cc4b2", celadonDark: "#3d7263",
    cape: "#48758a", capeDark: "#3b6073", chestnut: "#7a3e2e", chestnutDark: "#54281d",
    chestnutGold: "#e3a32a", magpie: "#2b2b30", twigDark: "#6e6b65",
    frostCrust: "#c7dcf7", hawthorn: "#c83e3e", hawthornDark: "#8f2c2c", steamerGold: "#d9a858",
    straw: "#b58d49", strawDark: "#8c6d3f", pole: "#7a5842", cakeEdge: "#eceae4",
    willowStem: "#3d7f38", willowBud: "#549e4b", willowHi: "#7bc96f",
    kiteCoral: "#e06952", kiteRib: "#8f8b83", radish: "#d94e47",
    rollGold: "#e3a32a", rollShade: "#b57e28", oxClay: "#c97a4b", oxShade: "#9c5732", thawDrop: "#6a9ee9",
    dumplingShade: "#8f8b83",
    lionRed: "#e0412f", lionFur: "#ffffff", lionFurEdge: "#b9b5ad",
    kumquat: "#f59e2d", kumquatShade: "#c97318", kumquatLeaf: "#3e9469", kumquatLeafDark: "#286e4b", kumquatLeafHi: "#5ab887",
    mistCloud: "#dde6f5", mistCloudHi: "#c9d8f0", mistThread: "#6a9ee9", mistDrop: "#6a9ee9", dewdrop: "#ffffff",
    paperUmbrella: "#52a88f", paperUmbrellaHi: "#85cfb9", paperUmbrellaDark: "#356e5d",
    lotusCape: "#4ba379", lotusCapeHi: "#6fc29b", lotusCapeDark: "#337355",
    shootTip: "#4e9e56", shootSheath: "#b8935a", shootDark: "#8c6b3e",
    apricotPetal: "#e87a90", apricotHi: "#ffd6de", geeseWing: "#3a3936", geeseTip: "#77736c",
    lanternAmber: "#e09b22", lanternCore: "#efe5cf", lanternRib: "#9e631d", lanternCoral: "#d4556b", lanternBlush: "#f5b8c6",
    lanternJade: "#3e967c", lanternJadeDark: "#2a6351", osmanthus: "#d9a426", rabbitPaper: "#f4efe2", rabbitEdge: "#d9ceb8",
    peachPetal: "#e85b7b", peachHi: "#f59db2", orioleGold: "#e0ad1f", orioleHi: "#f5ce4c", orioleBeak: "#d9583b", orioleBlack: "#1f1f1e",
    thunderCloud: "#c2bcd8", thunderCloudHi: "#dad5ea", thunderRim: "#6e5ad4", thunderRimLit: "#8d7ae0", thunderCore: "#e0ad1f",
    springShoot: "#3fa352", springShootDark: "#2a6b36", burrowEarth: "#8f7b66", burrowHi: "#ad967e", burrowHole: "#3a342e",
    ladybug: "#d13f34", ladybugHi: "#f2857a", pearSkin: "#b8cc52", pearHi: "#e6f0a8", pearShade: "#7f9c38",
    mugwort: "#35915f", mugwortHi: "#62c48a", mugwortGlaze: "#eafaf0", mugwortDark: "#225c3c", paulownia: "#9e8ec4", paulowniaHi: "#c2b5e0",
    quietCandle: "#e6d8ad", quietCandleLit: "#f5c84c", quietFrame: "#5a7d6e", quietFrameDark: "#415e52", quietPaper: "#e8ece8",
    cedar: "#a88052", cedarDark: "#735533", swallowWing: "#2b3b59", swallowHi: "#5472a6", swallowThroat: "#d15c45", qmMist: "#c9d8f0",
    pine: "#267352", pineHi: "#459e75", pineDark: "#194d37", holly: "#c83a3a", hollyHi: "#e66565",
    starGold: "#e0a82e", reins: "#8f651e", gingerbread: "#a66332", gingerbreadHi: "#c98249", frostRim: "#9bc0f5",
  },
};
