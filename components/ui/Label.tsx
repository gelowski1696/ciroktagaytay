import * as React from "react";
import { cn } from "@/lib/utils";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "font-body text-[0.7rem] font-medium tracking-[0.25em] uppercase text-text-muted",
        className,
      )}
      {...props}
    />
  );
}
