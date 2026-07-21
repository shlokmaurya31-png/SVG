"use client";

import { useCursor, type CursorLabel } from "./cursor-context";

export function CursorTarget({
  label,
  children,
  className,
  as: Tag = "div",
}: {
  label: CursorLabel;
  children: React.ReactNode;
  className?: string;
  as?: "div" | "span";
}) {
  const { setLabel } = useCursor();
  return (
    <Tag
      className={className}
      onMouseEnter={() => setLabel(label)}
      onMouseLeave={() => setLabel("")}
    >
      {children}
    </Tag>
  );
}
