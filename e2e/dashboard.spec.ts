import { expect, test } from "@playwright/test";

test.describe("Главная страница", () => {
  test("показывает показатели, матчи, таблицу и график", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Обзор" })).toBeVisible();
    await expect(page.getByTestId("stat-card")).toHaveCount(4);
    await expect(page.getByText("Ближайшие матчи")).toBeVisible();
    await expect(page.getByText("Последние результаты")).toBeVisible();
    await expect(page.getByRole("table", { name: "Турнирная таблица" })).toBeVisible();
    await expect(page.getByRole("img", { name: /Голы по турам/ })).toBeVisible();
  });

  test("ссылки быстрых переходов открывают разделы", async ({ page }) => {
    const sections = [
      ["Матчи", "/matches", "Матчи"],
      ["Соревнования", "/competitions", "Соревнования"],
      ["Команды", "/teams", "Команды"],
      ["Импорт данных", "/import", "Импорт данных"],
    ] as const;
    for (const [label, url, heading] of sections) {
      await page.goto("/");
      await page.getByRole("region", { name: "Быстрые переходы" }).getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(url);
      await expect(page.getByRole("heading", { name: heading, level: 1 })).toBeVisible();
      await expect(page.getByText("Раздел в разработке")).toBeVisible();
    }
  });

  test("поиск и фильтры сужают список и сбрасываются", async ({ page }) => {
    await page.goto("/");
    const cards = page.getByTestId("match-card");
    const total = await cards.count();
    await page.getByLabel("Статус").selectOption("live");
    await expect(cards).toHaveCount(1);
    await page.getByRole("button", { name: "Сбросить фильтры" }).click();
    await expect(cards).toHaveCount(total);

    await page.getByLabel("Поиск по команде или городу").fill("нет такой команды");
    await expect(cards).toHaveCount(0);
    await expect(page.getByText("Ничего не найдено").first()).toBeVisible();
  });

  test("состояние ошибки: сообщение и повтор", async ({ page }) => {
    await page.goto("/?state=error");
    // У Next.js есть собственный служебный alert (анонс маршрута), поэтому ищем по тексту.
    await expect(page.getByRole("alert").filter({ hasText: "Не удалось загрузить данные" })).toBeVisible();
    await page.getByRole("button", { name: "Повторить" }).click();
    await expect(page.getByTestId("stat-card")).toHaveCount(4);
  });

  test("состояние загрузки и пустое состояние", async ({ page }) => {
    await page.goto("/?state=loading");
    await expect(page.getByLabel("Данные загружаются")).toBeVisible();
    await page.goto("/?state=empty");
    await expect(page.getByText("В базе пока нет матчей")).toBeVisible();
    await page.getByRole("link", { name: "Перейти к импорту" }).click();
    await expect(page).toHaveURL("/import");
  });

  test("боковое меню подсвечивает текущий раздел", async ({ page, isMobile }) => {
    test.skip(isMobile, "на мобильном меню скрыто за кнопкой");
    await page.goto("/teams");
    await expect(page.getByRole("link", { name: "Команды", exact: true })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("link", { name: "Обзор" })).not.toHaveAttribute("aria-current", "page");
  });
});
