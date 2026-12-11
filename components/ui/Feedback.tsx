import clsx from "clsx";
import { AlertTriangle, CheckCircle2, Info, Inbox, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";

type AlertTone = "info" | "success" | "warning" | "error";

const alertStyle: Record<AlertTone, { box: string; Icon: typeof Info }> = {
  info: { box: "bg-primary-soft text-primary-strong", Icon: Info },
  success: { box: "bg-success-soft text-success", Icon: CheckCircle2 },
  warning: { box: "bg-warning-soft text-warning", Icon: AlertTriangle },
  error: { box: "bg-danger-soft text-danger", Icon: XCircle },
};

export function Alert({ tone = "info", title, children }: { tone?: AlertTone; title?: string; children?: ReactNode }) {
  const { box, Icon } = alertStyle[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={clsx("flex gap-3 rounded-control px-4 py-3 text-sm", box)}>
      <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className={title ? "mt-0.5" : undefined}>{children}</div>}
      </div>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={clsx("rounded-control bg-panel", className)} style={{ animation: "pulse-soft 1.4s ease-in-out infinite" }} />;
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
      <Inbox size={32} className="text-muted" aria-hidden="true" />
      <p className="font-semibold">{title}</p>
      {text && <p className="max-w-sm text-sm text-muted">{text}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ title = "Не удалось загрузить данные", text, onRetry }: { title?: string; text?: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-2 px-6 py-10 text-center">
      <XCircle size={32} className="text-danger" aria-hidden="true" />
      <p className="font-semibold">{title}</p>
      {text && <p className="max-w-sm text-sm text-muted">{text}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Повторить
        </Button>
      )}
    </div>
  );
}
