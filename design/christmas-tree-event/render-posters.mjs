import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import {
  CELL,
  CANDY_CANE_CHARM,
  PALETTES,
  POSES,
  SANTA_CAP,
  createLayout,
  keysToSvg,
  ornamentSprite,
  postboxSprite,
  renderGardenFrame,
  skyLanternSprite,
  sleighSprite,
  snowmanSprite,
  spriteToSvg,
  wishSlipSprite,
} from "./scene-engine.mjs";

const outDir = new URL("./", import.meta.url);

function cropKeysSvg(keys, w, cx, cy, cw, ch, palette, scale = CELL) {
  const sub = new Array(cw * ch).fill(null);
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const sx = cx + x;
      const sy = cy + y;
      if (sx >= 0 && sx < w && sy >= 0 && sy * w + sx < keys.length) {
        sub[y * cw + x] = keys[sy * w + sx];
      }
    }
  }
  return keysToSvg(sub, cw, ch, palette, cw * scale, ch * scale);
}

function combineSprites(layers) {
  const out = [];
  for (const { dots, ox = 0, oy = 0 } of layers) {
    for (const [x, y, k] of dots) out.push([x + ox, y + oy, k]);
  }
  return out;
}

const l = createLayout(220, 248);

const keysGather = renderGardenFrame(l, {
  night: true,
  still: true,
  time: 1.0,
  litOrnaments: [true, false, false, true, true, false, false, true, false, false, true, false],
  stockingLit: false,
  streetlampOn: true,
  giftsOpen: [false, false, false, false],
  wishLanterns: [
    { x: 28, y: 74, seed: 1.0, size: "lg" },
    { x: 132, y: 96, seed: 2.2, size: "sm" },
  ],
  yarn: { x: 129 },
  cat: { x: 138, dir: -1, pose: "idle", petUntil: 0 },
});

const keysBloom = renderGardenFrame(l, {
  night: true,
  still: false,
  time: 2.25,
  litOrnaments: new Array(12).fill(true),
  stockingLit: true,
  streetlampOn: true,
  snowmanHat: 1,
  robinHopUntil: 9,
  constellationGlow: 0.9,
  giftsOpen: [true, true, true, true],
  auroraBoost: 0.3,
  yarn: { x: 128 },
  cat: { x: 136, dir: -1, pose: "happy", petUntil: 3.05 },
  sleigh: { x: 126, y: 21 },
  skyDrops: [{ x: 152, y: 58, seed: 1.2, color: "holly" }],
  meteors: [{ x: 102, y: 26, vx: 82, vy: 24, len: 13 }],
  smokeHearts: [{ x: l.chimney.x + 2, y: l.chimney.y - 8, pink: true }],
  wishLanterns: [
    { x: 26, y: 54, seed: 1.0, size: "lg" },
    { x: 118, y: 68, seed: 2.2, size: "md" },
    { x: 164, y: 108, seed: 3.4, size: "sm" },
    { x: 40, y: 106, seed: 4.6, size: "sm" },
  ],
  fireworks: [{ x: 68, y: 34, age: 0.45 }],
});

const keysDayNap = renderGardenFrame(l, {
  night: false,
  still: true,
  time: 0,
  litOrnaments: new Array(12).fill(true),
  stockingLit: true,
  snowmanHat: 2,
  giftsOpen: [true, true, false, true],
  yarn: { x: 128 },
  cat: { x: 138, dir: 1, pose: "sleep", petUntil: 0 },
});

const svgSceneGather = keysToSvg(keysGather, l.w, l.h, PALETTES.dark, 660, 744);
const svgSceneBloom = keysToSvg(keysBloom, l.w, l.h, PALETTES.dark, 660, 744);
const svgSceneDayNap = keysToSvg(keysDayNap, l.w, l.h, PALETTES.light, 660, 744);

