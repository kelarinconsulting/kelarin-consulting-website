import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  error?: boolean;
  autoResize?: boolean;
  showCount?: boolean;
  wrapperClassName?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      error,
      autoResize = false,
      showCount = false,
      wrapperClassName,
      maxLength,
      value,
      defaultValue,
      onChange,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const innerRef = React.useRef<HTMLTextAreaElement | null>(null);
    const isControlled = value !== undefined;
    const [uncontrolledCount, setUncontrolledCount] = React.useState(
      () => String(defaultValue ?? "").length,
    );

    const charCount = isControlled
      ? String(value ?? "").length
      : uncontrolledCount;
    const isInvalid = error || ariaInvalid === true || ariaInvalid === "true";

    const setRefs = React.useCallback(
      (node: HTMLTextAreaElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    const syncHeight = React.useCallback(() => {
      const el = innerRef.current;
      if (!autoResize || !el) return;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }, [autoResize]);

    React.useEffect(() => {
      syncHeight();
    }, [syncHeight, value]);

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (!isControlled) setUncontrolledCount(e.target.value.length);
      syncHeight();
      onChange?.(e);
    };

    const textareaElement = (
      <textarea
        ref={setRefs}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={handleChange}
        aria-invalid={isInvalid || undefined}
        className={cn(
          "flex min-h-[120px] w-full resize-y rounded-xl border border-[#CFCFCF]/16 bg-[#12161D] px-4 py-3 text-base leading-relaxed text-[#F1F3F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-[border-color,box-shadow,background-color] duration-200 sm:text-sm",
          "placeholder:text-[#7D8798] selection:bg-[#4ED5F0]/30 selection:text-white",
          "[scrollbar-width:thin] [scrollbar-color:rgba(207,207,207,0.18)_transparent]",
          "hover:border-[#CFCFCF]/30",
          "focus-visible:border-[#4ED5F0] focus-visible:bg-[#141922] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#4ED5F0]/20",
          "aria-[invalid=true]:border-[#EF8263]/80 aria-[invalid=true]:focus-visible:border-[#EF8263] aria-[invalid=true]:focus-visible:ring-[#EF8263]/20",
          "read-only:cursor-default read-only:bg-[#161B23] read-only:text-[#CFCFCF] read-only:hover:border-[#CFCFCF]/16",
          "disabled:cursor-not-allowed disabled:opacity-50",
          autoResize && "resize-none overflow-hidden",
          className,
        )}
        {...props}
      />
    );

    if (!showCount) return textareaElement;

    const nearLimit =
      maxLength !== undefined && charCount >= Math.floor(maxLength * 0.9);

    return (
      <div className={cn("w-full space-y-1.5", wrapperClassName)}>
        {textareaElement}
        <div className="flex justify-end px-1">
          <span
            className={cn(
              "font-mono text-[11px] tabular-nums transition-colors",
              nearLimit ? "text-[#EF8263]" : "text-[#7D8798]",
            )}
          >
            {maxLength !== undefined ? `${charCount}/${maxLength}` : charCount}
          </span>
        </div>
      </div>
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
