"use client";

import { CalendarDays, Goal, Pencil, Plus, Trash2, Trophy, Users } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Alert, EmptyState, ErrorState, Skeleton } from "@/components/ui/Feedback";
import { Input, Select } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { Pagination, paginate } from "@/components/ui/Pagination";
import { Tabs } from "@/components/ui/Tabs";
import { Spinner } from "@/components/ui/Spinner";
import { Tooltip } from "@/components/ui/Tooltip";
import { Checkbox, Switch } from "@/components/ui/Toggles";
import { useToast } from "@/components/ui/Toast";
import { dataset } from "@/lib/data";
import { computeStandings } from "@/lib/standings";
import { goalsByRound } from "@/lib/stats";
import { GoalsChart } from "./GoalsChart";
import { MatchCard } from "./MatchCard";
import { Score } from "./Score";
import { StandingsTable } from "./StandingsTable";
import { StatCard } from "./StatCard";
import { TeamCrest } from "./TeamCrest";

const COLORS = [
  ["primary", "bg-primary"],
  ["primary-soft", "bg-primary-soft"],
  ["accent", "bg-accent"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["line", "bg-line"],
  ["panel", "bg-panel"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["danger", "bg-danger"],
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      <Card className="p-5">{children}</Card>
    </section>
  );
}

export function UiKit() {
  const toast = useToast();
  const [modal, setModal] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const teams = dataset.teams;
  const [m1, m2, m3] = [dataset.matches[0], dataset.matches[6], dataset.matches[7]];
  const t = (id: string) => teams.find((x) => x.id === id)!;
  const rows = computeStandings(dataset.matches.filter((m) => m.competitionId === "c-nord"), teams);
  const paged = paginate(dataset.matches, page, 4);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold">UI Kit</h1>
        <p className="text-sm text-muted">Компоненты AstraCore и их состояния. Значения цветов заданы в app/globals.css.</p>
      </div>

      <Section id="kit-colors" title="Цветовая тема">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {COLORS.map(([name, cls]) => (
            <li key={name} className="flex items-center gap-2 text-xs">
              <span className={`h-8 w-8 rounded-control border border-line ${cls}`} aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
        <div className="mt-5 space-y-1">
          <p className="text-2xl font-bold">Заголовок 24 / 700</p>
          <p className="text-base font-semibold">Подзаголовок 16 / 600</p>
          <p className="text-sm">Основной текст 14 / 400</p>
          <p className="text-xs text-muted">Подпись 12, приглушённый цвет</p>
        </div>
      </Section>

      <Section id="kit-buttons" title="Кнопки">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Основная</Button>
          <Button variant="secondary">Вторичная</Button>
          <Button variant="ghost">Прозрачная</Button>
          <Button variant="danger">Удалить</Button>
          <Button disabled>Отключена</Button>
          <Button
            loading={loading}
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 1500);
            }}
          >
            {loading ? "Сохранение" : "Сохранить"}
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Tooltip text="Добавить матч">
            <Button aria-label="Добавить" className="w-10 px-0"><Plus size={18} /></Button>
          </Tooltip>
          <Tooltip text="Редактировать">
            <Button variant="secondary" aria-label="Редактировать" className="w-10 px-0"><Pencil size={16} /></Button>
          </Tooltip>
          <Tooltip text="Удалить без восстановления">
            <Button variant="danger" aria-label="Удалить запись" className="w-10 px-0"><Trash2 size={16} /></Button>
          </Tooltip>
          <span className="text-xs text-muted">Кнопки-иконки с подсказками при наведении и фокусе</span>
        </div>
        <p className="mt-3 text-xs text-muted">Наведение и нажатие меняют фон кнопки, у отключённой кнопки пониженная непрозрачность, во время загрузки показан индикатор.</p>
      </Section>

      <Section id="kit-forms" title="Поля ввода и переключатели">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Обычное поле" placeholder="Название команды" />
          <Input label="Поле с ошибкой" defaultValue="ab" error="Минимум 3 символа" />
          <Input label="Отключённое поле" defaultValue="Нельзя изменить" disabled />
          <Select label="Выпадающий список" options={[{ value: "a", label: "Северная лига" }, { value: "b", label: "Кубок побережья" }]} />
          <Checkbox label="Показывать завершённые" defaultChecked />
          <Switch label="Автообновление" defaultChecked />
        </div>
      </Section>

      <Section id="kit-nav" title="Вкладки и страницы">
        <Tabs
          items={[
            { id: "all", label: "Все матчи", content: <p className="text-sm">Здесь будет полный список матчей.</p> },
            { id: "live", label: "Идут сейчас", content: <p className="text-sm">Матчи в прямом эфире.</p> },
            { id: "next", label: "Скоро", content: <p className="text-sm">Ближайшие матчи.</p> },
          ]}
        />
        <div className="mt-4">
          <ul className="mb-3 list-inside list-disc text-sm" aria-label="Матчи на странице">
            {paged.slice.map((m) => (
              <li key={m.id}>
                {t(m.homeId).name} - {t(m.awayId).name}
              </li>
            ))}
          </ul>
          <Pagination page={paged.page} pages={paged.pages} onChange={setPage} />
        </div>
      </Section>

      <Section id="kit-status" title="Статусы">
        <div className="flex flex-wrap gap-2">
          <Badge tone="success">Идёт</Badge>
          <Badge tone="warning">Скоро</Badge>
          <Badge>Завершён</Badge>
          <Badge tone="primary">Кубок</Badge>
          <Badge tone="danger">Отменён</Badge>
        </div>
      </Section>

      <Section id="kit-feedback" title="Уведомления, окна и состояния">
        <div className="grid gap-3">
          <Alert tone="info" title="Информация">Данные обновлены сегодня в 10:00.</Alert>
          <Alert tone="success" title="Готово">Импорт завершён без ошибок.</Alert>
          <Alert tone="warning" title="Внимание">Найдено 3 возможных дубля матчей.</Alert>
          <Alert tone="error" title="Ошибка">Не удалось прочитать файл источника.</Alert>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => toast("success", "Изменения сохранены")}>Показать уведомление</Button>
          <Button variant="secondary" onClick={() => setModal(true)}>Открыть окно</Button>
          <span className="inline-flex items-center gap-2 text-sm"><Spinner /> Индикатор загрузки</span>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-control border border-line"><EmptyState title="Пусто" text="Нет данных для показа." /></div>
          <div className="rounded-control border border-line"><ErrorState text="Попробуйте ещё раз." /></div>
          <div className="space-y-2 rounded-control border border-line p-4"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4" /><Skeleton className="h-16" /></div>
        </div>
        <Modal
          open={modal}
          title="Архивировать матч?"
          onClose={() => setModal(false)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setModal(false)}>Отмена</Button>
              <Button variant="danger" onClick={() => { setModal(false); toast("warning", "Матч перемещён в архив"); }}>Архивировать</Button>
            </>
          }
        >
          Матч останется в базе, но пропадёт из списков. Его можно восстановить.
        </Modal>
      </Section>

      <Section id="kit-sport" title="Спортивные компоненты">
        <div className="mb-5 flex flex-wrap items-center gap-4">
          {teams.map((x) => (
            <TeamCrest key={x.id} team={x} />
          ))}
          <Score match={m1} large />
          <Score match={m2} large />
          <Score match={m3} large />
        </div>
        <div className="mb-5 grid gap-4 sm:grid-cols-3">
          {[m1, m2, m3].map((m) => (
            <MatchCard key={m.id} match={m} home={t(m.homeId)} away={t(m.awayId)} competition="Северная лига" />
          ))}
        </div>
        <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Матчи" value={12} icon={CalendarDays} />
          <StatCard label="Команды" value={6} icon={Users} />
          <StatCard label="Соревнования" value={2} icon={Trophy} />
          <StatCard label="Голы за матч" value="2.4" icon={Goal} />
        </div>
        <StandingsTable rows={rows} teams={teams} caption="Пример турнирной таблицы" />
        <div className="mt-5">
          <GoalsChart data={goalsByRound(dataset.matches)} />
        </div>
      </Section>
    </div>
  );
}
