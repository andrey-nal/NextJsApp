import type { Team } from "@/lib/types";

/** Эмблема-заглушка: цветной щит с короткой аббревиатурой клуба. */
export function TeamCrest({ team, size = 36 }: { team: Pick<Team, "short" | "color" | "name">; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={`Эмблема ${team.name}`}>
      <path d="M20 2 36 8v12c0 9-6.5 15-16 18C10.5 35 4 29 4 20V8z" fill={team.color} />
      <text x="20" y="25" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Segoe UI, Arial, sans-serif">
        {team.short.slice(0, 3)}
      </text>
    </svg>
  );
}
