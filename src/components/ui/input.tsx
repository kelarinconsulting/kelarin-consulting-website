import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.ComponentProps<"input"> {
  error?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  wrapperClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      error,
      startIcon,
      endIcon,
      wrapperClassName,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const isInvalid = error || ariaInvalid === true || ariaInvalid === "true";

    const inputElement = (
      <input
        type={type}
        ref={ref}
        aria-invalid={isInvalid || undefined}
        className={cn(
          "flex h-11 w-full rounded-xl border border-[#CFCFCF]/16 bg-[#12161D] px-4 py-2 text-base text-[#F1F3F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-[border-color,box-shadow,background-color] duration-200 sm:text-sm",
          "placeholder:text-[#7D8798] selection:bg-[#4ED5F0]/30 selection:text-white",
          "hover:border-[#CFCFCF]/30",
          "focus-visible:border-[#4ED5F0] focus-visible:bg-[#141922] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#4ED5F0]/20",
          "aria-[invalid=true]:border-[#EF8263]/80 aria-[invalid=true]:focus-visible:border-[#EF8263] aria-[invalid=true]:focus-visible:ring-[#EF8263]/20",
          "read-only:cursor-default read-only:bg-[#161B23] read-only:text-[#CFCFCF] read-only:hover:border-[#CFCFCF]/16",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "file:mr-3 file:rounded-lg file:border-0 file:bg-white/[0.08] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-[#F1F3F5] file:transition hover:file:bg-[#4ED5F0] hover:file:text-[#14181F]",
          "autofill:shadow-[inset_0_0_0_1000px_#12161D] autofill:[-webkit-text-fill-color:#F1F3F5]",
          startIcon && "pl-10",
          endIcon && "pr-10",
          className,
        )}
        {...props}
      />
    );

    if (!startIcon && !endIcon) return inputElement;

    return (
      <div
        className={cn("relative flex w-full items-center", wrapperClassName)}
      >
        {startIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 inline-flex items-center text-[#7D8798]"
          >
            {startIcon}
          </span>
        )}
        {inputElement}
        {endIcon && (
          <span className="absolute right-3 inline-flex items-center text-[#7D8798]">
            {endIcon}
          </span>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
