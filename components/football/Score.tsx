import clsx from "clsx";
import { formatScore } from "@/lib/matches";
import type { Match } from "@/lib/types";

export function Score({ match, large }: { match: Pick<Match, "status" | "homeGoals" | "awayGoals">; large?: boolean }) {
  return (
    <span
      aria-label={`Счёт ${formatScore(match)}`}
      className={clsx("font-mono font-bold tabular-nums", large ? "text-2xl" : "text-lg", match.status === "live" && "text-accent")}
    >
      {formatScore(match)}
    </span>
  );
}
