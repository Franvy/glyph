// Single-cat right-rail bamboo-slide engine:
// Bridges the top GardenBanner and bottom footer Meiqiu so only one cat ever exists.
// On desktop viewports, Meiqiu hugs the right vertical dashed rail like a panda on a bamboo pole:
// sliding down with wind-blown tail & friction dust, climbing up paw-over-paw, braking on
// sudden stops, and dozing off hugging the rail while you read. Disabled on mobile/touch viewports.
import { POSES, PX, spriteSvg, type Pose, type PoseName } from "@/lib/meiqiu";
import { outfitSvg } from "@/lib/meiqiu-outfit";
import { polePoseFor, resolveZone, stepPoleLag } from "@/lib/meiqiu-roam";
import { slideSound } from "./garden-sound";
import { getCatLook, getCatZone, registerCatPosition, setCatZone, subscribeCatLook, subscribeCatZone } from "./meiqiu-bus";

const cache = new Map<PoseName, ReturnType<typeof spriteSvg>>();
const art = (name: PoseName) => {
  let s = cache.get(name);
  if (!s) cache.set(name, (s = spriteSvg(POSES[name].frames)));
  return s;
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function paint(spr: HTMLElement, name: PoseName) {
  const s = art(name);
  if (spr.dataset.pose !== name) {
    const pose: Pose = POSES[name];
    spr.innerHTML = s.html;
    spr.style.setProperty("--w", `${s.w * PX}px`);
    spr.style.setProperty("--h", `${s.h * PX}px`);
    spr.style.setProperty("--n", String(s.n));
    spr.style.setProperty("--dur", `${pose.dur ?? 0.4}s`);
    spr.dataset.n = String(s.n);
    spr.dataset.pose = name;
  }
  return { w: s.w * PX, h: s.h * PX };
}

function make<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

// Center art pixel column where the vertical dashed rail passes between the paws (18-wide koala poses).
const PAW_GRIP_OFFSET = 9 * PX;

export function mountMeiqiuRoamer(layer: HTMLElement, { railSlide = true }: { railSlide?: boolean } = {}): () => void {
  const reduceQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const mobileQuery = matchMedia("(max-width: 47.99rem), (pointer: coarse)");
  let reduce = reduceQuery.matches;
  let mobile = mobileQuery.matches;
  const isDisabled = () => reduce || mobile || !railSlide;

  const ac = new AbortController();
  const on = <T extends Event>(target: EventTarget, type: string, fn: (e: T) => void, opts?: AddEventListenerOptions) =>
    target.addEventListener(type, fn as EventListener, { signal: ac.signal, ...opts });

  const timers = new Set<number>();
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };

  // ---------- cat sprite DOM (fixed viewport overlay for zero scroll-compositor judder) ----------
  const catEl = make("span", "mq-roam-cat");
  catEl.setAttribute("aria-hidden", "true");
  catEl.hidden = true;
  const catBody = make("span", "mq-body");
  const catSpr = make("span", "mq-spr");
  const catOutfit = make("span", "mq-outfit");
  catBody.appendChild(catSpr);
  catBody.appendChild(catOutfit);
  catEl.appendChild(catBody);
  layer.appendChild(catEl);

  const cat = {
    x: 0, // left edge in viewport coordinates
    y: 260, // vertical center in viewport coordinates
    w: 48,
    h: 42,
    pose: "poleHold" as PoseName,
  };
  let climbOdometer = 0;

  const syncOutfit = () => {
    const { scene, theme } = getCatLook();
    const key = `${scene}:${theme}:${cat.pose}`;
    if (catOutfit.dataset.outfitKey === key) return;
    catOutfit.dataset.outfitKey = key;
    catOutfit.dataset.outfitScene = scene;
    catOutfit.innerHTML = outfitSvg(scene, theme, cat.pose);
  };

  const setPose = (name: PoseName) => {
    const size = paint(catSpr, name);
    if (name === "poleClimb") catSpr.dataset.n = "1"; // stepped by vertical climb distance
    cat.pose = name;
    cat.w = size.w;
    cat.h = size.h;
    syncOutfit();
  };

  const setResting = (resting: boolean) => {
    if (resting) catEl.dataset.resting = "true";
    else delete catEl.dataset.resting;
  };

  const renderCat = () => {
    const strip = catSpr.firstElementChild as SVGElement | null;
    if (strip) {
      const nextStrip =
        cat.pose === "poleClimb"
          ? `${reduce ? 0 : -(Math.floor(climbOdometer / 18) % POSES.poleClimb.frames.length) * 50}% 0`
          : "";
      if (strip.style.translate !== nextStrip) strip.style.translate = nextStrip;
    }

    // Sub-pixel smooth translate in fixed viewport coordinates (no 3px stair-stepping).
    const tx = Math.round(cat.x * 2) / 2;
    const ty = Math.round((cat.y - cat.h / 2) * 2) / 2;
    const next = `${tx}px ${ty}px`;
    if (catEl.style.translate !== next) catEl.style.translate = next;
  };

  const panFor = (x: number) => clamp((x / Math.max(1, window.innerWidth)) * 2 - 1, -0.8, 0.8);

  // ---------- subtle pole effects (viewport coordinates) ----------
  const popBubble = (text: string, x: number, y: number, life = 1.2) => {
    if (isDisabled()) return;
    const node = make("span", "mq-roam-bubble", text);
    node.setAttribute("aria-hidden", "true");
    node.style.left = `${Math.round(x)}px`;
    node.style.top = `${Math.round(y)}px`;
    node.style.setProperty("--life", `${life}s`);
    layer.appendChild(node);
    later(() => node.remove(), life * 1000 + 60);
  };

  /** Friction dust puffs drifting upward off the paws as Meiqiu slides down the dashed rail. */
  const spawnSlideDust = (railX: number, y: number, count = 1) => {
    if (isDisabled()) return;
    for (let i = 0; i < count; i++) {
      const d = make("span", "mq-roam-dust");
      d.setAttribute("aria-hidden", "true");
      d.style.left = `${Math.round(railX + rand(-3, 3))}px`;
      d.style.top = `${Math.round(y + rand(-6, 6))}px`;
      d.style.setProperty("--dx", `${rand(-9, 7)}px`);
      layer.appendChild(d);
      later(() => d.remove(), 440);
    }
  };

  // ---------- layout measurements ----------
  const bannerEl = document.querySelector<HTMLElement>("header#top");
  const footerEl = document.querySelector<HTMLElement>("footer.footer");
  const stageEl = () => document.querySelector<HTMLElement>('[data-testid="meiqiu-stage"]') ?? footerEl;

  let railRightView = window.innerWidth - 24;
  let railDirty = true;

  const measureRailX = () => {
    railDirty = false;
    const rail = document.querySelector<HTMLElement>("main .rail");
    if (rail) {
      railRightView = rail.getBoundingClientRect().right;
    } else {
      railRightView = window.innerWidth - 16;
    }
  };

  /** Left viewport coordinate of the cat sprite so its paws straddle the right vertical dashed rail. */
  const poleCatX = () => clamp(railRightView - PAW_GRIP_OFFSET, 4, Math.max(4, window.innerWidth - cat.w - 2));

  // ---------- scroll & zone tracking ----------
  let lastScrollAt = -9;
  let lastSlideSoundAt = 0;
  let lastSleepZ = 0;
  let prevScrollY = window.scrollY;
  let smoothScrollVy = 0;
  let peakDownVy = 0;
  let brakeUntil = 0;
  let lagY = 0;
  let lagVel = 0;

  const syncZone = () => {
    if (!bannerEl || !footerEl || window.innerHeight <= 0 || window.innerWidth <= 0) return;
    const bannerBottom = bannerEl.getBoundingClientRect().bottom;
    const footerBottom = (stageEl() ?? footerEl).getBoundingClientRect().bottom;
    const next = resolveZone({
      bannerBottom,
      footerBottom,
      viewportH: window.innerHeight,
      reducedMotion: reduce,
      mobile,
      railSlide,
      current: getCatZone(),
    });
    if (next !== getCatZone()) {
      setCatZone(next, { vy: smoothScrollVy });
    }
  };

  on(
    window,
    "scroll",
    () => {
      lastScrollAt = performance.now() / 1000;
      setResting(false);
      syncZone();
    },
    { passive: true },
  );

  on(
    window,
    "resize",
    () => {
      railDirty = true;
      mobile = mobileQuery.matches;
      syncZone();
      if (isDisabled() && active) onLeaveRoam();
    },
    { passive: true },
  );

  const onEnvChange = () => {
    reduce = reduceQuery.matches;
    mobile = mobileQuery.matches;
    railDirty = true;
    syncZone();
    if (isDisabled() && active) onLeaveRoam();
  };
  on(reduceQuery, "change", onEnvChange);
  on(mobileQuery, "change", onEnvChange);

  // ---------- pole state machine (cling / slide / climb / brake / nap on fixed right rail) ----------
  let active = false;

  const computeViewBounds = () => {
    const vh = window.innerHeight;
    const sy = window.scrollY;
    const bannerRect = bannerEl?.getBoundingClientRect();
    const footRect = footerEl?.getBoundingClientRect();
    const stRect = (stageEl() ?? footerEl)?.getBoundingClientRect();

    const bannerBottom = bannerRect ? bannerRect.bottom : 0;
    const footTop = footRect ? footRect.top : vh + 400;
    const minY = Math.max(28, bannerBottom + 20);
    const maxY = Math.max(minY, Math.min(vh - 28, footTop - 22));

    // Continuous 0..1 progress from the exact scrollY where roam starts (bannerBottom=48)
    // to the exact scrollY where footer handoff happens (stageBottom=vh+12).
    // Meiqiu enters right under the banner, glides through the middle, and reaches the
    // very bottom of the rail right above the footer before stepping in.
    const roamStartScroll = bannerRect ? bannerRect.bottom + sy - 48 : 0;
    const roamEndScroll = stRect ? stRect.bottom + sy - (vh + 12) : roamStartScroll + 1;
    const progress = clamp((sy - roamStartScroll) / Math.max(1, roamEndScroll - roamStartScroll), 0, 1);
    const anchorY = minY + (maxY - minY) * progress;
    return { minY, maxY, anchorY };
  };

  const stepPole = (dt: number, now: number) => {
    if (railDirty) measureRailX();

    const curScrollY = window.scrollY;
    const dScroll = curScrollY - prevScrollY;
    prevScrollY = curScrollY;

    // Exponentially smoothed scroll velocity (px/s, positive = scrolling down / sliding down pole)
    const instVy = dt > 0 ? clamp(dScroll / dt, -2600, 2600) : 0;
    const alpha = 1 - Math.exp(-dt * 14);
    smoothScrollVy += (instVy - smoothScrollVy) * alpha;
    if (Math.abs(smoothScrollVy) < 6 && Math.abs(dScroll) < 0.25) smoothScrollVy = 0;

    // Gentle inertial trail along the fixed pole (no flying, no overshoot)
    const targetLag = clamp(-smoothScrollVy * 0.032, -38, 38);
    const nextLag = stepPoleLag(lagY, lagVel, targetLag, dt, 40);
    lagY = nextLag.lag;
    lagVel = nextLag.vel;

    const { minY, maxY, anchorY } = computeViewBounds();
    cat.y = clamp(anchorY + lagY, minY, maxY);
    cat.x = poleCatX();

    // Advance climb animation proportional to actual upward scroll distance
    if (dScroll < 0) climbOdometer += -dScroll;

    if (smoothScrollVy > 60) {
      peakDownVy = Math.max(peakDownVy, smoothScrollVy);
    } else if (peakDownVy > 560 && smoothScrollVy <= 48) {
      brakeUntil = now + 0.28;
      peakDownVy = 0;
      spawnSlideDust(railRightView, cat.y, 3);
    } else if (Math.abs(smoothScrollVy) < 16) {
      peakDownVy = 0;
    }

    const idleFor = now - lastScrollAt;
    const braking = now < brakeUntil;
    const pose = polePoseFor({ vy: smoothScrollVy, idleFor, braking });
    setPose(pose);
    setResting(pose === "poleNap");

    // Friction dust & soft slide brush while gliding down the rail
    if (pose === "poleSlide" || pose === "poleFast") {
      const rate = pose === "poleFast" ? 15 : 6.5;
      if (Math.random() < dt * rate) spawnSlideDust(railRightView, cat.y - 6, 1);
      if (now - lastSlideSoundAt > (pose === "poleFast" ? 0.16 : 0.28)) {
        lastSlideSoundAt = now;
        slideSound(panFor(railRightView));
      }
    }

    // Sleepy "z" while napping on the rail
    if (pose === "poleNap" && now - lastSleepZ > 2.4) {
      lastSleepZ = now;
      popBubble("z", cat.x + 10, cat.y - cat.h / 2 - 4, 1.4);
    }

    renderCat();
  };

  // ---------- rAF loop ----------
  let raf = 0;
  let lastMs = 0;
  const loop = (ms: number) => {
    const dt = Math.min(0.05, (ms - (lastMs || ms)) / 1000);
    lastMs = ms;
    stepPole(dt, ms / 1000);
    if (active && !document.hidden) raf = requestAnimationFrame(loop);
    else raf = 0;
  };

  const startLoop = () => {
    if (raf || !active || isDisabled() || document.hidden) return;
    lastMs = 0;
    raf = requestAnimationFrame(loop);
  };

  const stopLoop = () => {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  on(document, "visibilitychange", () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  // ---------- handoff subscription ----------
  const unregPos = registerCatPosition("roam", () =>
    active
      ? {
          pageX: railRightView + window.scrollX,
          pageY: cat.y + window.scrollY,
          dir: -1,
        }
      : null,
  );

  const onEnterRoam = () => {
    if (isDisabled()) return;
    measureRailX();
    active = true;
    catEl.hidden = false;
    setResting(false);
    layer.dataset.roaming = "true";

    const { anchorY } = computeViewBounds();
    prevScrollY = window.scrollY;
    smoothScrollVy = 0;
    peakDownVy = 0;
    brakeUntil = 0;
    lagY = 0;
    lagVel = 0;
    cat.x = poleCatX();
    cat.y = anchorY;
    setPose("poleHold");
    renderCat();
    startLoop();
  };

  const onLeaveRoam = () => {
    active = false;
    catEl.hidden = true;
    setResting(false);
    delete layer.dataset.roaming;
    stopLoop();
  };

  const unsubZone = subscribeCatZone((zone) => {
    if (zone === "roam") onEnterRoam();
    else onLeaveRoam();
  });
  const unsubLook = subscribeCatLook(() => {
    syncOutfit();
  });

  syncZone();
  if (getCatZone() === "roam" && !isDisabled()) onEnterRoam();

  return () => {
    unregPos();
    unsubZone();
    unsubLook();
    ac.abort();
    stopLoop();
    for (const id of timers) window.clearTimeout(id);
    for (const node of layer.querySelectorAll(".mq-roam-bubble, .mq-roam-dust")) node.remove();
    catEl.remove();
    delete layer.dataset.roaming;
  };
}
