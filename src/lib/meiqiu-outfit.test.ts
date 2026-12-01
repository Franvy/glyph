import { describe, expect, it } from "vitest";
import { hasSceneOutfit, outfitSvg } from "./meiqiu-outfit";

describe("meiqiu-outfit", () => {
  it("returns empty markup for weather scenes without a costume", () => {
    expect(hasSceneOutfit("clear")).toBe(false);
    expect(outfitSvg("clear", "dark", "sit")).toBe("");
    expect(outfitSvg("rain", "light", "poleHold")).toBe("");
  });

  it("renders matching festival headwear and neckwear for both footer and pole poses", () => {
    expect(hasSceneOutfit("christmas")).toBe(true);
    expect(hasSceneOutfit("spring")).toBe(true);

    const santaSit = outfitSvg("christmas", "dark", "sit");
    const santaPole = outfitSvg("christmas", "dark", "poleHold");
    expect(santaSit).toContain("<svg");
    expect(santaSit).toContain('width="48"');
    expect(santaPole).toContain("<svg");
    expect(santaPole).toContain('width="54"'); // 18 * PX(3)

    // Lunar New Year layers both hood and collar
    const springSvg = outfitSvg("spring", "light", "poleSlide");
    expect(springSvg.match(/<path /g)?.length).toBeGreaterThan(2);
  });

  it("skips non-cat sprites and upside-down belly pose", () => {
    expect(outfitSvg("christmas", "dark", "ball")).toBe("");
    expect(outfitSvg("christmas", "dark", "fish")).toBe("");
    expect(outfitSvg("christmas", "dark", "belly")).toBe("");
  });
});
