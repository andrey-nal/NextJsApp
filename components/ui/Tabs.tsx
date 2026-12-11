"use client";

import clsx from "clsx";
import { useId, useState } from "react";
import type { ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({ items, initial }: { items: TabItem[]; initial?: string }) {
  const base = useId();
  const [active, setActive] = useState(initial ?? items[0]?.id);
  const current = items.find((i) => i.id === active) ?? items[0];

  function onKey(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setActive(items[next].id);
    document.getElementById(`${base}-tab-${items[next].id}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" className="flex gap-1 border-b border-line">
        {items.map((t, i) => {
          const selected = t.id === current.id;
          return (
            <button
              key={t.id}
              id={`${base}-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={clsx(
                "-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors",
                selected ? "border-primary text-primary-strong" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div id={`${base}-panel-${current.id}`} role="tabpanel" aria-labelledby={`${base}-tab-${current.id}`} className="pt-4">
        {current.content}
      </div>
    </div>
  );
}
