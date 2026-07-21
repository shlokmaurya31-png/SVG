import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  light = false,
  className,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className={cn("h-px w-12", light ? "bg-paper/30" : "bg-ink/30")} />
      <span
        className={cn(
          "text-[11px] font-medium uppercase tracking-[0.25em]",
          light ? "text-paper/50" : "text-ink/50"
        )}
      >
        {children}
      </span>
    </div>
  );
}
