import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-pill border text-label transition-[background-color,border-color,color,box-shadow] duration-200 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "border-ink bg-ink text-ground hover:bg-ink/90",
        blue: "border-blue bg-blue text-on-blue hover:bg-blue/90",
        secondary: "border-line-strong bg-transparent text-ink hover:border-ink hover:bg-surface",
        outline: "border-line-strong bg-transparent text-ink hover:border-ink hover:bg-surface",
        ghost: "border-transparent bg-transparent text-ink hover:bg-surface",
      },
      size: {
        m: "h-11 px-5",
        l: "h-13 px-6",
      },
    },
    defaultVariants: { variant: "primary", size: "m" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "BrandButton";

export { buttonVariants };
