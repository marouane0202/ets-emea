import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
  {
    variants: {
      variant: {
        default: "bg-[#172026] text-[#fffaf0]",
        secondary: "bg-[#fff4d8] text-[#6b4c14] ring-1 ring-[#d8941f]/30",
        success: "bg-[#e6fbf7] text-[#115e59] ring-1 ring-[#0f766e]/25",
        destructive: "bg-[#fff0ea] text-[#c24135] ring-1 ring-[#c24135]/25",
        warning: "bg-[#fff4d8] text-[#9a640d] ring-1 ring-[#d8941f]/35",
        outline: "border border-[#cdbb9d] bg-[#fffaf0] text-[#45515a]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
