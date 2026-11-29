import { describe, expect, it } from "vitest";
import { createLayout, POSES, renderGardenFrame } from "./wish-scene";

describe("wish-scene engine regressions", () => {
  const layout = createLayout(220, 248);

  it("renders every valid cat pose (including walk1/walk2) and never crashes on unexpected pose strings", () => {
    for (const pose of Object.keys(POSES)) {
      expect(() =>
        renderGardenFrame(layout, {
          night: true,
          cat: { x: 138, dir: -1, pose, petUntil: 0, jumpY: 0 },
        }),
      ).not.toThrow();
    }

    // Regression: wish.astro previously set "walkA" / "walkB" after 2.6s, throwing inside rAF and freezing the page.
    expect(() =>
      renderGardenFrame(layout, {
        night: true,
        cat: { x: 138, dir: -1, pose: "walkA", petUntil: 0, jumpY: 0 },
      }),
    ).not.toThrow();
  });

  it("draws visible golden light ring (ripple) pixels both with explicit alpha and when alpha is derived from r/maxR", () => {
    const cx = layout.star.x;
    const cy = layout.star.y + 28;
    const withoutRipple = renderGardenFrame(layout, {
      night: true,
      still: true,
      ripples: [],
    });
    const withExplicitAlpha = renderGardenFrame(layout, {
      night: true,
      still: true,
      ripples: [{ x: cx, y: cy, r: 18, maxR: 46, alpha: 0.75 }],
    });
    // Regression: wish.astro pushed { x, y, r, maxR } without alpha, causing NaN in Bayer threshold and zero ring pixels.
    const withDerivedAlpha = renderGardenFrame(layout, {
      night: true,
      still: true,
      ripples: [{ x: cx, y: cy, r: 18, maxR: 46 }],
    });

    let explicitDiff = 0;
    let derivedDiff = 0;
    for (let i = 0; i < withoutRipple.length; i++) {
      if (
        withExplicitAlpha[i] !== withoutRipple[i] &&
        (withExplicitAlpha[i] === "filament" || withExplicitAlpha[i] === "starGold")
      ) {
        explicitDiff++;
      }
      if (
        withDerivedAlpha[i] !== withoutRipple[i] &&
        (withDerivedAlpha[i] === "filament" || withDerivedAlpha[i] === "starGold")
      ) {
        derivedDiff++;
      }
    }
    expect(explicitDiff).toBeGreaterThan(20);
    expect(derivedDiff).toBeGreaterThan(20);
  });

  it("snaps fractional tierSway to integer grid cells so ornament shadows and star halos never corrupt get(x, y)", () => {
    const rounded = renderGardenFrame(layout, {
      night: true,
      still: true,
      tierSway: [1, -1, 1, 0, -1, 0, 0],
    });
    const fractional = renderGardenFrame(layout, {
      night: true,
      still: true,
      tierSway: [1.37, -0.82, 0.94, 0.12, -0.91, 0.05, -0.04],
    });
    expect(fractional).toEqual(rounded);
  });

  it("reuses a caller-supplied outKeys buffer cleanly across frames without leaking stale pixels", () => {
    const buf = new Array<string | null>(layout.w * layout.h).fill("glint");
    const first = renderGardenFrame(layout, { night: true, still: true, time: 0.5 }, buf);
    expect(first).toBe(buf);
    const fresh = renderGardenFrame(layout, { night: false, still: true, time: 2.0 });
    const second = renderGardenFrame(layout, { night: false, still: true, time: 2.0 }, buf);
    expect(second).toBe(buf);
    expect(second).toEqual(fresh);
  });
});
