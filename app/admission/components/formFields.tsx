import type { ReactNode } from "react";
import clsx from "clsx";

export const inputClass =
  "w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-xs font-medium text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10";

export const inputErrorClass = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

export function Field({ label, error, hint, className, children }: FieldProps) {
  return (
    <label className={clsx("flex flex-col gap-2", className)}>
      <span className="text-[13px] font-extrabold text-ink">{label}</span>
      {children}
      {hint && !error && <span className="text-[10px] font-medium text-ink-soft">{hint}</span>}
      {error && (
        <span role="alert" className="text-[10px] font-bold text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}