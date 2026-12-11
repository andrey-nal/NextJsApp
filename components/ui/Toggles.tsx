import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; error?: string };

export function Checkbox({ label, error, className, ...rest }: Props) {
  return (
    <div>
      <label className={clsx("inline-flex cursor-pointer items-center gap-2 text-sm", rest.disabled && "cursor-not-allowed opacity-60", className)}>
        <input type="checkbox" aria-invalid={Boolean(error) || undefined} {...rest} className="h-4 w-4 accent-primary" />
        {label}
      </label>
      {error && (
        <p role="alert" className="mt-1 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function Switch({ label, className, ...rest }: Props) {
  return (
    <label className={clsx("inline-flex cursor-pointer items-center gap-3 text-sm", rest.disabled && "cursor-not-allowed opacity-60", className)}>
      <input type="checkbox" role="switch" {...rest} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative h-6 w-11 rounded-full bg-line transition-colors peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-primary after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
      />
      {label}
    </label>
  );
}
