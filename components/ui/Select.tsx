import * as React from "react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={cn(
        "w-full rounded-sm border border-stone-light bg-white px-4 py-3 text-sm text-text outline-none",
        "focus:border-moss",
        className,
      )}
      {...props}
    />
  );
});

Select.displayName = "Select";
