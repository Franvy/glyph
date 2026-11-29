import { describe, expect, it } from "vitest";
import { bannerScene, sceneOfWeather } from "./sky";

describe("sceneOfWeather", () => {
  it("gives each kind of weather its garden scene", () => {
    expect(sceneOfWeather("clear")).toBe("clear");
    expect(sceneOfWeather("cloudy")).toBe("cloudy");
    expect(sceneOfWeather("drizzle")).toBe("rain");
    expect(sceneOfWeather("rain")).toBe("rain");
    expect(sceneOfWeather("thunder")).toBe("storm");
    expect(sceneOfWeather("snow")).toBe("snow");
    expect(sceneOfWeather("fog")).toBe("fog");
  });

  it("shows the plain garden for a code it does not know", () => {
    expect(sceneOfWeather("unknown")).toBe("clear");
  });
});

describe("bannerScene", () => {
  const none = { picked: null, festival: null, weather: null, saved: "cloudy" } as const;

  it("follows the live weather", () => {
    expect(bannerScene({ ...none, weather: "rain" })).toBe("rain");
  });

  it("falls back to the scene saved in /admin when there is no live weather", () => {
    expect(bannerScene(none)).toBe("cloudy");
  });

  it("gives New Year's Eve and Lunar New Year their own distinct gardens, whatever the weather", () => {
    expect(bannerScene({ ...none, festival: "new-years-eve", weather: "rain" })).toBe("new-years-eve");
    expect(bannerScene({ ...none, festival: "spring-festival", weather: "snow" })).toBe("spring");
  });

  it("keeps the weather on a festival that has no garden of its own", () => {
    expect(bannerScene({ ...none, festival: "mid-autumn", weather: "fog" })).toBe("fog");
    expect(bannerScene({ ...none, festival: "not-a-festival", weather: "fog" })).toBe("fog");
  });

  it("shows Halloween before the weather, but lets an explicit scene win", () => {
    expect(bannerScene({ ...none, festival: "halloween", weather: "rain" })).toBe("halloween");
    expect(bannerScene({ ...none, picked: "clear", festival: "halloween", weather: "rain" })).toBe("clear");
  });

  it("shows the winter/spring solar terms, Lantern Festival, Qingming, and New Year's Day before the weather, and lets an explicit scene win", () => {
    for (const term of [
      "minor-snow",
      "major-snow",
      "winter-solstice",
      "new-year",
      "minor-cold",
      "major-cold",
      "start-of-spring",
      "rain-water",
      "lantern",
      "awakening-of-insects",
      "qingming",
      "christmas",
    ] as const) {
      expect(bannerScene({ ...none, festival: term, weather: "rain" })).toBe(term);
      expect(bannerScene({ ...none, picked: "clear", festival: term, weather: "rain" })).toBe("clear");
    }
  });

  it("lets the test switch override everything", () => {
    expect(bannerScene({ picked: "snow", festival: "spring-festival", weather: "rain", saved: "clear" })).toBe("snow");
  });
});
