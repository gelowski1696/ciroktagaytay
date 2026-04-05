import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "min-h-32 w-full rounded-sm border border-stone-light bg-white px-4 py-3 text-sm text-text outline-none",
        "placeholder:text-stone focus:border-moss",
        className,
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";