function buildPosterHtml({ dark = true, badge, sceneSvg, footerLeft, footerRight }) {
  const bg = dark ? "#111111" : "#FBFAF8";
  const border = dark ? "#353331" : "#D8D5CE";
  const dash = dark ? "#3A3936" : "#D4D1CA";
  const dim = dark ? "#8F8B83" : "#6E6B65";
  const accent = dark ? "#F5C85C" : "#267352";

  return `<div style="width:660px;height:880px;background-color:${bg};outline:1px solid ${border};box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;padding:24px 0;overflow:clip;flex-shrink:0;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin:0 32px;border-bottom:1px dashed ${dash};padding-bottom:14px;box-sizing:border-box;">
    <div style="font-family:'Paper Mono', 'Noto Sans SC', monospace;font-size:12px;line-height:18px;letter-spacing:0.06em;color:${dim};">FRANVY / 煤球的花园</div>
    <div style="font-family:'Paper Mono', monospace;font-size:12px;line-height:18px;letter-spacing:0.06em;color:${accent};">${badge}</div>
  </div>
  <div style="width:660px;height:744px;flex-shrink:0;position:relative;overflow:clip;">${sceneSvg}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin:0 32px;border-top:1px dashed ${dash};padding-top:14px;box-sizing:border-box;">
    <div style="font-family:'Noto Sans SC', sans-serif;font-size:13px;line-height:20px;color:${accent};">${footerLeft}</div>
    <div style="font-family:'Paper Mono', monospace;font-size:12px;line-height:18px;color:${dim};">${footerRight}</div>
  </div>
</div>`;
}

const posterGatherHtml = buildPosterHtml({
  dark: true,
  badge: "05 / 12",
  sceneSvg: svgSceneGather,
  footerLeft: "小小的花园，住着一只戴圣诞帽的煤球。",
  footerRight: "WINTER WISH · #0128",
});

const posterBloomHtml = buildPosterHtml({
  dark: true,
  badge: "12 / 12",
  sceneSvg: svgSceneBloom,
  footerLeft: "「愿冬夜常暖，煤球每天都有小鱼干。」",
  footerRight: "WINTER WISH · #0128",
});

const posterDayHtml = buildPosterHtml({
  dark: false,
  badge: "12.25",
  sceneSvg: svgSceneDayNap,
  footerLeft: "小小的花园，住着一只戴圣诞帽的煤球。",
  footerRight: "CHRISTMAS DAY",
});

