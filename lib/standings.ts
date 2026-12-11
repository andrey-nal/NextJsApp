import type { Match, StandingRow, Team } from "./types";

/**
 * Турнирная таблица по сыгранным матчам.
 * Победа 3 очка, ничья 1. Порядок: очки, разница мячей, забитые, название клуба.
 * Матчи без счёта и не завершённые в расчёт не входят.
 */
export function computeStandings(matches: Match[], teams: Team[]): StandingRow[] {
  const rows = new Map<string, StandingRow>();
  for (const t of teams) {
    rows.set(t.id, {
      teamId: t.id,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDiff: 0,
      points: 0,
    });
  }

  for (const m of matches) {
    if (m.status !== "finished" || m.homeGoals === null || m.awayGoals === null) continue;
    const home = rows.get(m.homeId);
    const away = rows.get(m.awayId);
    if (!home || !away) continue;

    home.played++;
    away.played++;
    home.goalsFor += m.homeGoals;
    home.goalsAgainst += m.awayGoals;
    away.goalsFor += m.awayGoals;
    away.goalsAgainst += m.homeGoals;

    if (m.homeGoals > m.awayGoals) {
      home.won++;
      away.lost++;
      home.points += 3;
    } else if (m.homeGoals < m.awayGoals) {
      away.won++;
      home.lost++;
      away.points += 3;
    } else {
      home.drawn++;
      away.drawn++;
      home.points += 1;
      away.points += 1;
    }
  }

  const nameOf = new Map(teams.map((t) => [t.id, t.name]));
  const result = [...rows.values()].map((r) => ({ ...r, goalDiff: r.goalsFor - r.goalsAgainst }));
  result.sort(
    (a, b) =>
      b.points - a.points ||
      b.goalDiff - a.goalDiff ||
      b.goalsFor - a.goalsFor ||
      (nameOf.get(a.teamId) ?? "").localeCompare(nameOf.get(b.teamId) ?? "", "ru"),
  );
  return result;
}
