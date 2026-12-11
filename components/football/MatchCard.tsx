import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatKickoff, STATUS_LABEL } from "@/lib/matches";
import type { Match, MatchStatus, Team } from "@/lib/types";
import { Score } from "./Score";
import { TeamCrest } from "./TeamCrest";

const tone: Record<MatchStatus, "warning" | "success" | "neutral"> = {
  upcoming: "warning",
  live: "success",
  finished: "neutral",
};

export function MatchCard({ match, home, away, competition }: { match: Match; home: Team; away: Team; competition?: string }) {
  return (
    <Card className="p-4" data-testid="match-card">
      <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted">
        <span>{competition ? `${competition}, тур ${match.round}` : `Тур ${match.round}`}</span>
        <Badge tone={tone[match.status]}>{STATUS_LABEL[match.status]}</Badge>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex min-w-0 flex-col items-center gap-1 text-center">
          <TeamCrest team={home} />
          <span className="w-full truncate text-sm font-medium">{home.name}</span>
        </div>
        <Score match={match} large />
        <div className="flex min-w-0 flex-col items-center gap-1 text-center">
          <TeamCrest team={away} />
          <span className="w-full truncate text-sm font-medium">{away.name}</span>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">{formatKickoff(match.kickoff)}</p>
    </Card>
  );
}
