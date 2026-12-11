import type { GoalsByRound } from "@/lib/stats";

/** Простая столбчатая диаграмма на div: без внешних библиотек графиков. */
export function GoalsChart({ data }: { data: GoalsByRound[] }) {
  const max = Math.max(1, ...data.map((d) => d.goals));
  return (
    <figure>
      <div className="flex h-40 items-end gap-3" role="img" aria-label={`Голы по турам: ${data.map((d) => `тур ${d.round} - ${d.goals}`).join(", ")}`}>
        {data.map((d) => (
          <div key={d.round} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="text-xs font-semibold tabular-nums">{d.goals}</span>
            <div className="w-full max-w-12 rounded-t-md bg-primary" style={{ height: `${(d.goals / max) * 100}%`, minHeight: 4 }} />
            <span className="text-xs text-muted">Тур {d.round}</span>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">Суммарные голы по турам среди завершённых матчей</figcaption>
    </figure>
  );
}
