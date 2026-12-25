import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex shrink-0 select-none items-center gap-2 whitespace-nowrap font-mono font-medium uppercase leading-none tracking-[0.14em] transition-colors",
  {
    variants: {
      variant: {
        // Label editorial terbuka — tanpa pill, border, maupun tint background
        default: "text-[#9BA4B5]",
        cyan: "text-[#4ED5F0]",
        coral: "text-[#EF8263]",
        // Matte tegas tanpa radius pill — aman untuk overlay gambar & area terang (#CFCFCF)
        solidLight: "rounded-[2px] bg-[#F1F3F5] text-[#14181F]",
        solidDark: "rounded-[2px] bg-[#14181F] text-[#F1F3F5]",
      },
      look: {
        plain: "",
        rule: "border-l-2 pl-2",
        underline: "border-b pb-1",
        bracket: "gap-1.5",
        stamp: "rounded-[2px] border border-white/12 bg-[#1A2029]",
      },
      size: {
        sm: "text-[10px]",
        default: "text-[11px]",
      },
    },
    compoundVariants: [
      {
        variant: ["solidLight", "solidDark"],
        size: "sm",
        className: "px-1.5 py-0.5",
      },
      {
        variant: ["solidLight", "solidDark"],
        size: "default",
        className: "px-2 py-1",
      },
      { look: "stamp", size: "sm", className: "px-1.5 py-0.5" },
      { look: "stamp", size: "default", className: "px-2 py-1" },
      { look: "stamp", variant: "default", className: "bg-white/[0.03]" },
      { look: "rule", variant: "default", className: "border-[#9BA4B5]/60" },
      { look: "rule", variant: "cyan", className: "border-[#4ED5F0]" },
      { look: "rule", variant: "coral", className: "border-[#EF8263]" },
      { look: "underline", variant: "default", className: "border-white/25" },
      { look: "underline", variant: "cyan", className: "border-[#4ED5F0]/55" },
      { look: "underline", variant: "coral", className: "border-[#EF8263]/55" },
    ],
    defaultVariants: {
      variant: "default",
      look: "plain",
      size: "default",
    },
  },
);

const DOT_TONE: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-[#9BA4B5]",
  cyan: "bg-[#4ED5F0]",
  coral: "bg-[#EF8263]",
  solidLight: "bg-[#14181F]",
  solidDark: "bg-[#4ED5F0]",
};

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

function Badge({
  className,
  variant = "default",
  look = "plain",
  size = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const tone = variant ?? "default";

  return (
    <span
      className={cn(badgeVariants({ variant: tone, look, size }), className)}
      {...props}
    >
      {look === "bracket" && (
        <span aria-hidden="true" className="text-current opacity-40">
          [
        </span>
      )}

      {children}
      {look === "bracket" && (
        <span aria-hidden="true" className="text-current opacity-40">
          ]
        </span>
      )}
    </span>
  );
}

export { Badge, badgeVariants };
