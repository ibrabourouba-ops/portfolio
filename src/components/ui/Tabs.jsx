import * as RadixTabs from "@radix-ui/react-tabs";
import { cn } from "../../lib/utils";

export const Tabs = RadixTabs.Root;
export const TabsContent = RadixTabs.Content;

export function TabsList({ className, children, ...props }) {
  return (
    <RadixTabs.List
      className={cn("flex flex-wrap gap-2", className)}
      {...props}
    >
      {children}
    </RadixTabs.List>
  );
}

export function TabsTrigger({ className, children, ...props }) {
  return (
    <RadixTabs.Trigger
      className={cn(
        "rounded-full border border-ink/10 dark:border-white/10 px-4 py-2 text-sm font-medium text-ink/60 dark:text-paper/60 transition-colors hover:text-ink dark:hover:text-paper data-[state=active]:border-transparent data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      {...props}
    >
      {children}
    </RadixTabs.Trigger>
  );
}
