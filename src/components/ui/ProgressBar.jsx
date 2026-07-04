import { motion } from "framer-motion";

export function ProgressBar({ value = 0, className = "" }) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-ink/10 dark:bg-white/10 ${className}`}>
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}
