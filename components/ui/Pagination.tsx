import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button";

export function paginate<T>(items: T[], page: number, size: number): { slice: T[]; pages: number; page: number } {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const p = Math.min(Math.max(1, page), pages);
  return { slice: items.slice((p - 1) * size, p * size), pages, page: p };
}

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  return (
    <nav aria-label="Страницы" className="flex items-center justify-end gap-2 text-sm">
      <Button variant="secondary" aria-label="Назад" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft size={16} />
      </Button>
      <span aria-live="polite">
        {page} из {pages}
      </span>
      <Button variant="secondary" aria-label="Вперёд" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        <ChevronRight size={16} />
      </Button>
    </nav>
  );
}
