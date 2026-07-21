"use client";

import { Magnetic } from "@/components/animations/magnetic";
import { CursorTarget } from "@/components/cursor/cursor-target";
import { scrollToHash } from "@/components/providers/smooth-scroll-provider";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function MagneticButton({
  children,
  variant = "solid",
  href,
  onClick,
  type = "button",
  className,
  cursorLabel = "Open",
  showArrow = true,
}: {
  children: React.ReactNode;
  variant?: "solid" | "outline";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  cursorLabel?: "View" | "Open" | "Explore" | "Play" | "";
  showArrow?: boolean;
}) {
  const classes = cn(
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full border px-8 py-4 text-[13px] font-medium uppercase tracking-[0.15em] transition-colors duration-500",
    variant === "solid"
      ? "border-ink bg-ink text-paper hover:bg-transparent hover:text-ink"
      : "border-ink/30 bg-transparent text-ink hover:border-ink",
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
      )}
    </>
  );

  const isHash = href?.startsWith("#");

  const content = href ? (
    <a
      href={href}
      onClick={(e) => {
        if (isHash) {
          e.preventDefault();
          scrollToHash(href);
        }
        onClick?.();
      }}
      className={classes}
    >
      {inner}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );

  return (
    <CursorTarget label={cursorLabel}>
      <Magnetic strength={0.35}>{content}</Magnetic>
    </CursorTarget>
  );
}
