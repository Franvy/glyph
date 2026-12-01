// Pure state and physics helpers for Meiqiu's single-cat handoff and right-rail bamboo slide.
// Zero DOM / Astro / Cloudflare imports so Vitest can test every rule directly.

export type CatZone = "garden" | "roam" | "footer";
export type PolePose = "poleHold" | "poleSlide" | "poleFast" | "poleClimb" | "poleBrake" | "poleNap";

export interface ZoneMetrics {
  /** Banner bottom edge in viewport coordinates (px). */
  bannerBottom: number;
  /** Footer stage bottom edge in viewport coordinates (px). */
  footerBottom: number;
  /** Viewport height (px). */
  viewportH: number;
  reducedMotion: boolean;
  /** True on mobile / coarse-pointer viewports where the right-rail slide is disabled. */
  mobile?: boolean;
  /** Admin toggle for the right-rail bamboo-slide effect (defaults to true). */
  railSlide?: boolean;
  current: CatZone;
}

/**
 * Decide which single zone owns Meiqiu.
 * Guarantees at most one cat is ever active across the page, with hysteresis to prevent flicker.
 * Footer only activates once the footer stage has actually scrolled into view at the bottom.
 */
export function resolveZone(m: ZoneMetrics): CatZone {
  const { bannerBottom, footerBottom, viewportH, reducedMotion, mobile = false, railSlide = true, current } = m;
  if (viewportH <= 0) return current;

  const footerEnter = viewportH + 12;
  const footerExit = viewportH + 92;
  const atFooter = footerBottom <= (current === "footer" ? footerExit : footerEnter);

  if (reducedMotion || mobile || !railSlide) {
    return atFooter ? "footer" : "garden";
  }

  if (atFooter) {
    return "footer";
  }

  const gardenExit = 48;
  const gardenEnter = 104;
  if (bannerBottom > (current === "garden" ? gardenExit : gardenEnter)) {
    return "garden";
  }

  return "roam";
}

export interface PoleMotion {
  /** Smoothed vertical velocity along the right rail (px/s, positive = sliding down). */
  vy: number;
  /** Seconds since the last scroll movement. */
  idleFor: number;
  /** True during the brief braking beat after a fast slide stops. */
  braking: boolean;
}

/**
 * Pick the panda-on-bamboo pole pose from vertical velocity and rest time.
 */
export function polePoseFor(m: PoleMotion): PolePose {
  if (m.braking) return "poleBrake";
  if (m.vy > 620) return "poleFast";
  if (m.vy > 48) return "poleSlide";
  if (m.vy < -48) return "poleClimb";
  if (m.idleFor > 4.2) return "poleNap";
  return "poleHold";
}

/**
 * Critically damped spring step for Meiqiu's subtle inertial lag offset along the fixed right rail.
 * Keeps motion buttery smooth with zero overshoot and bounded displacement.
 */
export function stepPoleLag(
  lag: number,
  vel: number,
  targetLag: number,
  dt: number,
  maxLag = 44,
): { lag: number; vel: number } {
  const stiffness = 78;
  const damping = 18; // zeta ~= 1.02 (critically damped, no bounce)
  const clampedTarget = Math.max(-maxLag, Math.min(maxLag, targetLag));
  const accel = (clampedTarget - lag) * stiffness - vel * damping;
  let nextVel = vel + accel * dt;
  let nextLag = lag + nextVel * dt;

  if (nextLag < -maxLag) {
    nextLag = -maxLag;
    if (nextVel < 0) nextVel = 0;
  } else if (nextLag > maxLag) {
    nextLag = maxLag;
    if (nextVel > 0) nextVel = 0;
  }

  if (Math.abs(clampedTarget - nextLag) < 0.15 && Math.abs(nextVel) < 1.5) {
    nextLag = clampedTarget;
    nextVel = 0;
  }

  return { lag: nextLag, vel: nextVel };
}
