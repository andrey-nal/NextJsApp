import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AppShell, isActive, NAV } from "@/components/layout/AppShell";
import { ComingSoon } from "@/components/layout/ComingSoon";

let path = "/matches";
vi.mock("next/navigation", () => ({ usePathname: () => path, useRouter: () => ({ push: vi.fn() }) }));

describe("isActive", () => {
  it("корень активен только на главной, остальные разделы и вложенные пути", () => {
    expect(isActive("/", "/")).toBe(true);
    expect(isActive("/matches", "/")).toBe(false);
    expect(isActive("/matches/5", "/matches")).toBe(true);
    expect(isActive("/matchesx", "/matches")).toBe(false);
  });
});

describe("AppShell", () => {
  it("содержит все пункты меню, помечает текущую страницу и профиль администратора", () => {
    path = "/matches";
    render(<AppShell>содержимое</AppShell>);
    const nav = screen.getByRole("navigation");
    for (const item of NAV) expect(nav).toHaveTextContent(item.label);
    expect(screen.getByRole("link", { name: "Матчи" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Обзор" })).not.toHaveAttribute("aria-current");
    expect(screen.getByText("admin@astracore.test")).toBeInTheDocument();
    expect(screen.getByText("содержимое")).toBeInTheDocument();
  });

  it("кнопка меню для мобильного экрана переключает aria-expanded", async () => {
    render(<AppShell>x</AppShell>);
    const burger = screen.getByRole("button", { name: "Открыть меню" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(burger);
    expect(screen.getByRole("button", { name: "Закрыть меню", expanded: true })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Закрыть меню", expanded: true })).toHaveAttribute("aria-controls", "sidebar");
  });
});

describe("ComingSoon", () => {
  it("явно сообщает, что раздел не реализован", () => {
    render(<ComingSoon title="Импорт данных" text="Скоро." />);
    expect(screen.getByRole("heading", { name: "Импорт данных" })).toBeInTheDocument();
    expect(screen.getByText("Раздел в разработке")).toBeInTheDocument();
  });
});
