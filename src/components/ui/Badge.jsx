import { cn } from "../../lib/utils";

export function Badge({ className, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink/10 dark:border-white/10 bg-ink/5 dark:bg-white/5 px-3 py-1 text-xs font-medium font-mono text-ink/70 dark:text-paper/70",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
