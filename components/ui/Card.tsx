import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-sm border border-stone-light bg-white transition-all duration-300 hover:-translate-y-1",
        className,
      )}
    >
      {children}
    </div>
  );
}
