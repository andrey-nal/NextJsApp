import { expect, test } from "@playwright/test";

const PAGES = ["/", "/ui-kit"];

test.describe("Адаптивность", () => {
  for (const url of PAGES) {
    test(`на ${url} нет горизонтальной прокрутки страницы`, async ({ page }) => {
      await page.goto(url);
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test("на узком экране меню открывается кнопкой и закрывается после перехода", async ({ page, isMobile }) => {
    test.skip(!isMobile, "только для мобильного профиля");
    await page.goto("/");
    await page.getByRole("button", { name: "Открыть меню" }).click();
    const nav = page.getByRole("navigation");
    await expect(nav).toBeVisible();
    await nav.getByRole("link", { name: "Матчи" }).click();
    await expect(page).toHaveURL("/matches");
    await expect(page.getByRole("button", { name: "Открыть меню" })).toBeVisible();
  });

  test("на широком экране боковое меню всегда видно", async ({ page, isMobile }) => {
    test.skip(isMobile, "только для десктопного профиля");
    await page.goto("/");
    await expect(page.getByRole("navigation")).toBeVisible();
    await expect(page.getByRole("button", { name: "Открыть меню" })).toBeHidden();
  });
});
