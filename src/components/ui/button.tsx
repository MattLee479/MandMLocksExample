import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-heading font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:shadow-panel-2 hover:-translate-y-0.5",
        amber: "bg-signal-amber text-graphite hover:shadow-panel-2 hover:-translate-y-0.5",
        outline: "border border-steel-blue text-steel-blue bg-transparent hover:bg-steel-blue/5",
        "outline-dark": "border border-primary text-primary bg-transparent hover:bg-primary/5",
        secondary: "bg-secondary text-secondary-foreground hover:bg-warm-stone",
        ghost: "hover:bg-accent/10 hover:text-accent-foreground",
        link: "text-steel-blue underline-offset-4 hover:underline",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      },
      size: {
        default: "h-[52px] px-6 text-[15px] rounded-md",
        sm: "h-10 px-4 text-sm rounded-md",
        lg: "h-14 px-8 text-base rounded-md",
        icon: "h-10 w-10 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
