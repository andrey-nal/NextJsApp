import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { UiKit } from "@/components/football/UiKit";
import { ToastProvider } from "@/components/ui/Toast";

describe("UI Kit", () => {
  it("показывает все группы компонентов", () => {
    render(<ToastProvider><UiKit /></ToastProvider>);
    for (const name of ["Цветовая тема", "Кнопки", "Поля ввода и переключатели", "Вкладки и страницы", "Статусы", "Уведомления, окна и состояния", "Спортивные компоненты"]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
    expect(screen.getAllByTestId("match-card").length).toBeGreaterThanOrEqual(3);
  });

  it("показывает уведомление и модальное окно по кнопкам", async () => {
    render(<ToastProvider><UiKit /></ToastProvider>);
    await userEvent.click(screen.getByRole("button", { name: "Показать уведомление" }));
    expect(screen.getByText("Изменения сохранены")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Открыть окно" }));
    expect(screen.getByRole("dialog", { name: "Архивировать матч?" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Отмена" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("кнопка «Сохранить» переходит в состояние загрузки", async () => {
    render(<ToastProvider><UiKit /></ToastProvider>);
    await userEvent.click(screen.getByRole("button", { name: "Сохранить" }));
    expect(screen.getByRole("button", { name: /Сохранение/ })).toBeDisabled();
  });
});
