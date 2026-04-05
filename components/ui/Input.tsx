import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-sm border border-stone-light bg-white px-4 py-3 text-sm text-text outline-none",
        "placeholder:text-stone focus:border-moss",
        className,
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
