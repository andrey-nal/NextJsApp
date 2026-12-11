export type MatchStatus = "upcoming" | "live" | "finished";

export interface Competition {
  id: string;
  name: string;
  country: string;
}

export interface Season {
  id: string;
  competitionId: string;
  label: string;
}

export interface Team {
  id: string;
  name: string;
  short: string;
  city: string;
  /** Цвет эмблемы: HEX. */
  color: string;
}

export interface Match {
  id: string;
  seasonId: string;
  competitionId: string;
  round: number;
  kickoff: string; // ISO 8601
  homeId: string;
  awayId: string;
  status: MatchStatus;
  homeGoals: number | null;
  awayGoals: number | null;
}

export interface StandingRow {
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
}

export interface Dataset {
  competitions: Competition[];
  seasons: Season[];
  teams: Team[];
  matches: Match[];
}
