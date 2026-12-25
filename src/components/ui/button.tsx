import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14181F] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#F1F3F5] text-[#14181F] shadow-sm hover:bg-[#4ED5F0] hover:text-[#14181F] hover:shadow-[0_0_24px_-6px_rgba(78,213,240,0.6)]",
        dark: "border border-white/12 bg-[#14181F] text-[#F1F3F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-white/25 hover:bg-[#1E2530]",
        cyan: "bg-[#4ED5F0] text-[#14181F] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:bg-[#6BE0F6] hover:shadow-[0_8px_28px_-8px_rgba(78,213,240,0.65)]",
        coral:
          "bg-[#EF8263] text-[#14181F] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#F3967C] hover:shadow-[0_8px_28px_-8px_rgba(239,130,99,0.6)]",
        outline:
          "border border-[#CFCFCF]/22 bg-transparent text-[#F1F3F5] hover:border-[#4ED5F0]/70 hover:bg-[#4ED5F0]/[0.06] hover:text-[#4ED5F0]",
        outlineDark:
          "border border-[#14181F]/25 bg-transparent text-[#14181F] hover:border-[#14181F] hover:bg-[#14181F]/[0.06] focus-visible:ring-[#14181F] focus-visible:ring-offset-[#CFCFCF]",
        ghost: "text-[#CFCFCF] hover:bg-white/[0.08] hover:text-white",
      },
      size: {
        default: "h-10 rounded-lg px-5 py-2",
        sm: "h-9 rounded-md px-3.5 text-xs",
        lg: "h-12 rounded-xl px-7 text-sm",
        icon: "h-9 w-9 rounded-full",
      },
      shape: {
        default: "",
        pill: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      shape,
      asChild = false,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, shape, className }))}
        disabled={asChild ? undefined : isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && (
              <Loader2
                aria-hidden="true"
                className="h-4 w-4 shrink-0 animate-spin"
              />
            )}
            {children}
          </>
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
