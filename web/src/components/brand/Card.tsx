import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva("rounded-22 border border-line", {
  variants: {
    variant: {
      default: "bg-surface-raised text-ink shadow-card",
      surface: "bg-surface text-ink shadow-none",
      blue: "rounded-28 border-blue bg-blue text-on-blue shadow-none",
      dark: "rounded-28 border-dark-band bg-dark-band text-dark-band-ink shadow-none",
      mint: "border-mint bg-mint-soft text-ink shadow-none",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface CardProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

export function Card({ className, variant, ...props }: CardProps) {
  return <div className={cn(cardVariants({ variant }), className)} {...props} />;
}

export { cardVariants };
