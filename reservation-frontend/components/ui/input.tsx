import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-[#cdbb9d] bg-[#fffaf0] px-3 py-2 text-sm text-[#172026] placeholder:text-[#9a8f80] focus:outline-none focus:ring-2 focus:ring-[#0f766e] focus:ring-offset-1 focus:ring-offset-[#f7f2e8] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
