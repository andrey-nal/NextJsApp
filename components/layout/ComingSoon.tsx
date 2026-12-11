import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Feedback";

/** Раздел из меню, функция которого ещё не реализована. Явно показывает это пользователю. */
export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-4 text-2xl font-bold">{title}</h1>
      <Card className="p-5">
        <Alert tone="info" title="Раздел в разработке">
          {text}
        </Alert>
      </Card>
    </div>
  );
}
