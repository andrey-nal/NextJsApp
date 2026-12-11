import { ToastProvider } from "@/components/ui/Toast";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <main className="p-4 sm:p-6">{children}</main>
    </ToastProvider>
  );
}
