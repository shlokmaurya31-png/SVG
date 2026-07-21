"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export function FloatingInput({
  label,
  type = "text",
  as = "input",
  light = false,
  required = false,
  defaultValue = "",
}: {
  label: string;
  type?: string;
  as?: "input" | "textarea";
  light?: boolean;
  required?: boolean;
  defaultValue?: string;
}) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const Tag = as;

  return (
    <div
      className={cn(
        "relative border-b pb-3 transition-colors",
        light ? "border-paper/25 focus-within:border-paper" : "border-ink/20 focus-within:border-ink"
      )}
    >
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-0 origin-left transition-all duration-300",
          active
            ? cn("top-0 -translate-y-5 text-[11px] uppercase tracking-[0.15em]", light ? "text-paper/50" : "text-ink/50")
            : cn("top-2 text-lg", light ? "text-paper/40" : "text-ink/40")
        )}
      >
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? 3 : undefined}
        required={required}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          "w-full resize-none bg-transparent pt-6 text-lg outline-none",
          light ? "text-paper" : "text-ink"
        )}
      />
    </div>
  );
}
