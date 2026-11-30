import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/*
 * Buttons stay quiet: a solid fill with a slightly darker bottom edge, so they
 * read as pressable without shouting. Orange always carries ink text.
 */
const variants = {
  primary:
    "bg-beaver text-ink shadow-[inset_0_-3px_0_var(--color-beaver-dark)] hover:bg-[#f47f30]",
  secondary:
    "bg-paper text-ink ring-1 ring-line ring-inset hover:bg-mist hover:ring-ink/25",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonVariants({
  variant = "primary",
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
} = {}) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-display text-[1.0625rem] font-medium",
    "transition-colors duration-150",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className,
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, className })}
      {...props}
    />
  );
}