const monoBase64 = (await readFile(new URL("../../src/assets/fonts/PaperMono-Variable.woff2", import.meta.url))).toString("base64");
const fontCss = `
@font-face { font-family: 'Paper Mono'; src: url(data:font/woff2;base64,${monoBase64}) format('woff2'); font-weight: 100 800; }
@font-face { font-family: 'Noto Sans SC'; src: local('PingFangSC-Regular'), local('PingFang SC'); font-weight: 400; }
@font-face { font-family: 'Noto Sans SC'; src: local('PingFangSC-Medium'), local('PingFang SC'); font-weight: 500; }
html, body { margin: 0; padding: 0; width: 660px; height: 880px; overflow: hidden; -webkit-font-smoothing: antialiased; }
`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 660, height: 880 }, deviceScaleFactor: 1080 / 660 });
  for (const [filename, html] of [
    ["poster-gathering.png", posterGatherHtml.replace("outline:1px solid #353331;", "")],
    ["poster-bloom.png", posterBloomHtml.replace("outline:1px solid #353331;", "")],
    ["poster-daylight.png", posterDayHtml.replace("outline:1px solid #D8D5CE;", "")],
  ]) {
    await page.setContent(`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${fontCss}</style></head><body>${html}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: new URL(filename, outDir).pathname });
    console.log(`Rendered ${filename}`);
  }
} finally {
  await browser.close();
}

const sec0Header = `<div style="border-bottom:1px dashed #3A3936;box-sizing:border-box;display:flex;justify-content:space-between;align-items:center;padding-bottom:20px;width:100%;">
  <div style="color:#EDEAE3;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:14px;letter-spacing:0.06em;line-height:20px;">FRANVY / BANNER · 煤球的花园 · 圣诞树竖版 spec</div>
  <div style="color:#A7A39C;font-family:'Paper Mono', monospace;font-size:12px;line-height:18px;text-align:right;">660 × 880 px (3:4) · 220 × 248 cells · 3 px/cell</div>
</div>`;

const sec1Posters = `<div style="display:flex;flex-direction:column;gap:20px;width:100%;box-sizing:border-box;">
  <div style="color:#EDEAE3;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:15px;line-height:22px;">01　3:4 竖版双态</div>
  <div style="display:flex;gap:40px;width:100%;box-sizing:border-box;">
    <div style="display:flex;flex-direction:column;gap:10px;width:660px;flex-shrink:0;">
      ${posterGatherHtml}
      <div style="color:#A7A39C;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:13px;line-height:20px;">a · 05 / 12</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px;width:660px;flex-shrink:0;">
      ${posterBloomHtml}
      <div style="color:#A7A39C;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:13px;line-height:20px;">b · 12 / 12</div>
    </div>
  </div>
</div>`;

const lCrop = createLayout(222, 248);
const cropAKeys = renderGardenFrame(lCrop, {
  night: true,
  still: false,
  time: 2.25,
  litOrnaments: new Array(12).fill(true),
  robinHopUntil: 9,
  tierSway: [0, -1, 1, -1, 0, 0, 0],
  ripples: [{ x: lCrop.treeCx, y: lCrop.ground - 102, r: 24, alpha: 0.85 }],
});
const cropBKeys = renderGardenFrame(lCrop, {
  night: true,
  still: false,
  time: 2.1,
  litOrnaments: new Array(12).fill(true),
  stockingLit: true,
  streetlampOn: true,
  postboxOpenUntil: 5.0,
  snowmanHat: 1,
  giftsOpen: [true, true, true, true],
  smokeHearts: [{ x: lCrop.chimney.x + 2, y: lCrop.chimney.y - 6, pink: true }],
  flyingLetters: [{ x: lCrop.postbox.x + 3, y: lCrop.postbox.y - 9 }],
  yarn: { x: 129 },
  cat: { x: 136, dir: -1, pose: "happy", petUntil: 2.95 },
  milkWarmUntil: 5.0,
});
const cropCKeys = renderGardenFrame(lCrop, {
  night: true,
  still: false,
  time: 1.8,
  litOrnaments: new Array(12).fill(true),
  constellationGlow: 1,
  auroraPlucks: [{ x: 108, strength: 0.9 }],
  auroraBoost: 0.3,
  wishLanterns: [
    { x: 26, y: 42, seed: 0.5, size: "lg" },
    { x: 118, y: 46, seed: 1.7, size: "md" },
    { x: 158, y: 58, seed: 2.9, size: "sm" },
  ],
});
const cropDKeys = renderGardenFrame(lCrop, {
  night: true,
  still: false,
  time: 1.4,
  litOrnaments: new Array(12).fill(true),
  auroraBoost: 0.25,
  sleigh: { x: 124, y: 20 },
  skyDrops: [{ x: 150, y: 48, seed: 1, color: "holly" }],
  meteors: [{ x: 96, y: 26, vx: 82, vy: 24, len: 13 }],
  fireworks: [{ x: 56, y: 30, age: 0.44 }],
});

const svgCropA = cropKeysSvg(cropAKeys, 222, 0, lCrop.star.y - 14, 222, 66, PALETTES.dark, 3);
const svgCropB = cropKeysSvg(cropBKeys, 222, 0, lCrop.h - 66, 222, 66, PALETTES.dark, 3);
const svgCropC = cropKeysSvg(cropCKeys, 222, 0, 10, 222, 66, PALETTES.dark, 3);
const svgCropD = cropKeysSvg(cropDKeys, 222, 0, 8, 222, 66, PALETTES.dark, 3);

function cropCard(svg, title, dark = true) {
  const bg = dark ? "#111111" : "#FBFAF8";
  const border = dark ? "#353331" : "#D8D5CE";
  return `<div style="display:flex;flex-direction:column;gap:10px;width:666px;flex-shrink:0;">
    <div style="width:666px;height:198px;background-color:${bg};outline:1px solid ${border};overflow:clip;position:relative;flex-shrink:0;">${svg}</div>
    <div style="color:#A7A39C;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:13px;line-height:20px;">${title}</div>
  </div>`;
}

const sec2Encounters = `<div style="display:flex;flex-direction:column;gap:20px;width:100%;box-sizing:border-box;">
  <div style="color:#EDEAE3;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:15px;line-height:22px;">02　夜晚四幕</div>
  <div style="display:flex;flex-direction:column;gap:24px;width:100%;">
    <div style="display:flex;gap:28px;width:100%;">
      ${cropCard(svgCropA, "a · 十二音阶挂件、知更鸟与双向流光")}
      ${cropCard(svgCropB, "b · 邮筒寄信、猫耳雪人、路灯光锥与煤球")}
    </div>
    <div style="display:flex;gap:28px;width:100%;">
      ${cropCard(svgCropC, "c · 煤球星座、极光竖琴与景深孔明灯")}
      ${cropCard(svgCropD, "d · 双鹿雪橇空投、许愿流星与垂柳烟花")}
    </div>
  </div>
</div>`;

const dayAKeys = renderGardenFrame(lCrop, {
  night: false,
  still: true,
  time: 0,
  litOrnaments: new Array(12).fill(true),
  stockingLit: false,
  snowmanHat: 0,
  giftsOpen: [false, false, false, false],
  yarn: { x: 130 },
  cat: { x: 140, dir: -1, pose: "walk1", petUntil: 0 },
});
const dayBKeys = renderGardenFrame(lCrop, {
  night: false,
  still: true,
  time: 0,
  litOrnaments: new Array(12).fill(true),
  stockingLit: true,
  snowmanHat: 2,
  giftsOpen: [true, true, false, true],
  yarn: { x: 128 },
  cat: { x: 138, dir: 1, pose: "sleep", petUntil: 0 },
});
const svgDayCropA = cropKeysSvg(dayAKeys, 222, 0, lCrop.h - 72, 222, 72, PALETTES.light, 3);
const svgDayCropB = cropKeysSvg(dayBKeys, 222, 0, lCrop.h - 72, 222, 72, PALETTES.light, 3);
const svgSunInset = cropKeysSvg(dayAKeys, 222, 174, 18, 26, 22, PALETTES.light, 3);

const sec3Daylight = `<div style="display:flex;flex-direction:column;gap:20px;width:100%;box-sizing:border-box;">
  <div style="color:#EDEAE3;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:15px;line-height:22px;">03　冬晴白昼</div>
  <div style="display:flex;gap:28px;width:100%;">
    <div style="display:flex;flex-direction:column;gap:10px;width:666px;flex-shrink:0;">
      <div style="width:666px;height:216px;background-color:#FBFAF8;outline:1px solid #D8D5CE;overflow:clip;position:relative;flex-shrink:0;">
        ${svgDayCropA}
        <div style="position:absolute;right:24px;top:14px;">${svgSunInset}</div>
      </div>
      <div style="color:#A7A39C;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:13px;line-height:20px;">a · 远山松林与冬至暖阳</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px;width:666px;flex-shrink:0;">
      <div style="width:666px;height:216px;background-color:#FBFAF8;outline:1px solid #D8D5CE;overflow:clip;position:relative;flex-shrink:0;">
        ${svgDayCropB}
        <div style="position:absolute;right:24px;top:14px;">${svgSunInset}</div>
      </div>
      <div style="color:#A7A39C;font-family:'Paper Mono', 'Noto Sans SC', sans-serif;font-size:13px;line-height:20px;">b · 鹿角雪人与午睡煤球</div>
    </div>
  </div>
</div>`;

const spStarDots = (() => {
  const out = [];
  for (let i = -8; i <= 8; i++) out.push([8, 8 + i, "filament"], [8 + i, 8, "filament"]);
  for (const d of [-4, -3, -2, 2, 3, 4]) {
    out.push([8 + d, 8 + d, Math.abs(d) <= 2 ? "filament" : "starGold"]);
    out.push([8 + d, 8 - d, Math.abs(d) <= 2 ? "filament" : "starGold"]);
  }
  for (let y = 6; y <= 10; y++) for (let x = 6; x <= 10; x++) out.push([x, y, "starGold"]);
  for (let y = 7; y <= 9; y++) for (let x = 7; x <= 9; x++) out.push([x, y, "filament"]);
  out.push([8, 8, "glint"]);
  return out;
})();

const svgSpStar = spriteToSvg(spStarDots, 17, 17, PALETTES.dark, 4);
const svgSpOrnaments = spriteToSvg(
  combineSprites([
    { dots: ornamentSprite("robin", true, 1), ox: 0, oy: 1 },
    { dots: ornamentSprite("snowglobe", true), ox: 9, oy: 1 },
    { dots: ornamentSprite("prism", true), ox: 17, oy: 0 },
    { dots: ornamentSprite("horse", true), ox: 24, oy: 1 },
    { dots: ornamentSprite("bell", true), ox: 32, oy: 1 },
    { dots: ornamentSprite("ginger", true), ox: 40, oy: 1 },
  ]),
  47, 8, PALETTES.dark, 4
);
const svgSpPostSnowman = spriteToSvg(
  combineSprites([
    { dots: postboxSprite(true), ox: 0, oy: 4 },
    { dots: snowmanSprite(1, 0), ox: 11, oy: 0 },
  ]),
  24, 18, PALETTES.dark, 4
);
const svgSpWish = spriteToSvg(
  combineSprites([
    { dots: skyLanternSprite(0, "lg"), ox: 0, oy: 0 },
    { dots: skyLanternSprite(0, "md"), ox: 9, oy: 2 },
    { dots: wishSlipSprite(0, true), ox: 17, oy: 0 },
  ]),
  24, 10, PALETTES.dark, 4
);
const svgSpCat = spriteToSvg(
  combineSprites([
    { dots: POSES.happy, ox: 0, oy: 2 },
    { dots: SANTA_CAP, ox: 2, oy: 0 },
    { dots: CANDY_CANE_CHARM, ox: 19, oy: 2 },
  ]),
  29, 16, PALETTES.dark, 4
);
const svgSpSleigh = spriteToSvg(
  combineSprites([{ dots: sleighSprite(0), ox: 0, oy: 0 }]),
  27, 9, PALETTES.dark, 4
);

function spriteCell(svg, title, meta) {
  return `<div style="display:flex;flex-direction:column;gap:8px;width:192px;flex-shrink:0;">
    <div style="height:72px;width:192px;display:flex;align-items:center;">${svg}</div>
    <div style="color:#EDEAE3;font-family:'Paper Mono', sans-serif;font-size:12px;line-height:18px;">${title}</div>
    <div style="color:#8F8B83;font-family:'Paper Mono', monospace;font-size:11px;line-height:16px;">${meta}</div>
  </div>`;
}

const sec4Sprites = `<div style="display:flex;flex-direction:column;gap:20px;width:100%;box-sizing:border-box;">
  <div style="color:#EDEAE3;font-family:'Paper Mono', sans-serif;font-size:15px;line-height:22px;">04　4× Elements</div>
  <div style="display:flex;gap:28px;outline:1px solid #353331;padding:28px 32px;width:100%;box-sizing:border-box;">
    ${spriteCell(svgSpStar, "Compass star", "17 × 17")}
    ${spriteCell(svgSpOrnaments, "Robin &amp; charms", "12 ornaments")}
    ${spriteCell(svgSpPostSnowman, "Postbox &amp; snowman", "8 × 14 · 12 × 18")}
    ${spriteCell(svgSpWish, "Depth lanterns", "7 × 9 · 5 × 6")}
    ${spriteCell(svgSpCat, "煤球 &amp; charm", "16 × 16 · 9 × 9")}
    ${spriteCell(svgSpSleigh, "Twin-deer sleigh", "26 × 8")}
  </div>
</div>`;

function swatch(hex, label) {
  return `<div style="display:flex;flex-direction:column;gap:8px;width:203px;flex-shrink:0;">
    <div style="background-color:${hex};height:8px;outline:1px solid #353331;width:100%;"></div>
    <div style="color:#A7A39C;font-family:'Paper Mono', monospace;font-size:12px;line-height:18px;">${hex} · ${label}</div>
  </div>`;
}

const sec5Palette = `<div style="border-top:1px dashed #3A3936;display:flex;gap:28px;padding-top:24px;width:100%;box-sizing:border-box;">
  ${swatch("#111111", "Night")}
  ${swatch("#287855", "Pine")}
  ${swatch("#F5C85C", "Star")}
  ${swatch("#8DB4F0", "Ice")}
  ${swatch("#D94848", "Holly")}
  ${swatch("#EDEAE3", "Snow")}
</div>`;

const sections = [sec0Header, sec1Posters, sec2Encounters, sec3Daylight, sec4Sprites, sec5Palette];
for (let i = 0; i < sections.length; i++) {
  await writeFile(`/tmp/paper-clean-${i}.html`, sections[i], "utf8");
}
console.log("Wrote 6 upgraded Paper sections.");
