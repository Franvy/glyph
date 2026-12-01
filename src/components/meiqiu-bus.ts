// Shared cross-island state bus for the single Meiqiu that travels from
// the top garden banner -> page roamer -> bottom footer stage.
import type { SceneName } from "@/lib/garden/themes";
import type { OutfitTheme } from "@/lib/meiqiu-outfit";
import type { CatZone } from "@/lib/meiqiu-roam";

export interface CatHandoff {
  from: CatZone;
  to: CatZone;
  /** Document X coordinate where Meiqiu left the previous zone. */
  pageX: number;
  /** Document Y coordinate where Meiqiu left the previous zone. */
  pageY: number;
  dir: 1 | -1;
  /** Scroll velocity (px/s) at the moment of handoff. */
  vy: number;
  at: number;
}

export interface CatLook {
  scene: SceneName;
  theme: OutfitTheme;
}

type Listener = (zone: CatZone, handoff?: CatHandoff) => void;
type LookListener = (look: CatLook) => void;
type PosGetter = () => { pageX: number; pageY: number; dir: 1 | -1 } | null;

let currentZone: CatZone = "garden";
let lastHandoff: CatHandoff | null = null;
let currentLook: CatLook = { scene: "clear", theme: "dark" };
const listeners = new Set<Listener>();
const lookListeners = new Set<LookListener>();
const getters = new Map<CatZone, PosGetter>();

export function getCatZone(): CatZone {
  return currentZone;
}

export function getLastHandoff(): CatHandoff | null {
  return lastHandoff;
}

export function getCatLook(): CatLook {
  return currentLook;
}

export function setCatLook(next: CatLook) {
  if (next.scene === currentLook.scene && next.theme === currentLook.theme) return;
  currentLook = next;
  for (const fn of lookListeners) fn(currentLook);
}

export function subscribeCatLook(fn: LookListener): () => void {
  lookListeners.add(fn);
  return () => {
    lookListeners.delete(fn);
  };
}

export function registerCatPosition(zone: CatZone, getter: PosGetter): () => void {
  getters.set(zone, getter);
  return () => {
    if (getters.get(zone) === getter) getters.delete(zone);
  };
}

export function getZoneCatPosition(zone: CatZone) {
  return getters.get(zone)?.() ?? null;
}

export function setCatZone(to: CatZone, extra?: Partial<Omit<CatHandoff, "from" | "to" | "at">>) {
  if (to === currentZone) return;
  const from = currentZone;
  const pos = getters.get(from)?.();
  const handoff: CatHandoff = {
    from,
    to,
    pageX: extra?.pageX ?? pos?.pageX ?? window.innerWidth / 2,
    pageY: extra?.pageY ?? pos?.pageY ?? window.scrollY + 120,
    dir: extra?.dir ?? pos?.dir ?? 1,
    vy: extra?.vy ?? 0,
    at: performance.now(),
  };
  currentZone = to;
  lastHandoff = handoff;
  for (const fn of listeners) fn(to, handoff);
}

export function subscribeCatZone(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
