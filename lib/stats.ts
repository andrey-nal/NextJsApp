import type { Dataset, Match } from "./types";

export interface Summary {
  matches: number;
  teams: number;
  competitions: number;
  seasons: number;
  goals: number;
  goalsPerMatch: number;
}

export function summarize(d: Dataset): Summary {
  const played = d.matches.filter((m) => m.status === "finished");
  const goals = played.reduce((s, m) => s + (m.homeGoals ?? 0) + (m.awayGoals ?? 0), 0);
  return {
    matches: d.matches.length,
    teams: d.teams.length,
    competitions: d.competitions.length,
    seasons: d.seasons.length,
    goals,
    goalsPerMatch: played.length ? Math.round((goals / played.length) * 100) / 100 : 0,
  };
}

export interface GoalsByRound {
  round: number;
  goals: number;
}

/** Суммарные голы по турам среди завершённых матчей. */
export function goalsByRound(matches: Match[]): GoalsByRound[] {
  const acc = new Map<number, number>();
  for (const m of matches) {
    if (m.status !== "finished") continue;
    acc.set(m.round, (acc.get(m.round) ?? 0) + (m.homeGoals ?? 0) + (m.awayGoals ?? 0));
  }
  return [...acc.entries()].sort((a, b) => a[0] - b[0]).map(([round, goals]) => ({ round, goals }));
}
