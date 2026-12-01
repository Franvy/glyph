import { describe, expect, it } from "vitest";
import { polePoseFor, resolveZone, stepPoleLag } from "./meiqiu-roam";

describe("resolveZone", () => {
  it("stays in garden at top of page", () => {
    expect(
      resolveZone({
        bannerBottom: 230,
        footerBottom: 1960,
        viewportH: 900,
        reducedMotion: false,
        current: "garden",
      }),
    ).toBe("garden");
  });

  it("transitions to roam once banner leaves top threshold", () => {
    expect(
      resolveZone({
        bannerBottom: 30,
        footerBottom: 1360,
        viewportH: 900,
        reducedMotion: false,
        current: "garden",
      }),
    ).toBe("roam");
  });

  it("stays in roam while footer is only peeking at the bottom edge", () => {
    expect(
      resolveZone({
        bannerBottom: -800,
        footerBottom: 980,
        viewportH: 900,
        reducedMotion: false,
        current: "roam",
      }),
    ).toBe("roam");
  });

  it("transitions to footer only once footer stage reaches the viewport", () => {
    expect(
      resolveZone({
        bannerBottom: -900,
        footerBottom: 890,
        viewportH: 900,
        reducedMotion: false,
        current: "roam",
      }),
    ).toBe("footer");
  });

  it("uses hysteresis when returning from footer to roam", () => {
    // footerEnter = 912, footerExit = 992
    expect(
      resolveZone({
        bannerBottom: -800,
        footerBottom: 960,
        viewportH: 900,
        reducedMotion: false,
        current: "footer",
      }),
    ).toBe("footer");
    expect(
      resolveZone({
        bannerBottom: -800,
        footerBottom: 1020,
        viewportH: 900,
        reducedMotion: false,
        current: "footer",
      }),
    ).toBe("roam");
  });

  it("keeps current zone when viewport height is zero", () => {
    expect(
      resolveZone({
        bannerBottom: 0,
        footerBottom: 0,
        viewportH: 0,
        reducedMotion: false,
        current: "garden",
      }),
    ).toBe("garden");
  });

  it("never enters roam under reducedMotion or mobile", () => {
    expect(
      resolveZone({
        bannerBottom: -200,
        footerBottom: 1200,
        viewportH: 900,
        reducedMotion: true,
        current: "garden",
      }),
    ).toBe("garden");
    expect(
      resolveZone({
        bannerBottom: -200,
        footerBottom: 1200,
        viewportH: 900,
        reducedMotion: false,
        mobile: true,
        current: "garden",
      }),
    ).toBe("garden");
    expect(
      resolveZone({
        bannerBottom: -900,
        footerBottom: 890,
        viewportH: 900,
        reducedMotion: false,
        mobile: true,
        current: "garden",
      }),
    ).toBe("footer");
    expect(
      resolveZone({
        bannerBottom: -200,
        footerBottom: 1200,
        viewportH: 900,
        reducedMotion: false,
        railSlide: false,
        current: "garden",
      }),
    ).toBe("garden");
  });
});

describe("polePoseFor", () => {
  it("selects slide, fast slide, climb, brake, hold, and sleepy nap poses", () => {
    expect(polePoseFor({ vy: 0, idleFor: 0.5, braking: true })).toBe("poleBrake");
    expect(polePoseFor({ vy: 760, idleFor: 0, braking: false })).toBe("poleFast");
    expect(polePoseFor({ vy: 180, idleFor: 0, braking: false })).toBe("poleSlide");
    expect(polePoseFor({ vy: -180, idleFor: 0, braking: false })).toBe("poleClimb");
    expect(polePoseFor({ vy: 0, idleFor: 1.0, braking: false })).toBe("poleHold");
    expect(polePoseFor({ vy: 0, idleFor: 5.5, braking: false })).toBe("poleNap");
  });
});

describe("stepPoleLag", () => {
  it("settles smoothly toward target lag without overshoot and respects maxLag", () => {
    let lag = -36;
    let vel = 0;
    for (let i = 0; i < 90; i++) {
      ({ lag, vel } = stepPoleLag(lag, vel, 0, 1 / 60, 44));
      expect(lag).toBeLessThanOrEqual(0.5);
    }
    expect(Math.abs(lag)).toBeLessThan(0.5);

    const clamped = stepPoleLag(43, 400, 80, 0.05, 44);
    expect(clamped.lag).toBe(44);
    expect(clamped.vel).toBe(0);
  });
});
