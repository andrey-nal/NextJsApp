import { expect, test } from "@playwright/test";

test.describe("UI Kit", () => {
  test("страница содержит все группы компонентов", async ({ page }) => {
    await page.goto("/ui-kit");
    await expect(page.getByRole("heading", { name: "UI Kit", level: 1 })).toBeVisible();
    for (const name of ["Цветовая тема", "Кнопки", "Поля ввода и переключатели", "Вкладки и страницы", "Статусы", "Уведомления, окна и состояния", "Спортивные компоненты"]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
  });

  test("модальное окно открывается и закрывается по Escape", async ({ page }) => {
    await page.goto("/ui-kit");
    await page.getByRole("button", { name: "Открыть окно" }).click();
    await expect(page.getByRole("dialog", { name: "Архивировать матч?" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("подтверждение в окне показывает уведомление", async ({ page }) => {
    await page.goto("/ui-kit");
    await page.getByRole("button", { name: "Открыть окно" }).click();
    await page.getByRole("button", { name: "Архивировать" }).click();
    await expect(page.getByText("Матч перемещён в архив")).toBeVisible();
  });

  test("вкладки переключаются, кнопка сохранения показывает загрузку", async ({ page }) => {
    await page.goto("/ui-kit");
    await page.getByRole("tab", { name: "Скоро" }).click();
    await expect(page.getByText("Ближайшие матчи.")).toBeVisible();
    await page.getByRole("button", { name: "Сохранить" }).click();
    await expect(page.getByRole("button", { name: /Сохранение/ })).toBeDisabled();
  });

  test("подсказка кнопки-иконки появляется при фокусе с клавиатуры", async ({ page }) => {
    await page.goto("/ui-kit");
    const btn = page.getByRole("button", { name: "Редактировать" });
    await btn.focus();
    await expect(page.getByRole("tooltip").filter({ hasText: "Редактировать" })).toBeVisible();
  });
});
