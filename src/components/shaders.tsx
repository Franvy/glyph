import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GardenBanner } from "@/components/garden-banner";
import { WeatherReadout, useWeather } from "@/components/weather";
import { bannerScene } from "@/lib/garden/sky";
import { nextScene, SCENE_LABELS, type SceneName } from "@/lib/garden/themes";

// Loaded after hydration so the WebGL bundle never delays the page becoming interactive.
const Dithering = lazy(() => import("@paper-design/shaders-react").then((m) => ({ default: m.Dithering })));

// Shader colors can't read CSS variables, so each theme's values are mirrored here from globals.css.
const PALETTE = {
  dark: { bg: "#111111", grain: "#1c1c1b" },
  light: { bg: "#fbfaf8", grain: "#efede9" },
};


function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    motion.removeEventListener("change", onChange);
  };
}

// "light" | "dark", plus "-still" when the visitor asked for less motion. Null until hydrated.
function getSnapshot() {
  const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? `${theme}-still` : theme;
}
const getServerSnapshot = () => null;

function useShaderMood() {
  const mood = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!mood) return null;
  const theme = mood.startsWith("light") ? "light" : "dark";
  return { colors: PALETTE[theme], theme, still: mood.endsWith("-still") } as const;
}

function subscribeIntro(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
  return () => observer.disconnect();
}

// True once the intro (base.astro) is over, or when it does not play. False until hydrated.
function useIntroOver() {
  return useSyncExternalStore(
    subscribeIntro,
    () => document.documentElement.dataset.intro !== "play",
    () => false,
  );
}

const WEBGL_ATTRS: WebGLContextAttributes = {
  powerPreference: "low-power",
  antialias: false,
  depth: false,
  stencil: false,
};

function subscribeWide(onChange: () => void) {
  const wide = window.matchMedia("(min-width: 720px)");
  wide.addEventListener("change", onChange);
  return () => wide.removeEventListener("change", onChange);
}
const getWide = () => window.matchMedia("(min-width: 720px)").matches;

function subscribeVisible(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}
const getVisible = () => !document.hidden;

/** Page ground: a slow 8x8 dither, barely lighter than the background, seen in the side gutters. */
export function BackgroundShader() {
  const mood = useShaderMood();
  // Starting WebGL blocks the main thread for a moment. During the intro that stalls the opening circle.
  const introOver = useIntroOver();
  // On phones and narrow viewports the 690px rail fills the screen, so the side-gutter shader is barely visible.
  const wide = useSyncExternalStore(subscribeWide, getWide, () => false);
  const visible = useSyncExternalStore(subscribeVisible, getVisible, () => false);
  if (!mood || !introOver || !wide) return null;
  return (
    <Suspense>
      <Dithering
        aria-hidden
        className="shader-fade pointer-events-none fixed inset-0 -z-10"
        colorBack={mood.colors.bg}
        colorFront={mood.colors.grain}
        shape="simplex"
        type="8x8"
        size={2}
        scale={0.6}
        // The E2E build draws one frame: CI renders WebGL in software, and a moving ground starves the timed tests.
        speed={mood.still || !visible || import.meta.env.E2E_FIXTURES ? 0 : 0.15}
        minPixelRatio={1}
        maxPixelCount={960 * 540}
        webGlContextAttributes={WEBGL_ATTRS}
      />
    </Suspense>
  );
}

function subscribeFestival(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-festival"] });
  return () => observer.disconnect();
}
const getFestival = () => document.documentElement.dataset.festival ?? null;

/**
 * Top banner: 煤球's pixel garden under the sky of Hangzhou. A festival garden wins over the weather;
 * the theme saved in /admin shows only while there is no live weather. The switch in the soil cycles
 * the themes for testing: it changes this page only, and a reload follows the weather again.
 */
export function BannerShader({ scene: saved = "clear" }: { scene?: SceneName }) {
  const mood = useShaderMood();
  const weather = useWeather();
  const [picked, setPicked] = useState<SceneName | null>(null);
  const festival = useSyncExternalStore(subscribeFestival, getFestival, getServerSnapshot);
  if (!mood) return null;
  const scene = bannerScene({ picked, festival, weather: weather?.kind ?? null, saved });
  const windy = !!weather && weather.windSpeed >= 12 && weather.windSpeed <= 30;
  return (
    <div className="shader-fade absolute inset-0">
      <FitGarden theme={mood.theme} still={mood.still} scene={scene} windy={windy} />
      <div className="absolute top-[calc(100%*192/220)] bottom-0 left-[7px] flex items-center gap-2 text-[11px] leading-[14px] tracking-[0.08em] text-dim max-sm:left-[3px] max-sm:gap-1.5 max-sm:text-[9px] max-sm:leading-[10px] max-sm:tracking-[0.06em]">
        <button
          type="button"
          aria-label={`Banner theme: ${SCENE_LABELS[scene]}. Click for the next one (this page only)`}
          title="For testing: try another banner theme. A reload follows the weather again."
          // data-live: the label follows the weather, so the layout screenshot masks it.
          data-live
          data-cuelume-select
          // Centred on the soil under the grass line, by the capitals, at every banner size.
          className="press flex h-full items-center text-dim hover:text-body"
          onClick={() => setPicked(nextScene(scene))}
        >
          <span className="[text-box:trim-both_cap_alphabetic]">{SCENE_LABELS[scene].toUpperCase()}</span>
        </button>
        {scene === "christmas" && (
          <>
            <span aria-hidden className="text-mute [text-box:trim-both_cap_alphabetic]">·</span>
            <a
              href="/wish"
              data-live
              className="press flex h-full items-center text-[#f5c85c] hover:underline"
              title="Make a wish under the shared pixel Christmas tree"
            >
              <span className="[text-box:trim-both_cap_alphabetic]">WISH TREE ↗</span>
            </a>
          </>
        )}
      </div>
      <WeatherReadout weather={weather} />
    </div>
  );
}

/** The full-size banner. A smaller box shows this garden scaled down, so it keeps the tree and the fence. */
const BANNER_W = 666;
const BANNER_H = 220;

/**
 * The garden at the full banner height, scaled to fit the height of its box. At 220 px tall (desktop)
 * the scale is 1. A phone banner keeps the 666:220 shape, so the same garden is drawn smaller.
 */
function FitGarden({ theme, still, scene, windy }: { theme: "dark" | "light"; still: boolean; scene: SceneName; windy?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; scale: number } | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = new ResizeObserver(() => {
      const scale = el.clientHeight / BANNER_H;
      setSize(scale > 0 ? { w: el.clientWidth / scale, scale } : null);
    });
    fit.observe(el);
    return () => fit.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      {size && (
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{ width: size.w, height: BANNER_H, transform: size.scale === 1 ? undefined : `scale(${size.scale})` }}
        >
          <GardenBanner theme={theme} still={still} scene={scene} windy={windy} />
        </div>
      )}
    </div>
  );
}

/** A full-size garden scaled to fit its box, so the preview in /admin has the tree and fence of the real banner. */
export function BannerPreview({ scene }: { scene: SceneName }) {
  const mood = useShaderMood();
  return (
    <div className="relative w-full overflow-hidden bg-bg" style={{ aspectRatio: `${BANNER_W} / ${BANNER_H}` }}>
      {mood && <FitGarden theme={mood.theme} still={mood.still} scene={scene} />}
    </div>
  );
}
