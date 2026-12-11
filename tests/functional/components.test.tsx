import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { MatchCard } from "@/components/football/MatchCard";
import { StandingsTable } from "@/components/football/StandingsTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState, ErrorState } from "@/components/ui/Feedback";
import { Input, Select } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { Tabs } from "@/components/ui/Tabs";
import { Tooltip } from "@/components/ui/Tooltip";
import { ToastProvider, useToast } from "@/components/ui/Toast";
import { Checkbox, Switch } from "@/components/ui/Toggles";
import { dataset } from "@/lib/data";
import { computeStandings } from "@/lib/standings";

describe("Button", () => {
  it("вызывает onClick, а в состоянии loading и disabled блокируется", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Сохранить</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Сохранить" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(<Button onClick={onClick} loading>Сохранить</Button>);
    const btn = screen.getByRole("button", { name: /Сохранить/ });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-busy", "true");
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(<Button onClick={onClick} disabled>Сохранить</Button>);
    expect(screen.getByRole("button", { name: "Сохранить" })).toBeDisabled();
  });
});

describe("Input и Select", () => {
  it("связывает подпись с полем и показывает ошибку с aria-invalid", () => {
    render(<Input label="Email" error="Некорректный email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Некорректный email");
    expect(input).toHaveAccessibleDescription("Некорректный email");
  });
  it("без ошибки не помечает поле недопустимым", () => {
    render(<Input label="Имя" hint="Любое имя" />);
    expect(screen.getByLabelText("Имя")).not.toHaveAttribute("aria-invalid");
    expect(screen.getByText("Любое имя")).toBeInTheDocument();
  });
  it("Select меняет значение", async () => {
    render(<Select label="Статус" defaultValue="a" options={[{ value: "a", label: "Один" }, { value: "b", label: "Два" }]} />);
    const sel = screen.getByLabelText("Статус");
    await userEvent.selectOptions(sel, "b");
    expect(sel).toHaveValue("b");
  });
});

describe("Checkbox и Switch", () => {
  it("переключаются кликом и недоступны в disabled", async () => {
    render(
      <>
        <Checkbox label="Согласен" />
        <Switch label="Автообновление" />
        <Switch label="Заблокирован" disabled />
      </>,
    );
    const cb = screen.getByRole("checkbox", { name: "Согласен" });
    await userEvent.click(cb);
    expect(cb).toBeChecked();
    const sw = screen.getByRole("switch", { name: "Автообновление" });
    await userEvent.click(sw);
    expect(sw).toBeChecked();
    expect(screen.getByRole("switch", { name: "Заблокирован" })).toBeDisabled();
  });
});

describe("Modal", () => {
  function Host() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Открыть</button>
        <Modal open={open} title="Подтверждение" onClose={() => setOpen(false)}>Текст окна</Modal>
      </>
    );
  }
  it("открывается, получает фокус, закрывается по Escape и по кнопке и возвращает фокус", async () => {
    render(<Host />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const opener = screen.getByRole("button", { name: "Открыть" });
    await userEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "Подтверждение" });
    expect(dialog).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();

    await userEvent.click(opener);
    await userEvent.click(screen.getByRole("button", { name: "Закрыть" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Tabs", () => {
  const items = [
    { id: "a", label: "Первая", content: <p>Содержимое A</p> },
    { id: "b", label: "Вторая", content: <p>Содержимое B</p> },
  ];
  it("переключает панели кликом и стрелками", async () => {
    render(<Tabs items={items} />);
    expect(screen.getByRole("tab", { name: "Первая" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Содержимое A")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("tab", { name: "Вторая" }));
    expect(screen.getByText("Содержимое B")).toBeInTheDocument();
    expect(screen.queryByText("Содержимое A")).not.toBeInTheDocument();

    screen.getByRole("tab", { name: "Вторая" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Первая" })).toHaveAttribute("aria-selected", "true");
  });
});

describe("Pagination", () => {
  it("блокирует кнопки на границах и вызывает onChange", async () => {
    const onChange = vi.fn();
    const { rerender } = render(<Pagination page={1} pages={3} onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Назад" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Вперёд" }));
    expect(onChange).toHaveBeenCalledWith(2);
    rerender(<Pagination page={3} pages={3} onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Вперёд" })).toBeDisabled();
  });
});

describe("Toast", () => {
  function Demo() {
    const toast = useToast();
    return <button onClick={() => toast("success", "Сохранено")}>Показать</button>;
  }
  it("показывает уведомление и убирает его по таймеру", async () => {
    render(<ToastProvider duration={50}><Demo /></ToastProvider>);
    await userEvent.click(screen.getByRole("button", { name: "Показать" }));
    expect(screen.getByText("Сохранено")).toBeInTheDocument();
    await vi.waitFor(() => expect(screen.queryByText("Сохранено")).not.toBeInTheDocument());
  });
});

describe("Feedback и Badge", () => {
  it("ErrorState вызывает повтор, EmptyState показывает текст, Badge рендерит содержимое", async () => {
    const retry = vi.fn();
    render(<><ErrorState text="Сбой" onRetry={retry} /><EmptyState title="Пусто" text="Нет данных" /><Badge tone="success">Идёт</Badge></>);
    await userEvent.click(screen.getByRole("button", { name: "Повторить" }));
    expect(retry).toHaveBeenCalled();
    expect(screen.getByText("Пусто")).toBeInTheDocument();
    expect(screen.getByText("Идёт")).toBeInTheDocument();
  });
});

describe("MatchCard", () => {
  const t = (id: string) => dataset.teams.find((x) => x.id === id)!;
  it("показывает команды, счёт и статус завершённого матча", () => {
    const m = dataset.matches[0];
    render(<MatchCard match={m} home={t(m.homeId)} away={t(m.awayId)} competition="Северная лига" />);
    const card = screen.getByTestId("match-card");
    expect(within(card).getByText("Борейская Гавань")).toBeInTheDocument();
    expect(within(card).getByText("Камнеград")).toBeInTheDocument();
    expect(within(card).getByLabelText("Счёт 2 : 1")).toBeInTheDocument();
    expect(within(card).getByText("Завершён")).toBeInTheDocument();
  });
  it("для будущего матча показывает прочерк и статус «Скоро»", () => {
    const m = dataset.matches.find((x) => x.status === "upcoming")!;
    render(<MatchCard match={m} home={t(m.homeId)} away={t(m.awayId)} />);
    expect(screen.getByLabelText("Счёт - : -")).toBeInTheDocument();
    expect(screen.getByText("Скоро")).toBeInTheDocument();
  });
});

describe("StandingsTable", () => {
  it("выводит строки в порядке рассчитанной таблицы с подписью", () => {
    const rows = computeStandings(dataset.matches.filter((m) => m.competitionId === "c-nord"), dataset.teams);
    render(<StandingsTable rows={rows} teams={dataset.teams} caption="Таблица лиги" />);
    const table = screen.getByRole("table", { name: "Таблица лиги" });
    const body = within(table).getAllByRole("row").slice(1);
    expect(body).toHaveLength(dataset.teams.length);
    expect(within(body[0]).getByText("Борейская Гавань")).toBeInTheDocument();
  });
});

describe("Tooltip", () => {
  it("связывает подсказку с кнопкой через aria-describedby", () => {
    render(<Tooltip text="Добавить матч"><Button aria-label="Добавить">+</Button></Tooltip>);
    const btn = screen.getByRole("button", { name: "Добавить" });
    expect(btn).toHaveAccessibleDescription("Добавить матч");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Добавить матч");
  });
});
