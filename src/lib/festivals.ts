import { Lunar, Solar } from "lunar-typescript";

type Rule =
  | { lunar: [month: number, day: number] }
  | { solar: [month: number, day: number] }
  /** The day before lunar new year: the last day of month 12, which has 29 or 30 days. */
  | { eve: true }
  | {
      term:
        | "qingming"
        | "minor-snow"
        | "major-snow"
        | "winter-solstice"
        | "minor-cold"
        | "major-cold"
        | "start-of-spring"
        | "rain-water"
        | "awakening-of-insects";
    };

/**
 * The festivals that get a theme. Order is priority: when two fall on one day, the earlier one wins.
 * The id becomes `<html data-festival="...">`; the CSS for each theme keys on it.
 */
export const FESTIVALS = [
  { id: "new-years-eve", name: "New Year's Eve", rule: { eve: true } },
  { id: "spring-festival", name: "Spring Festival", rule: { lunar: [1, 1] } },
  { id: "lantern", name: "Lantern Festival", rule: { lunar: [1, 15] } },
  { id: "qingming", name: "Qingming", rule: { term: "qingming" } },
  { id: "dragon-boat", name: "Dragon Boat Festival", rule: { lunar: [5, 5] } },
  { id: "qixi", name: "Qixi", rule: { lunar: [7, 7] } },
  { id: "mid-autumn", name: "Mid-Autumn Festival", rule: { lunar: [8, 15] } },
  { id: "double-ninth", name: "Double Ninth", rule: { lunar: [9, 9] } },
  { id: "minor-snow", name: "Minor Snow", rule: { term: "minor-snow" } },
  { id: "major-snow", name: "Major Snow", rule: { term: "major-snow" } },
  { id: "winter-solstice", name: "Winter Solstice", rule: { term: "winter-solstice" } },
  { id: "minor-cold", name: "Minor Cold", rule: { term: "minor-cold" } },
  { id: "major-cold", name: "Major Cold", rule: { term: "major-cold" } },
  { id: "start-of-spring", name: "Start of Spring", rule: { term: "start-of-spring" } },
  { id: "rain-water", name: "Rain Water", rule: { term: "rain-water" } },
  { id: "awakening-of-insects", name: "Awakening of Insects", rule: { term: "awakening-of-insects" } },
  { id: "laba", name: "Laba", rule: { lunar: [12, 8] } },
  { id: "new-year", name: "New Year's Day", rule: { solar: [1, 1] } },
  { id: "labour-day", name: "Labour Day", rule: { solar: [5, 1] } },
  { id: "national-day", name: "National Day", rule: { solar: [10, 1] } },
  { id: "halloween", name: "Halloween", rule: { solar: [10, 31] } },
  { id: "christmas", name: "Christmas", rule: { solar: [12, 25] } },
] as const satisfies readonly { id: string; name: string; rule: Rule }[];

export type FestivalId = (typeof FESTIVALS)[number]["id"];

/** "YYYY-MM-DD" → festival id. */
export type FestivalTable = Record<string, FestivalId>;

function datesFor(rule: Rule, year: number): string[] {
  if ("solar" in rule) return [Solar.fromYmd(year, rule.solar[0], rule.solar[1]).toYmd()];
  // Lunar new year always falls between 21 Jan and 20 Feb, so the eve is in the same solar year.
  if ("eve" in rule) return [Lunar.fromYmd(year, 1, 1).next(-1).getSolar().toYmd()];
  if ("term" in rule) {
    // Each solar term is the last jie or qi before a date that always falls after it.
    switch (rule.term) {
      case "qingming":
        return [Solar.fromYmd(year, 4, 30).getLunar().getPrevJie().getSolar().toYmd()];
      case "minor-snow":
        return [Solar.fromYmd(year, 11, 30).getLunar().getPrevQi().getSolar().toYmd()];
      case "major-snow":
        return [Solar.fromYmd(year, 12, 15).getLunar().getPrevJie().getSolar().toYmd()];
      case "winter-solstice":
        return [Solar.fromYmd(year, 12, 31).getLunar().getPrevQi().getSolar().toYmd()];
      case "minor-cold":
        return [Solar.fromYmd(year, 1, 15).getLunar().getPrevJie().getSolar().toYmd()];
      case "major-cold":
        return [Solar.fromYmd(year, 1, 31).getLunar().getPrevQi().getSolar().toYmd()];
      case "start-of-spring":
        return [Solar.fromYmd(year, 2, 15).getLunar().getPrevJie().getSolar().toYmd()];
      case "rain-water":
        return [Solar.fromYmd(year, 2, 28).getLunar().getPrevQi().getSolar().toYmd()];
      case "awakening-of-insects":
        return [Solar.fromYmd(year, 3, 15).getLunar().getPrevJie().getSolar().toYmd()];
    }
  }
  // A lunar date of year N can land in solar year N or N + 1 (Laba does), so try both lunar years.
  const [month, day] = rule.lunar;
  return [year - 1, year]
    .map((lunarYear) => Lunar.fromYmd(lunarYear, month, day).getSolar().toYmd())
    .filter((ymd) => ymd.startsWith(`${year}-`));
}

// The home page renders on demand, so the layout asks for the table on each request. Keep each year once.
const byYear = new Map<number, FestivalTable>();

/** Every festival day in one solar year. */
export function festivalDates(year: number): FestivalTable {
  const cached = byYear.get(year);
  if (cached) return cached;
  const table: FestivalTable = {};
  for (const festival of FESTIVALS) {
    for (const ymd of datesFor(festival.rule, year)) table[ymd] ??= festival.id;
  }
  byYear.set(year, table);
  return table;
}

/** Festival days for `years` solar years from `fromYear`. The layout inlines this table into each page. */
export function festivalTable(fromYear: number, years: number): FestivalTable {
  return Object.assign({}, ...Array.from({ length: years }, (_, i) => festivalDates(fromYear + i)));
}

/** "YYYY-MM-DD" in Shanghai. China has one zone and no daylight saving, so a fixed +8 h is exact. */
export function shanghaiDate(date: Date): string {
  return new Date(date.getTime() + 8 * 3600_000).toISOString().slice(0, 10);
}

export function festivalOn(date: Date): FestivalId | null {
  const ymd = shanghaiDate(date);
  return festivalDates(Number(ymd.slice(0, 4)))[ymd] ?? null;
}
