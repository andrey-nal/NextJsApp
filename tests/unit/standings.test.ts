import { describe, expect, it } from "vitest";
import { dataset } from "@/lib/data";
import { computeStandings } from "@/lib/standings";
import type { Match, Team } from "@/lib/types";

const team = (id: string, name: string): Team => ({ id, name, short: name.slice(0, 3), city: "X", color: "#000" });
const match = (id: string, h: string, a: string, hg: number | null, ag: number | null, status: Match["status"] = "finished"): Match => ({
  id, seasonId: "s", competitionId: "c", round: 1, kickoff: "2026-01-01T10:00:00Z", homeId: h, awayId: a, status, homeGoals: hg, awayGoals: ag,
});

const teams = [team("a", "Альфа"), team("b", "Бета"), team("c", "Гамма")];

describe("computeStandings", () => {
  it("начисляет 3 очка за победу, 1 за ничью, 0 за поражение", () => {
    const rows = computeStandings([match("1", "a", "b", 2, 0), match("2", "b", "c", 1, 1)], teams);
    const by = Object.fromEntries(rows.map((r) => [r.teamId, r]));
    expect(by.a.points).toBe(3);
    expect(by.b.points).toBe(1);
    expect(by.c.points).toBe(1);
    expect(by.a).toMatchObject({ played: 1, won: 1, drawn: 0, lost: 0, goalsFor: 2, goalsAgainst: 0, goalDiff: 2 });
    expect(by.b).toMatchObject({ played: 2, won: 0, drawn: 1, lost: 1 });
  });

  it("игнорирует незавершённые матчи и матчи без счёта", () => {
    const rows = computeStandings([match("1", "a", "b", 1, 0, "live"), match("2", "a", "c", null, null, "upcoming"), match("3", "b", "c", null, null)], teams);
    expect(rows.every((r) => r.played === 0 && r.points === 0)).toBe(true);
  });

  it("сортирует по очкам, затем по разнице мячей, затем по забитым", () => {
    const t = [team("a", "Альфа"), team("b", "Бета"), team("c", "Гамма"), team("d", "Дельта")];
    const rows = computeStandings(
      [match("1", "a", "d", 1, 0), match("2", "b", "d", 3, 0), match("3", "c", "d", 2, 1)],
      t,
    );
    expect(rows.map((r) => r.teamId)).toEqual(["b", "c", "a", "d"]);
  });

  it("при полном равенстве сортирует по названию клуба", () => {
    const rows = computeStandings([], [team("z", "Яхта"), team("y", "Арка")]);
    expect(rows.map((r) => r.teamId)).toEqual(["y", "z"]);
  });

  it("пропускает матчи с неизвестными командами", () => {
    const rows = computeStandings([match("1", "a", "nope", 1, 0)], teams);
    expect(rows.find((r) => r.teamId === "a")?.played).toBe(0);
  });

  it("сумма очков по тестовой лиге согласована с количеством сыгранных матчей", () => {
    const league = dataset.matches.filter((m) => m.competitionId === "c-nord");
    const rows = computeStandings(league, dataset.teams);
    const finished = league.filter((m) => m.status === "finished");
    const draws = finished.filter((m) => m.homeGoals === m.awayGoals).length;
    const total = rows.reduce((s, r) => s + r.points, 0);
    expect(total).toBe(3 * (finished.length - draws) + 2 * draws);
    expect(rows[0].teamId).toBe("t-bor");
  });
});
