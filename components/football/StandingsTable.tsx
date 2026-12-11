import clsx from "clsx";
import type { StandingRow, Team } from "@/lib/types";
import { TeamCrest } from "./TeamCrest";

export function StandingsTable({ rows, teams, caption }: { rows: StandingRow[]; teams: Team[]; caption: string }) {
  const byId = new Map(teams.map((t) => [t.id, t]));
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[300px] text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
            <th scope="col" className="w-10 px-3 py-2">#</th>
            <th scope="col" className="px-3 py-2">Команда</th>
            <th scope="col" className="px-2 py-2 text-right" title="Игры">И</th>
            <th scope="col" className="hidden px-2 py-2 text-right sm:table-cell" title="Победы">В</th>
            <th scope="col" className="hidden px-2 py-2 text-right sm:table-cell" title="Ничьи">Н</th>
            <th scope="col" className="hidden px-2 py-2 text-right sm:table-cell" title="Поражения">П</th>
            <th scope="col" className="px-2 py-2 text-right" title="Разница мячей">РМ</th>
            <th scope="col" className="px-3 py-2 text-right" title="Очки">О</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const t = byId.get(r.teamId);
            if (!t) return null;
            return (
              <tr key={r.teamId} className="border-b border-line last:border-0 hover:bg-bg">
                <td className={clsx("px-3 py-2 font-semibold", i === 0 && "text-primary-strong")}>{i + 1}</td>
                <td className="px-3 py-2">
                  <span className="flex items-center gap-2">
                    <TeamCrest team={t} size={24} />
                    {t.name}
                  </span>
                </td>
                <td className="px-2 py-2 text-right tabular-nums">{r.played}</td>
                <td className="hidden px-2 py-2 text-right tabular-nums sm:table-cell">{r.won}</td>
                <td className="hidden px-2 py-2 text-right tabular-nums sm:table-cell">{r.drawn}</td>
                <td className="hidden px-2 py-2 text-right tabular-nums sm:table-cell">{r.lost}</td>
                <td className="px-2 py-2 text-right tabular-nums">{r.goalDiff > 0 ? `+${r.goalDiff}` : r.goalDiff}</td>
                <td className="px-3 py-2 text-right font-bold tabular-nums">{r.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
