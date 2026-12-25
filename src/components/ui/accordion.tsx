import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "border-b border-[#CFCFCF]/12 transition-colors duration-200 data-[state=open]:border-[#4ED5F0]/30",
      className,
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Trigger
> {
  icon?: "plus" | "chevron";
  index?: string | number;
}

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, icon = "plus", index, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-4 rounded-sm py-5 text-left text-base font-medium text-[#F1F3F5] transition-colors duration-200 hover:text-[#4ED5F0] focus-visible:text-[#4ED5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#14181F] data-[state=open]:text-[#4ED5F0]",
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-baseline gap-3">
        {index !== undefined && (
          <span className="shrink-0 font-mono text-xs text-[#7D8798] tabular-nums transition-colors group-hover:text-[#4ED5F0]/80 group-data-[state=open]:text-[#4ED5F0]">
            {typeof index === "number" ? String(index).padStart(2, "0") : index}
          </span>
        )}
        <span>{children}</span>
      </span>

      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#9BA4B5] transition-colors duration-200 group-hover:border-[#4ED5F0]/40 group-hover:text-[#4ED5F0] group-data-[state=open]:border-[#4ED5F0]/50 group-data-[state=open]:bg-[#4ED5F0]/10 group-data-[state=open]:text-[#4ED5F0]"
      >
        {icon === "plus" ? (
          <Plus className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-45" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180" />
        )}
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm leading-relaxed text-[#A8B1C0] data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none"
    {...props}
  >
    <div className={cn("pb-5 pr-10 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
