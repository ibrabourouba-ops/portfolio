import { cn } from "../../lib/utils";

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "glass rounded-2xl border border-ink/10 dark:border-white/10 shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
