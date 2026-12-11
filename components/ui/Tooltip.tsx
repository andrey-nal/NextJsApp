import { useId } from "react";
import type { ReactElement, ReactNode } from "react";
import { cloneElement } from "react";

/**
 * Подсказка по наведению и фокусу. Текст связан с элементом через aria-describedby,
 * поэтому доступен и с клавиатуры, и для программ экранного чтения.
 */
export function Tooltip({ text, children }: { text: ReactNode; children: ReactElement<{ "aria-describedby"?: string }> }) {
  const id = useId();
  return (
    <span className="group relative inline-flex">
      {cloneElement(children, { "aria-describedby": id })}
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-56 -translate-x-1/2 rounded-control bg-ink px-2.5 py-1.5 text-xs text-white opacity-0 shadow-pop transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
