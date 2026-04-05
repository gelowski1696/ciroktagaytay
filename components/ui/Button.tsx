import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function buttonVariants({
  variant = "primary",
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-sm border px-5 py-3 text-sm font-medium tracking-[0.08em] uppercase",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
    variant === "primary" &&
      "border-moss bg-moss text-cream hover:border-moss-light hover:bg-moss-light",
    variant === "secondary" &&
      "border-stone-light bg-white text-text hover:border-moss hover:text-moss",
    variant === "ghost" &&
      "border-transparent bg-transparent px-0 py-0 text-text hover:text-moss",
    className,
  );
}

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonVariants({ variant, className })} {...props} />;
}
