import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-12 w-full rounded-xl border bg-white/5 px-4 text-sm text-white placeholder:text-silver-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/50 disabled:cursor-not-allowed disabled:opacity-50",
          invalid ? "border-destructive/60" : "border-white/10",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
