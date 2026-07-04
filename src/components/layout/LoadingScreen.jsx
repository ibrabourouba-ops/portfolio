import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-paper dark:bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center gap-4">
            <motion.span
              className="font-display text-2xl font-semibold text-gradient"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              &lt;IB /&gt;
            </motion.span>
            <div className="h-0.5 w-32 overflow-hidden rounded-full bg-ink/10 dark:bg-white/10">
              <motion.div
                className="h-full w-1/3 rounded-full bg-gradient-to-r from-primary to-secondary"
                animate={{ x: ["-100%", "300%"] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
