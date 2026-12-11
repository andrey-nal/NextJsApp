import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Dashboard } from "@/components/football/Dashboard";
import { dataset } from "@/lib/data";

describe("Dashboard: главная страница", () => {
  it("показывает показатели, блоки матчей, таблицу, график и ссылки на разделы", () => {
    render(<Dashboard dataset={dataset} />);
    const stats = screen.getAllByTestId("stat-card");
    expect(stats).toHaveLength(4);
    expect(within(stats[0]).getByText("12")).toBeInTheDocument();
    expect(screen.getByText("Ближайшие матчи")).toBeInTheDocument();
    expect(screen.getByText("Последние результаты")).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Турнирная таблица" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Голы по турам/ })).toBeInTheDocument();
    for (const [name, href] of [["Матчи", "/matches"], ["Соревнования", "/competitions"], ["Команды", "/teams"], ["Импорт данных", "/import"]]) {
      const links = screen.getAllByRole("link", { name }).filter((l) => l.getAttribute("href") === href);
      expect(links.length, `ссылка ${name}`).toBeGreaterThan(0);
    }
  });

  it("поиск по тексту сужает список, а «Сбросить фильтры» возвращает всё", async () => {
    render(<Dashboard dataset={dataset} />);
    const before = screen.getAllByTestId("match-card").length;
    await userEvent.type(screen.getByLabelText("Поиск по команде или городу"), "Лукоморье");
    const after = screen.getAllByTestId("match-card");
    expect(after.length).toBeLessThanOrEqual(before);
    after.forEach((c) => expect(c.textContent).toMatch(/Лукоморье/));
    await userEvent.click(screen.getByRole("button", { name: "Сбросить фильтры" }));
    expect(screen.getAllByTestId("match-card")).toHaveLength(before);
    expect(screen.queryByRole("button", { name: "Сбросить фильтры" })).not.toBeInTheDocument();
  });

  it("фильтр по статусу «Идёт» оставляет только матч в прямом эфире и пустой блок результатов", async () => {
    render(<Dashboard dataset={dataset} />);
    await userEvent.selectOptions(screen.getByLabelText("Статус"), "live");
    const cards = screen.getAllByTestId("match-card");
    expect(cards).toHaveLength(1);
    expect(within(cards[0]).getByText("Идёт")).toBeInTheDocument();
    expect(screen.getByLabelText("Последние результаты")).toHaveTextContent("Ничего не найдено");
  });

  it("фильтр по соревнованию работает вместе с поиском", async () => {
    render(<Dashboard dataset={dataset} />);
    await userEvent.selectOptions(screen.getByLabelText("Соревнование"), "c-cup");
    screen.getAllByTestId("match-card").forEach((c) => expect(c.textContent).toMatch(/Кубок побережья/));
    await userEvent.type(screen.getByLabelText("Поиск по команде или городу"), "нет такой команды");
    expect(screen.queryAllByTestId("match-card")).toHaveLength(0);
  });

  it("состояние loading показывает скелетоны вместо данных", () => {
    render(<Dashboard dataset={dataset} state="loading" />);
    expect(screen.getByLabelText("Данные загружаются")).toHaveAttribute("aria-busy", "true");
    expect(screen.queryByTestId("stat-card")).not.toBeInTheDocument();
  });

  it("состояние error показывает сообщение, а «Повторить» возвращает данные", async () => {
    render(<Dashboard dataset={dataset} state="error" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Не удалось загрузить данные");
    await userEvent.click(screen.getByRole("button", { name: "Повторить" }));
    expect(screen.getAllByTestId("stat-card")).toHaveLength(4);
  });

  it("состояние empty показывает подсказку и ссылку на импорт", () => {
    render(<Dashboard dataset={dataset} state="empty" />);
    expect(screen.getByText("В базе пока нет матчей")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Перейти к импорту" })).toHaveAttribute("href", "/import");
    expect(screen.queryByTestId("match-card")).not.toBeInTheDocument();
  });
});
