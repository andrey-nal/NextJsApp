import { describe, expect, it } from "vitest";
import { dataset } from "@/lib/data";
import { goalsByRound, summarize } from "@/lib/stats";

describe("summarize", () => {
  it("считает сущности и голы по завершённым матчам", () => {
    const s = summarize(dataset);
    expect(s).toMatchObject({ matches: 12, teams: 6, competitions: 2, seasons: 2 });
    const finished = dataset.matches.filter((m) => m.status === "finished");
    const goals = finished.reduce((a, m) => a + (m.homeGoals ?? 0) + (m.awayGoals ?? 0), 0);
    expect(s.goals).toBe(goals);
    expect(s.goalsPerMatch).toBeCloseTo(goals / finished.length, 1);
  });
  it("не делит на ноль, если матчей нет", () => {
    const s = summarize({ ...dataset, matches: [] });
    expect(s.goalsPerMatch).toBe(0);
    expect(s.matches).toBe(0);
  });
});

describe("goalsByRound", () => {
  it("суммирует голы по турам и сортирует туры", () => {
    const g = goalsByRound(dataset.matches);
    expect(g.map((x) => x.round)).toEqual([1, 2]);
    expect(g[0].goals).toBe(2 + 1 + 0 + 0 + 3 + 2 + 1 + 3 + 2 + 2);
  });
  it("игнорирует матчи без результата", () => {
    expect(goalsByRound(dataset.matches.filter((m) => m.status !== "finished"))).toEqual([]);
  });
});
