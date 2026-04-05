import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-stone-light bg-white/80 px-3 py-1 text-[0.7rem] font-medium tracking-[0.2em] uppercase text-text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
