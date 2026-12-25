import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type TabsVariant = "pill" | "underline";

interface TabsContextValue {
  activeValue?: string;
  layoutId: string;
}

const TabsContext = React.createContext<TabsContextValue>({
  activeValue: undefined,
  layoutId: "tabs-indicator",
});

const TabsListContext = React.createContext<TabsVariant>("pill");

const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
>(({ value, defaultValue, onValueChange, ...props }, ref) => {
  const layoutId = React.useId();
  const [internalValue, setInternalValue] = React.useState<string | undefined>(
    defaultValue,
  );

  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;

  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      if (!isControlled) setInternalValue(nextValue);
      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange],
  );

  return (
    <TabsContext.Provider value={{ activeValue, layoutId }}>
      <TabsPrimitive.Root
        ref={ref}
        value={activeValue}
        onValueChange={handleValueChange}
        {...props}
      />
    </TabsContext.Provider>
  );
});
Tabs.displayName = TabsPrimitive.Root.displayName;

interface TabsListProps extends React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.List
> {
  variant?: TabsVariant;
}

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(({ className, variant = "pill", ...props }, ref) => (
  <TabsListContext.Provider value={variant}>
    <TabsPrimitive.List
      ref={ref}
      className={cn(
        variant === "pill"
          ? "inline-flex flex-wrap items-center gap-1 rounded-2xl border border-white/10 bg-[#191F29]/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          : "flex flex-wrap items-center gap-5 border-b border-white/10",
        className,
      )}
      {...props}
    />
  </TabsListContext.Provider>
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, children, asChild, value, ...props }, ref) => {
  const { activeValue, layoutId } = React.useContext(TabsContext);
  const variant = React.useContext(TabsListContext);
  const isActive = activeValue === value;

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      value={value}
      asChild={asChild}
      className={cn(
        "relative inline-flex select-none items-center justify-center whitespace-nowrap font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14181F] disabled:pointer-events-none disabled:opacity-50",
        variant === "pill"
          ? "rounded-xl px-4 py-2 text-xs text-[#9BA4B5] hover:text-white data-[state=active]:text-[#14181F] sm:text-sm"
          : "px-1 pb-3 pt-1 text-sm text-[#8E98A8] hover:text-[#F1F3F5] data-[state=active]:text-[#F1F3F5]",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {isActive && (
            <motion.span
              aria-hidden="true"
              layoutId={`${layoutId}-indicator`}
              transition={{ type: "spring", stiffness: 440, damping: 34 }}
              className={cn(
                variant === "pill"
                  ? "absolute inset-0 z-0 rounded-xl bg-[#4ED5F0] shadow-[0_6px_20px_-8px_rgba(78,213,240,0.65)]"
                  : "absolute inset-x-0 -bottom-px z-0 h-[2px] rounded-full bg-[#4ED5F0]",
              )}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5">
            {children}
          </span>
        </>
      )}
    </TabsPrimitive.Trigger>
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]/50 focus-visible:ring-offset-4 focus-visible:ring-offset-[#14181F] data-[state=active]:tabs-content-anim motion-reduce:animate-none",
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
