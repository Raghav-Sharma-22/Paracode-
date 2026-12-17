"use client";

/**
 * @fileoverview Accessible number stepper for block parameters
 *
 * Large − / + buttons so children (including motor-impaired users)
 * can change numbers without typing. Stops pointer events so dnd-kit
 * does not start a drag when clicking the controls.
 */

import { cn } from "@/lib/utils";

interface AccessibleNumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  className?: string;
}

export function AccessibleNumberInput({
  value,
  onChange,
  min = 0,
  max = 99,
  label,
  className,
}: AccessibleNumberInputProps) {
  const decrease = () => {
    if (value > min) onChange(value - 1);
  };

  const increase = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md overflow-hidden",
        "bg-white/95 dark:bg-slate-100 text-slate-900",
        "ring-1 ring-white/40 shadow-sm",
        className,
      )}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={decrease}
        disabled={value <= min}
        aria-label={`Decrease ${label}`}
        className={cn(
          "px-2.5 py-1.5 font-bold text-base leading-none",
          "hover:bg-slate-200 active:bg-slate-300 transition-colors",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        )}
      >
        −
      </button>

      <span
        className="min-w-[2rem] px-1 text-center font-mono font-bold text-sm tabular-nums"
        aria-live="polite"
        aria-atomic="true"
      >
        {value}
      </span>

      <button
        type="button"
        onClick={increase}
        disabled={value >= max}
        aria-label={`Increase ${label}`}
        className={cn(
          "px-2.5 py-1.5 font-bold text-base leading-none",
          "hover:bg-slate-200 active:bg-slate-300 transition-colors",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        )}
      >
        +
      </button>
    </div>
  );
}