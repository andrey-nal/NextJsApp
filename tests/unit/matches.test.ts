import { describe, expect, it } from "vitest";
import { dataset } from "@/lib/data";
import { filterMatches, formatKickoff, formatScore, sortByKickoff, STATUS_LABEL } from "@/lib/matches";
import { paginate } from "@/components/ui/Pagination";

const { matches, teams } = dataset;

describe("formatScore", () => {
  it("показывает счёт для завершённого и идущего матча", () => {
    expect(formatScore({ status: "finished", homeGoals: 2, awayGoals: 1 })).toBe("2 : 1");
    expect(formatScore({ status: "live", homeGoals: 0, awayGoals: 0 })).toBe("0 : 0");
  });
  it("показывает прочерк для будущего матча и отсутствующего счёта", () => {
    expect(formatScore({ status: "upcoming", homeGoals: null, awayGoals: null })).toBe("- : -");
    expect(formatScore({ status: "finished", homeGoals: null, awayGoals: 1 })).toBe("- : -");
  });
});

describe("formatKickoff", () => {
  it("форматирует дату по UTC", () => {
    expect(formatKickoff("2026-11-07T15:00:00Z")).toContain("15:00");
  });
  it("возвращает пустую строку для некорректной даты", () => {
    expect(formatKickoff("не дата")).toBe("");
  });
});

describe("STATUS_LABEL", () => {
  it("содержит подписи для всех статусов", () => {
    expect(Object.keys(STATUS_LABEL).sort()).toEqual(["finished", "live", "upcoming"]);
  });
});

describe("filterMatches", () => {
  it("без условий возвращает все матчи", () => {
    expect(filterMatches(matches, teams, {})).toHaveLength(matches.length);
    expect(filterMatches(matches, teams, { status: "all", competitionId: "all", query: "  " })).toHaveLength(matches.length);
  });
  it("фильтрует по статусу", () => {
    const live = filterMatches(matches, teams, { status: "live" });
    expect(live.map((m) => m.id)).toEqual(["m07"]);
  });
  it("фильтрует по соревнованию", () => {
    const cup = filterMatches(matches, teams, { competitionId: "c-cup" });
    expect(cup).toHaveLength(3);
    expect(cup.every((m) => m.competitionId === "c-cup")).toBe(true);
  });
  it("ищет по названию и по городу без учёта регистра", () => {
    expect(filterMatches(matches, teams, { query: "КАМНЕГРАД" }).length).toBeGreaterThan(0);
    expect(filterMatches(matches, teams, { query: "велесова" }).length).toBeGreaterThan(0);
  });
  it("комбинирует условия и возвращает пустой список, если ничего не подходит", () => {
    expect(filterMatches(matches, teams, { status: "live", competitionId: "c-cup" })).toEqual([]);
    expect(filterMatches(matches, teams, { query: "несуществующий" })).toEqual([]);
  });
});

describe("sortByKickoff", () => {
  it("сортирует по возрастанию и убыванию и не меняет исходный массив", () => {
    const copy = [...matches];
    const asc = sortByKickoff(matches, "asc");
    const desc = sortByKickoff(matches, "desc");
    expect(Date.parse(asc[0].kickoff)).toBeLessThanOrEqual(Date.parse(asc[1].kickoff));
    expect(desc[0].id).toBe(asc[asc.length - 1].id);
    expect(matches).toEqual(copy);
  });
});

describe("paginate", () => {
  const items = Array.from({ length: 10 }, (_, i) => i + 1);
  it("режет список на страницы", () => {
    expect(paginate(items, 1, 4)).toEqual({ slice: [1, 2, 3, 4], pages: 3, page: 1 });
    expect(paginate(items, 3, 4).slice).toEqual([9, 10]);
  });
  it("ограничивает номер страницы допустимым диапазоном", () => {
    expect(paginate(items, 99, 4).page).toBe(3);
    expect(paginate(items, -5, 4).page).toBe(1);
  });
  it("пустой список даёт одну страницу", () => {
    expect(paginate([], 1, 4)).toEqual({ slice: [], pages: 1, page: 1 });
  });
});
