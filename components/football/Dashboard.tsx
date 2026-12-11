"use client";

import { CalendarDays, Database, Goal, Search, Trophy, Users } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState, ErrorState, Skeleton } from "@/components/ui/Feedback";
import { Input, Select } from "@/components/ui/Field";
import { filterMatches, sortByKickoff, type MatchFilter } from "@/lib/matches";
import { computeStandings } from "@/lib/standings";
import { goalsByRound, summarize } from "@/lib/stats";
import type { Dataset } from "@/lib/types";
import { GoalsChart } from "./GoalsChart";
import { MatchCard } from "./MatchCard";
import { StandingsTable } from "./StandingsTable";
import { StatCard } from "./StatCard";

export type DashboardState = "ready" | "loading" | "error" | "empty";

const STATUS_OPTIONS = [
  { value: "all", label: "Все статусы" },
  { value: "live", label: "Идёт" },
  { value: "upcoming", label: "Скоро" },
  { value: "finished", label: "Завершён" },
];

const SHORTCUTS = [
  { href: "/matches", label: "Матчи", icon: CalendarDays },
  { href: "/competitions", label: "Соревнования", icon: Trophy },
  { href: "/teams", label: "Команды", icon: Users },
  { href: "/import", label: "Импорт данных", icon: Database },
];

export function Dashboard({ dataset, state: initial = "ready" }: { dataset: Dataset; state?: DashboardState }) {
  const [state, setState] = useState<DashboardState>(initial);
  const [filter, setFilter] = useState<MatchFilter>({ status: "all", competitionId: "all", query: "" });

  const data: Dataset = useMemo(() => (state === "empty" ? { ...dataset, matches: [] } : dataset), [state, dataset]);
  const teamsById = useMemo(() => new Map(data.teams.map((t) => [t.id, t])), [data.teams]);
  const compName = useMemo(() => new Map(data.competitions.map((c) => [c.id, c.name])), [data.competitions]);
  const summary = summarize(data);

  const visible = useMemo(() => sortByKickoff(filterMatches(data.matches, data.teams, filter), "desc"), [data, filter]);
  const live = visible.filter((m) => m.status === "live" || m.status === "upcoming").reverse();
  const results = visible.filter((m) => m.status === "finished");
  const leagueId = data.competitions[0]?.id;
  const standings = useMemo(
    () => computeStandings(data.matches.filter((m) => m.competitionId === leagueId), data.teams),
    [data, leagueId],
  );

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Обзор</h1>
        <p className="text-sm text-muted">Матчи, таблица и ключевые показатели по тестовым данным.</p>
      </div>

      {state === "loading" && (
        <div aria-busy="true" aria-label="Данные загружаются" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
          <Skeleton className="h-64 sm:col-span-2" />
          <Skeleton className="h-64 sm:col-span-2" />
        </div>
      )}

      {state === "error" && (
        <Card>
          <ErrorState text="Сервер данных не отвечает. Проверьте соединение и повторите попытку." onRetry={() => setState("ready")} />
        </Card>
      )}

      {(state === "ready" || state === "empty") && (
        <>
          <section aria-label="Быстрые переходы" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {SHORTCUTS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 rounded-control border border-line bg-surface px-4 py-3 text-sm font-medium shadow-card hover:border-primary"
              >
                <Icon size={18} className="text-primary" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </section>

          <section aria-label="Ключевые показатели" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Матчи в базе" value={summary.matches} icon={CalendarDays} />
            <StatCard label="Команды" value={summary.teams} icon={Users} />
            <StatCard label="Соревнования" value={summary.competitions} icon={Trophy} />
            <StatCard label="Сезоны" value={summary.seasons} icon={Goal} note={`Голов за матч: ${summary.goalsPerMatch}`} />
          </section>

          <Card className="p-4">
            <form role="search" aria-label="Поиск и фильтры матчей" className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <Input
                  label="Поиск по команде или городу"
                  type="search"
                  placeholder="Например, Борей"
                  value={filter.query}
                  onChange={(e) => setFilter({ ...filter, query: e.target.value })}
                  className="pl-9"
                />
                <Search size={16} className="pointer-events-none absolute bottom-3 left-3 text-muted" aria-hidden="true" />
              </div>
              <Select
                label="Статус"
                value={filter.status}
                onChange={(e) => setFilter({ ...filter, status: e.target.value as MatchFilter["status"] })}
                options={STATUS_OPTIONS}
              />
              <Select
                label="Соревнование"
                value={filter.competitionId}
                onChange={(e) => setFilter({ ...filter, competitionId: e.target.value })}
                options={[{ value: "all", label: "Все" }, ...data.competitions.map((c) => ({ value: c.id, label: c.name }))]}
              />
            </form>
            {(filter.query || filter.status !== "all" || filter.competitionId !== "all") && (
              <div className="mt-3 flex justify-end">
                <Button variant="ghost" onClick={() => setFilter({ status: "all", competitionId: "all", query: "" })}>
                  Сбросить фильтры
                </Button>
              </div>
            )}
          </Card>

          {data.matches.length === 0 ? (
            <Card>
              <EmptyState
                title="В базе пока нет матчей"
                text="Импортируйте данные из внешнего источника, чтобы увидеть аналитику."
                action={
                  <Link href="/import" className="text-sm font-semibold text-primary-strong hover:underline">
                    Перейти к импорту
                  </Link>
                }
              />
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader title="Ближайшие матчи" action={<Link href="/matches" className="text-sm text-primary-strong hover:underline">Все матчи</Link>} />
                <div className="grid gap-3 p-4" aria-label="Ближайшие матчи">
                  {live.length === 0 ? (
                    <EmptyState title="Ничего не найдено" text="Измените условия поиска." />
                  ) : (
                    live.slice(0, 3).map((m) => (
                      <MatchCard key={m.id} match={m} home={teamsById.get(m.homeId)!} away={teamsById.get(m.awayId)!} competition={compName.get(m.competitionId)} />
                    ))
                  )}
                </div>
              </Card>
              <Card>
                <CardHeader title="Последние результаты" />
                <div className="grid gap-3 p-4" aria-label="Последние результаты">
                  {results.length === 0 ? (
                    <EmptyState title="Ничего не найдено" text="Измените условия поиска." />
                  ) : (
                    results.slice(0, 3).map((m) => (
                      <MatchCard key={m.id} match={m} home={teamsById.get(m.homeId)!} away={teamsById.get(m.awayId)!} competition={compName.get(m.competitionId)} />
                    ))
                  )}
                </div>
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader title={`Таблица: ${compName.get(leagueId ?? "") ?? ""}`} action={<Link href="/competitions" className="text-sm text-primary-strong hover:underline">Соревнования</Link>} />
                <StandingsTable rows={standings} teams={data.teams} caption="Турнирная таблица" />
              </Card>
              <Card className="lg:col-span-2">
                <CardHeader title="Голы по турам" />
                <div className="p-5">
                  <GoalsChart data={goalsByRound(data.matches)} />
                </div>
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  );
}
