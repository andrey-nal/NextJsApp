"use client";

import clsx from "clsx";
import { BarChart3, CalendarDays, Database, Home, Menu, Settings, Shield, Trophy, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";

export const NAV = [
  { href: "/", label: "Обзор", icon: Home },
  { href: "/matches", label: "Матчи", icon: CalendarDays },
  { href: "/competitions", label: "Соревнования", icon: Trophy },
  { href: "/teams", label: "Команды", icon: Users },
  { href: "/statistics", label: "Статистика", icon: BarChart3 },
  { href: "/import", label: "Импорт данных", icon: Database },
  { href: "/settings", label: "Настройки", icon: Settings },
] as const;

export function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <aside
        id="sidebar"
        aria-label="Основное меню"
        className={clsx(
          "fixed inset-y-0 left-0 z-40 w-60 border-r border-line bg-surface p-4 transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-6 flex items-center gap-2 px-2 text-lg font-bold">
          <Shield className="text-primary" aria-hidden="true" />
          AstraCore
        </div>
        <nav>
          <ul className="flex flex-col gap-1">
            {NAV.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={clsx(
                      "flex items-center gap-3 rounded-control px-3 py-2 text-sm font-medium transition-colors",
                      active ? "bg-primary-soft text-primary-strong" : "text-ink hover:bg-panel",
                    )}
                  >
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href="/ui-kit" className="mt-6 block rounded-control px-3 py-2 text-xs text-muted hover:bg-panel">
          UI Kit
        </Link>
      </aside>

      {open && <button type="button" aria-label="Закрыть меню" className="fixed inset-0 z-30 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-control p-2 hover:bg-panel lg:hidden"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              aria-controls="sidebar"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="font-semibold">Футбольная аналитика</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-muted sm:inline">admin@astracore.test</span>
            <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
              АД
            </span>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
