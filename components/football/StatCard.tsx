import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function StatCard({ label, value, icon: Icon, note }: { label: string; value: string | number; icon: LucideIcon; note?: string }) {
  return (
    <Card className="flex items-center gap-4 p-4" data-testid="stat-card">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-primary-soft text-primary-strong">
        <Icon size={22} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="text-2xl font-bold tabular-nums">{value}</p>
        {note && <p className="text-xs text-muted">{note}</p>}
      </div>
    </Card>
  );
}
