"use client";

import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";
import { Alert } from "./Feedback";

type Tone = "info" | "success" | "warning" | "error";
interface ToastItem {
  id: number;
  tone: Tone;
  text: string;
}

const Ctx = createContext<(tone: Tone, text: string) => void>(() => {});

export function useToast() {
  return useContext(Ctx);
}

export function ToastProvider({ children, duration = 4000 }: { children: ReactNode; duration?: number }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback(
    (tone: Tone, text: string) => {
      const id = Date.now() + Math.random();
      setItems((cur) => [...cur, { id, tone, text }]);
      setTimeout(() => setItems((cur) => cur.filter((i) => i.id !== id)), duration);
    },
    [duration],
  );

  return (
    <Ctx.Provider value={push}>
      {children}
      <div aria-live="polite" className="fixed bottom-4 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        {items.map((i) => (
          <Alert key={i.id} tone={i.tone}>
            {i.text}
          </Alert>
        ))}
      </div>
    </Ctx.Provider>
  );
}
