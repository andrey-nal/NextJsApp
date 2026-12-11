import type { Match, MatchStatus, Team } from "./types";

export const STATUS_LABEL: Record<MatchStatus, string> = {
  upcoming: "Скоро",
  live: "Идёт",
  finished: "Завершён",
};

export function formatScore(m: Pick<Match, "status" | "homeGoals" | "awayGoals">): string {
  if (m.status === "upcoming" || m.homeGoals === null || m.awayGoals === null) return "- : -";
  return `${m.homeGoals} : ${m.awayGoals}`;
}

export function formatKickoff(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(d) + " UTC";
}

export interface MatchFilter {
  status?: MatchStatus | "all";
  competitionId?: string | "all";
  query?: string;
}

/** Фильтр по статусу, соревнованию и тексту (название или город любой из команд). */
export function filterMatches(matches: Match[], teams: Team[], f: MatchFilter): Match[] {
  const byId = new Map(teams.map((t) => [t.id, t]));
  const q = (f.query ?? "").trim().toLowerCase();
  return matches.filter((m) => {
    if (f.status && f.status !== "all" && m.status !== f.status) return false;
    if (f.competitionId && f.competitionId !== "all" && m.competitionId !== f.competitionId) return false;
    if (q) {
      const home = byId.get(m.homeId);
      const away = byId.get(m.awayId);
      const hay = [home?.name, home?.city, away?.name, away?.city].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortByKickoff(matches: Match[], dir: "asc" | "desc" = "asc"): Match[] {
  const k = dir === "asc" ? 1 : -1;
  return [...matches].sort((a, b) => k * (Date.parse(a.kickoff) - Date.parse(b.kickoff)));
}
